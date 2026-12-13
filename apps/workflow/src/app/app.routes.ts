import { Route } from '@angular/router';
import { routes } from './workflow.routes';

// When this micro frontend runs on its own (nx serve workflow), it shows the same page.
export const appRoutes: Route[] = routes;
