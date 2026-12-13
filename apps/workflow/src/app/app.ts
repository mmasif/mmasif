import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Only used when the AI workflow micro frontend runs on its own. Inside the site, the shell provides the layout. */
@Component({
  selector: 'mm-root',
  imports: [RouterOutlet],
  template: `<p class="standalone-note">AI workflow micro frontend running on its own</p><router-outlet />`,
  styles: [`.standalone-note { margin: 0; padding: .5rem 1rem; font: .8rem var(--mono); color: var(--faint); border-bottom: 1px dashed var(--line-2); }`],
})
export class App {}
