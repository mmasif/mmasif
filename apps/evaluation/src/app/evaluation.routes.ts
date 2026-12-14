import { Route } from '@angular/router';
import { EvaluationPage } from './evaluation-section';

/** Exposed to the shell as './routes' (lazy micro frontend). */
export const routes: Route[] = [{ path: '', component: EvaluationPage }];
