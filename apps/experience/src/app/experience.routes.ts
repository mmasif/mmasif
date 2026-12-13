import { Route } from '@angular/router';
import { ExperiencePage } from './experience-section';

/** Exposed to the shell as './routes' (lazy micro frontend). */
export const routes: Route[] = [{ path: '', component: ExperiencePage }];
