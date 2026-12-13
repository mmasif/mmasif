import { TestBed } from '@angular/core/testing';
import { WorkflowPage } from './workflow-page';

describe('WorkflowPage', () => {
  it('renders its section', async () => {
    await TestBed.configureTestingModule({ imports: [WorkflowPage] }).compileComponents();
    const fixture = TestBed.createComponent(WorkflowPage);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('section')).toBeTruthy();
  });
});
