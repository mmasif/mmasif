import { TestBed } from '@angular/core/testing';
import { ContactPage } from './contact-page';

describe('ContactPage', () => {
  it('renders', async () => {
    await TestBed.configureTestingModule({ imports: [ContactPage] }).compileComponents();
    const fixture = TestBed.createComponent(ContactPage);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1, h2')).toBeTruthy();
  });
});
