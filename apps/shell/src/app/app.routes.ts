import { Route } from '@angular/router';
import { Home } from './home';

/**
 * One page. Sections are micro frontends placed by SectionsService (eager or on demand),
 * so the URL only carries a #fragment such as /#projects.
 */
export const appRoutes: Route[] = [
  { path: '', component: Home, title: 'Muhammad Asif | Technical Architect' },
  { path: '**', redirectTo: '' },
];
