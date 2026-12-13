import { Route } from '@angular/router';
import { WorkflowPage } from './workflow-page';

/** Exposed to the shell as './routes' (lazy micro frontend). */
export const routes: Route[] = [{ path: '', component: WorkflowPage }];
