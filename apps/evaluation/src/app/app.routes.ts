import { Route } from '@angular/router';
import { routes } from './evaluation.routes';

// When this micro frontend runs on its own (nx serve evaluation), it shows the same page.
export const appRoutes: Route[] = routes;
