import { Component, Type, signal } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { loadRemoteModule } from '@angular-architects/native-federation';

/**
 * The "Ask about Asif" button costs almost nothing: the chat itself is a micro frontend that is
 * downloaded only when a visitor clicks this button. Once loaded, the remote's own widget takes over.
 */
@Component({
  selector: 'mm-chat-launcher',
  imports: [NgComponentOutlet],
  template: `
    @if (chat(); as cmp) {
      <ng-container *ngComponentOutlet="cmp; inputs: { startOpen: true }" />
    } @else {
      <button type="button" class="achat-launch" [disabled]="loading()" (click)="load()"
              [attr.aria-label]="failed() ? 'Chat unavailable, try again' : 'Ask about Asif'">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>
        <span class="achat-label">{{ loading() ? 'Loading chat…' : failed() ? 'Chat unavailable, retry' : 'Ask about Asif' }}</span>
        <span class="achat-dot" aria-hidden="true"></span>
      </button>
    }
  `,
})
export class ChatLauncher {
  protected readonly chat = signal<Type<unknown> | null>(null);
  protected readonly loading = signal(false);
  protected readonly failed = signal(false);

  protected load(): void {
    this.loading.set(true);
    this.failed.set(false);
    loadRemoteModule('chat', './Chat')
      .then((m) => this.chat.set((m.ChatWidget ?? Object.values(m)[0]) as Type<unknown>))
      .catch((err) => { console.warn('Chat micro frontend could not be loaded', err); this.failed.set(true); })
      .finally(() => this.loading.set(false));
  }
}
