import { Component } from '@angular/core';
import { Knowledge } from './knowledge-section';

/** Only used when the Knowledge micro frontend runs on its own. Inside the site, the shell provides the layout. */
@Component({
  selector: 'mm-root',
  imports: [Knowledge],
  template: `<p class="standalone-note">Knowledge micro frontend running on its own</p><mm-knowledge-section />`,
  styles: [`.standalone-note { margin: 0; padding: .5rem 1rem; font: .8rem var(--mono); color: var(--faint); border-bottom: 1px dashed var(--line-2); }`],
})
export class App {}
