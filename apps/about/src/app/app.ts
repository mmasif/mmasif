import { Component } from '@angular/core';
import { About } from './about-section';

/** Only used when the About micro frontend runs on its own. Inside the site, the shell provides the layout. */
@Component({
  selector: 'mm-root',
  imports: [About],
  template: `<p class="standalone-note">About micro frontend running on its own</p><mm-about-section />`,
  styles: [`.standalone-note { margin: 0; padding: .5rem 1rem; font: .8rem var(--mono); color: var(--faint); border-bottom: 1px dashed var(--line-2); }`],
})
export class App {}
