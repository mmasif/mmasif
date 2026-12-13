import { TestBed } from '@angular/core/testing';
import { ProjectsPage } from './projects-section';

describe('ProjectsPage', () => {
  it('renders its section', async () => {
    await TestBed.configureTestingModule({ imports: [ProjectsPage] }).compileComponents();
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('section')).toBeTruthy();
  });
});
