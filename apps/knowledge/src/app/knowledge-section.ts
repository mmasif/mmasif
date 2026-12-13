// @ts-nocheck  (section script ported as-is from the classic site)
import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { reveal } from '@mmasif/ui';
import { createDiagramKit } from '@mmasif/ui';
import { startLab } from './lab';

/** Knowledge lab: four live architecture diagrams. Loaded EAGERLY by the shell home page, exposed as ./Knowledge. */
@Component({
  selector: 'mm-knowledge-section',
  templateUrl: './knowledge-section.html',
})
export class Knowledge implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private disposers: Array<() => void> = [];

  ngAfterViewInit(): void {
    this.disposers.push(reveal(this.host));
    const kit = createDiagramKit();
    this.disposers.push(kit.dispose);
    startLab(kit);
  }

  ngOnDestroy(): void {
    this.disposers.forEach((d) => d());
  }
}
