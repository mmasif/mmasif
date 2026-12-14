import { Component, DOCUMENT, HostListener, inject, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SectionsService } from './sections.service';
import { ChatLauncher } from './chat-launcher';

type Theme = 'dark' | 'light';

/**
 * The shell: owns the layout (header, navigation, theme, footer). The page itself is a single
 * scroll of micro frontends managed by SectionsService.
 */
@Component({
  selector: 'mm-root',
  imports: [RouterOutlet, RouterLink, ChatLauncher],
  templateUrl: './app.html',
})
export class App {
  private readonly doc = inject(DOCUMENT);
  protected readonly sections = inject(SectionsService);

  // Same buttons as the classic site
  protected readonly nav = [
    { label: 'About', anchor: 'about' },
    { label: 'Knowledge', anchor: 'lab' },
    { label: 'Projects', anchor: 'projects' },
    { label: 'AI workflow', anchor: 'workflow' },
    { label: 'Evaluation', anchor: 'evaluation' },
    { label: 'Experience', anchor: 'experience' },
    { label: 'Skills', anchor: 'skills' },
  ];
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly progress = signal(0);
  protected readonly current = signal('');
  protected readonly theme = signal<Theme>(
    this.doc.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
  );

  constructor() {
    inject(ViewportScroller).setOffset([0, 80]);   // keep sections clear of the fixed header
  }

  protected go(anchor: string, event?: Event): void {
    event?.preventDefault();
    this.menuOpen.set(false);
    history.replaceState(null, '', '#' + anchor);
    this.sections.go(anchor);
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    const el = this.doc.documentElement;
    const max = el.scrollHeight - el.clientHeight;
    this.scrolled.set(el.scrollTop > 10);
    this.progress.set(max > 0 ? el.scrollTop / max : 0);
    // scroll-spy: highlight the nav item whose section is in the middle of the screen
    const mid = window.innerHeight * 0.45;
    let now = '';
    for (const item of this.nav) {
      const sec = this.doc.getElementById(item.anchor);
      if (sec) { const r = sec.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) now = item.anchor; }
    }
    this.current.set(now);
  }

  /** Switching the theme only changes one attribute: every micro frontend uses the same CSS variables. */
  protected toggleTheme(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.doc.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch { /* storage can be unavailable */ }
  }
}
