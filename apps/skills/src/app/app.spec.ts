import { TestBed } from '@angular/core/testing';
import { SkillsPage } from './skills-section';

describe('SkillsPage', () => {
  it('renders its section', async () => {
    await TestBed.configureTestingModule({ imports: [SkillsPage] }).compileComponents();
    const fixture = TestBed.createComponent(SkillsPage);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('section')).toBeTruthy();
  });
});
