import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { reveal } from '@mmasif/ui';

/** AI workflow section (lazy micro frontend). */
@Component({
  selector: 'mm-workflow-section',
  templateUrl: './workflow-page.html',
})
export class WorkflowPage implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private disposers: Array<() => void> = [];

  ngAfterViewInit(): void {
    this.disposers.push(reveal(this.host));
  }

  ngOnDestroy(): void {
    this.disposers.forEach((d) => d());
  }
}
