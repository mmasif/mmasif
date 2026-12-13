import { Component } from '@angular/core';
import { ChatWidget } from './chat-widget';

/** Only used when the chat micro frontend runs on its own. */
@Component({
  selector: 'mm-root',
  imports: [ChatWidget],
  template: `<p class="standalone-note">Chat micro frontend running on its own</p><mm-chat-widget [startOpen]="true" />`,
  styles: [`.standalone-note { margin: 0; padding: .5rem 1rem; font: .8rem var(--mono); color: var(--faint); border-bottom: 1px dashed var(--line-2); }`],
})
export class App {}
