import { Route } from '@angular/router';
import { routes } from './skills.routes';

// When this micro frontend runs on its own (nx serve skills), it shows the same page.
export const appRoutes: Route[] = routes;
