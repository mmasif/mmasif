import { Route } from '@angular/router';
import { SkillsPage } from './skills-section';

/** Exposed to the shell as './routes' (lazy micro frontend). */
export const routes: Route[] = [{ path: '', component: SkillsPage }];
