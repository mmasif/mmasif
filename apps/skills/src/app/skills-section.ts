import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { reveal } from '@mmasif/ui';

/** Skills toolkit (lazy micro frontend). */
@Component({
  selector: 'mm-skills-section',
  templateUrl: './skills-section.html',
})
export class SkillsPage implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private disposers: Array<() => void> = [];

  ngAfterViewInit(): void {
    this.disposers.push(reveal(this.host));
  }

  ngOnDestroy(): void {
    this.disposers.forEach((d) => d());
  }
}
