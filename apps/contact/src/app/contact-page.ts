import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { reveal } from '@mmasif/ui';
import { CONTACT_URL, ContactInfo, EMPTY_CONTACT } from './contact.data';

@Component({
  selector: 'mm-contact-page',
  template: `
    <section class="contact" aria-labelledby="contact-title">
      <div class="wrap">
        <p class="eyebrow reveal">Contact</p>
        <h1 id="contact-title" class="reveal">Let's build something <em>reliable</em></h1>
        <p class="lede reveal">Open to conversations about AI and solution architecture, engineering leadership, and bringing agents into how teams deliver software.</p>
        @if (c.email) {
        <div class="email-row reveal in">
          <a class="email" [href]="'mailto:' + c.email">{{ c.email }}</a>
          <button class="pill small copy-btn" type="button" (click)="copy()">{{ copied() ? 'Copied' : 'Copy' }}</button>
          <span class="sr-only" aria-live="polite">{{ copied() ? 'Email address copied' : '' }}</span>
        </div>
        }
        @if (c.phone) {
        <p class="phone-row reveal in"><a class="phone" [href]="c.phoneHref">{{ c.phone }}</a></p>
        }
        <div class="actions reveal">
          @if (c.email) { <a class="pill solid" [href]="'mailto:' + c.email">Email me</a> }
          @if (c.resume) { <a class="pill" [href]="c.resume" target="_blank" rel="noopener">Download resume <span class="arrow" aria-hidden="true">&#8599;</span></a> }
          @if (c.linkedin) { <a class="pill" [href]="c.linkedin" target="_blank" rel="noopener">LinkedIn <span class="arrow" aria-hidden="true">&#8599;</span></a> }
        </div>
      </div>
    </section>
  `,
})
export class ContactPage implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private stopReveal: () => void = () => undefined;
  ngAfterViewInit(): void { this.stopReveal = reveal(this.host); }
  ngOnDestroy(): void { this.stopReveal(); }
  protected readonly info = signal<ContactInfo>(EMPTY_CONTACT);
  protected get c(): ContactInfo { return this.info(); }

  constructor() {
    fetch(CONTACT_URL, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : EMPTY_CONTACT))
      .then((d: ContactInfo) => this.info.set({ ...EMPTY_CONTACT, ...d }))
      .catch(() => undefined);
  }
  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.c.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch { /* clipboard not available: the link still works */ }
  }
}
