import { Route } from '@angular/router';
import { routes } from './projects.routes';

// When this micro frontend runs on its own (nx serve projects), it shows the same page.
export const appRoutes: Route[] = routes;
