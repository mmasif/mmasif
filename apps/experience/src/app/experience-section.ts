import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { reveal } from '@mmasif/ui';

/** Experience timeline and "How I lead" (lazy micro frontend). */
@Component({
  selector: 'mm-experience-section',
  templateUrl: './experience-section.html',
})
export class ExperiencePage implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private disposers: Array<() => void> = [];

  ngAfterViewInit(): void {
    this.disposers.push(reveal(this.host));
  }

  ngOnDestroy(): void {
    this.disposers.forEach((d) => d());
  }
}
