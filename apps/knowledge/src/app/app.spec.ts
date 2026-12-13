import { TestBed } from '@angular/core/testing';
import { Knowledge } from './knowledge-section';

describe('Knowledge', () => {
  it('renders its section', async () => {
    await TestBed.configureTestingModule({ imports: [Knowledge] }).compileComponents();
    const fixture = TestBed.createComponent(Knowledge);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('section')).toBeTruthy();
  });
});
