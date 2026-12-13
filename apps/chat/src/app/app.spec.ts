import { TestBed } from '@angular/core/testing';
import { ChatWidget } from './chat-widget';

describe('ChatWidget', () => {
  it('shows the launcher and a greeting', async () => {
    await TestBed.configureTestingModule({ imports: [ChatWidget] }).compileComponents();
    const fixture = TestBed.createComponent(ChatWidget);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.achat-launch')).toBeTruthy();
    expect(el.querySelector('.achat-msg.bot')?.textContent).toContain('Asif');
  });
});
