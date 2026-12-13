import { Route } from '@angular/router';
import { ContactPage } from './contact-page';

/** Exposed to the shell as './routes' (see federation.config.mjs). */
export const routes: Route[] = [{ path: '', component: ContactPage }];
