import { TestBed } from '@angular/core/testing';
import { ExperiencePage } from './experience-section';

describe('ExperiencePage', () => {
  it('renders its section', async () => {
    await TestBed.configureTestingModule({ imports: [ExperiencePage] }).compileComponents();
    const fixture = TestBed.createComponent(ExperiencePage);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('section')).toBeTruthy();
  });
});
