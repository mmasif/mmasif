import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App (shell)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the brand and the main navigation', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.brand')?.textContent).toContain('asif');
    expect(el.querySelectorAll('.nav a').length).toBe(6);
  });

  it('toggles the theme on the document', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const before = document.documentElement.getAttribute('data-theme');
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.theme-dot')!.click();
    expect(document.documentElement.getAttribute('data-theme')).not.toBe(before);
  });
});
