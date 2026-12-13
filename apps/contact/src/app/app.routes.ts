import { Route } from '@angular/router';
import { routes } from './contact.routes';

// When this micro frontend runs on its own (nx serve contact), it shows the same page.
export const appRoutes: Route[] = routes;
