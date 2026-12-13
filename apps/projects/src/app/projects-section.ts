// @ts-nocheck  (section script ported as-is from the classic site)
import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { reveal } from '@mmasif/ui';
import { startFleet } from './fleet';

/** Projects: the original agent fleet with architecture briefs (lazy micro frontend). */
@Component({
  selector: 'mm-projects-section',
  templateUrl: './projects-section.html',
})
export class ProjectsPage implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private disposers: Array<() => void> = [];

  ngAfterViewInit(): void {
    this.disposers.push(reveal(this.host));
    this.disposers.push(startFleet());
  }

  ngOnDestroy(): void {
    this.disposers.forEach((d) => d());
  }
}
