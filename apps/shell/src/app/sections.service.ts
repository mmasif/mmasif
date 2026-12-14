import { Injectable, Type, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { inject } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/native-federation';

export type SlotState = 'idle' | 'loading' | 'loaded' | 'failed';

export interface Slot {
  remote: string;          // micro frontend name in federation.manifest.json
  anchor: string;          // id of the section inside it (for nav links and scrolling)
  label: string;
  blurb: string;
  eager: boolean;          // eager = loads with the home page; lazy = loads on demand
  exposed: string;
  state: ReturnType<typeof signal<SlotState>>;
  component: ReturnType<typeof signal<Type<unknown> | null>>;
  ms: ReturnType<typeof signal<number>>;
}

/**
 * The page is one long scroll, like the classic site. Each section is a micro frontend that fills
 * its own slot: About, Knowledge and Projects load eagerly; the rest load on demand (lazy) when the visitor
 * clicks its nav button or its "Load" card. Sections always appear in their original order.
 */
@Injectable({ providedIn: 'root' })
export class SectionsService {
  private readonly scroller = inject(ViewportScroller);
  private readonly pending = new Map<string, Promise<void>>();

  readonly slots: Slot[] = [
    this.slot('about', 'about', 'About', 'Who I am and what I focus on.', true, './About'),
    this.slot('knowledge', 'lab', 'Knowledge', 'Live diagrams of the architecture patterns I design.', true, './Knowledge'),
    this.slot('projects', 'projects', 'Projects', 'Agent systems and platforms, with live architecture briefs.', true, './Section'),
    this.slot('workflow', 'workflow', 'AI workflow', 'How my agents take a ticket to tested code.', false, './Section'),
    this.slot('evaluation', 'evaluation', 'Evaluation', 'How I measure the RAG chat: retrieval, accuracy and safety on every change.', false, './Section'),
    this.slot('experience', 'experience', 'Experience', '18 years, from J2EE to micro frontends and AI agents.', false, './Section'),
    this.slot('skills', 'skills', 'Skills', 'The tools I reach for.', false, './Section'),
    this.slot('contact', 'contact', 'Contact', 'Email, resume and LinkedIn.', false, './Section'),
  ];

  constructor() {
    this.slots.filter((s) => s.eager).forEach((s) => this.load(s));
  }

  private slot(remote: string, anchor: string, label: string, blurb: string, eager: boolean, exposed: string): Slot {
    return { remote, anchor, label, blurb, eager, exposed, state: signal<SlotState>('idle'), component: signal(null), ms: signal(0) };
  }

  bySlotAnchor(anchor: string): Slot | undefined {
    return this.slots.find((s) => s.anchor === anchor || s.remote === anchor);
  }

  /** Downloads a micro frontend once; later calls reuse the same promise. */
  load(slot: Slot): Promise<void> {
    if (slot.state() === 'loaded') return Promise.resolve();
    const running = this.pending.get(slot.remote);
    if (running) return running;
    slot.state.set('loading');
    const started = performance.now();
    const p = loadRemoteModule(slot.remote, slot.exposed)
      .then((m) => {
        const cmp = (m.default ?? Object.values(m).find((v) => typeof v === 'function')) as Type<unknown>;
        slot.component.set(cmp);
        slot.ms.set(Math.round(performance.now() - started));
        slot.state.set('loaded');
      })
      .catch((err) => {
        console.warn(`Micro frontend "${slot.remote}" could not be loaded`, err);
        slot.state.set('failed');
      })
      .finally(() => this.pending.delete(slot.remote));
    this.pending.set(slot.remote, p);
    return p;
  }

  /** Nav buttons and hash links: load the section if needed, then scroll to it. */
  go(anchor: string): void {
    const slot = this.bySlotAnchor(anchor);
    if (!slot) return;
    const scroll = () => setTimeout(() => this.scroller.scrollToAnchor(slot.state() === 'loaded' ? slot.anchor : 'slot-' + slot.remote), 60);
    if (slot.state() === 'loaded') { scroll(); return; }
    scroll();                                   // show the loading card right away
    this.load(slot).then(scroll);               // then land on the real section
  }

  retry(slot: Slot): void {
    slot.state.set('idle');
    this.go(slot.anchor);
  }
}
