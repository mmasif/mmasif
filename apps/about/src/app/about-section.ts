import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { reveal } from '@mmasif/ui';

/** About section. Loaded EAGERLY by the shell home page, exposed as ./About. */
@Component({
  selector: 'mm-about-section',
  templateUrl: './about-section.html',
})
export class About implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private disposers: Array<() => void> = [];

  ngAfterViewInit(): void {
    this.disposers.push(reveal(this.host));
  }

  ngOnDestroy(): void {
    this.disposers.forEach((d) => d());
  }
}
