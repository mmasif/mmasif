import { TestBed } from '@angular/core/testing';
import { EvaluationPage } from './evaluation-section';

describe('EvaluationPage', () => {
  it('renders its section', async () => {
    await TestBed.configureTestingModule({ imports: [EvaluationPage] }).compileComponents();
    const fixture = TestBed.createComponent(EvaluationPage);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('section')).toBeTruthy();
  });
});
