import { Component, ElementRef, afterNextRender, inject, input, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Role = 'user' | 'assistant';
interface Message { role: Role | 'note'; text: string; sources?: string[]; pending?: boolean; }
interface StreamEvent { t: 'status' | 'delta' | 'sources' | 'done' | 'error'; text?: string; items?: Array<{ title?: string } | string>; code?: string; message?: string; }

/**
 * "Ask about Asif": the RAG chat, as a micro frontend. The shell loads it only when a visitor opens
 * the chat. It talks to chat.php (the gateway on GoDaddy), which relays to the RAG service on the
 * Mac mini and streams the answer back as NDJSON lines.
 */
@Component({
  selector: 'mm-chat-widget',
  imports: [FormsModule],
  templateUrl: './chat-widget.html',
})
export class ChatWidget {
  /** The shell passes true when the visitor clicked its placeholder button, so the panel opens right away. */
  readonly startOpen = input(false);
  /** Where the gateway lives (same site as the page). */
  readonly endpoint = input('chat.php');

  protected readonly open = signal(false);
  protected readonly online = signal<boolean | null>(null);
  protected readonly howOpen = signal(false);
  protected readonly busy = signal(false);
  protected readonly showChips = signal(true);
  protected readonly messages = signal<Message[]>([
    { role: 'assistant', text: "Hi! I can answer questions about Asif's experience, projects and skills. What would you like to know?" },
  ]);
  protected draft = '';
  protected readonly chips = [
    { text: 'What does Asif do in his current role?' },
    { text: 'How has he used AI agents?' },
    { text: 'What roles is he looking for?' },
    { text: 'Tell me about his micro frontend work' },
    { text: 'Check his fit for a job (paste a link)', fill: 'How well does Asif fit this job? ' },
  ];

  private readonly log = viewChild<ElementRef<HTMLElement>>('log');
  private readonly inputEl = viewChild<ElementRef<HTMLTextAreaElement>>('input');
  private readonly launchEl = viewChild<ElementRef<HTMLButtonElement>>('launch');
  private history: Array<{ role: Role; content: string }> = [];
  protected readonly checking = signal(false);

  constructor() {
    afterNextRender(() => {
      if (this.startOpen()) this.show();
      else this.checkStatus();
    });
  }

  protected show(): void {
    this.open.set(true);
    if (this.online() !== true) this.checkStatus();
    setTimeout(() => this.inputEl()?.nativeElement.focus());
  }

  protected hide(): void {
    this.open.set(false);
    setTimeout(() => this.launchEl()?.nativeElement.focus());
  }

  protected statusText(): string {
    const on = this.online();
    if (on === null) return this.checking() ? 'Connecting…' : 'RAG assistant · answers from his project notes';
    return on ? 'Online · RAG on a local LLM' : 'Offline right now · you can still email Asif';
  }

  /** Asks chat.php whether the RAG service is reachable. Retries a few times while it isn't. */
  private checkStatus(attempt = 1): void {
    if (this.checking()) return;
    this.checking.set(true);
    fetch(this.endpoint() + '?status', { cache: 'no-store' })
      .then((r) => r.json())
      .then((j: { online?: boolean }) => this.online.set(!!j.online))
      .catch(() => this.online.set(false))
      .finally(() => {
        this.checking.set(false);
        if (this.online() !== true && attempt < 3) setTimeout(() => this.checkStatus(attempt + 1), 3000);
      });
  }

  protected useChip(chip: { text: string; fill?: string }): void {
    if (this.busy()) return;
    if (chip.fill) {
      this.draft = chip.fill;
      const el = this.inputEl()?.nativeElement;
      setTimeout(() => { el?.focus(); el?.setSelectionRange(this.draft.length, this.draft.length); });
      return;
    }
    this.draft = chip.text;
    this.ask();
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.ask(); }
  }

  protected autosize(el: HTMLTextAreaElement): void {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 112) + 'px';
  }

  /** Sends the question and streams the answer: one JSON object per line (NDJSON). */
  protected async ask(): Promise<void> {
    const question = this.draft.trim();
    if (!question || this.busy()) return;
    this.busy.set(true);
    this.showChips.set(false);
    this.draft = '';
    this.add({ role: 'user', text: question });
    const answer: Message = { role: 'assistant', text: '', pending: true };
    this.add(answer);

    let ended = false;
    const finish = (error?: string, asNote = false) => {
      if (ended) return;
      ended = true;
      answer.pending = false;
      if (error) { answer.text = error; if (asNote) answer.role = 'note'; }
      else if (!answer.text) answer.text = "Sorry, I couldn't get an answer just now. Please try again, or email Asif.";
      else { this.history.push({ role: 'user', content: question }, { role: 'assistant', content: answer.text }); this.history = this.history.slice(-6); }
      this.refresh();
      this.busy.set(false);
      setTimeout(() => this.inputEl()?.nativeElement.focus());
    };
    const handle = (line: string) => {
      if (!line.trim()) return;
      let ev: StreamEvent;
      try { ev = JSON.parse(line); } catch { return; }
      if (ev.t === 'status' && !answer.text) { answer.text = ev.text ?? ''; answer.pending = true; this.statusShown = true; }
      else if (ev.t === 'delta' && typeof ev.text === 'string') {
        if (this.statusShown) { answer.text = ''; this.statusShown = false; }
        answer.pending = false; this.online.set(true);
        answer.text += ev.text;
      } else if (ev.t === 'sources' && Array.isArray(ev.items)) {
        answer.sources = ev.items.slice(0, 4).map((x) => (typeof x === 'string' ? x : x.title ?? ''));
      } else if (ev.t === 'done') { finish(); }
      else if (ev.t === 'error') { if (ev.code === 'offline') this.online.set(false); finish(ev.message || 'Something went wrong.', ev.code !== 'bad'); }
      this.refresh();
    };

    try {
      const res = await fetch(this.endpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, history: this.history }),
      });
      if (!res.body) { (await res.text()).split('\n').forEach(handle); finish(); return; }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        lines.forEach(handle);
      }
      if (buffer) handle(buffer);
      finish();
    } catch {
      finish("I couldn't reach the assistant. Please check your connection, or email Asif directly.", true);
    }
  }

  private statusShown = false;

  private add(m: Message): void { this.messages.update((list) => [...list, m]); this.scroll(); }
  private refresh(): void { this.messages.update((list) => [...list]); this.scroll(); }
  private scroll(): void { setTimeout(() => { const el = this.log()?.nativeElement; if (el) el.scrollTop = el.scrollHeight; }); }
}
