import { Component, inject } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Hero } from './hero/hero';
import { SectionsService } from './sections.service';

/**
 * Home page: the hero (part of the shell), then one slot per micro frontend in the original order.
 * Eager slots (About, Knowledge, Projects) fill themselves at startup. Lazy slots show a "Load" card until the visitor asks for them.
 */
@Component({
  selector: 'mm-home',
  imports: [Hero, NgComponentOutlet],
  templateUrl: './home.html',
})
export class Home {
  protected readonly sections = inject(SectionsService);

  constructor() {
    // A link like mmasif.com/#experience loads that section and scrolls to it.
    inject(ActivatedRoute).fragment.subscribe((f) => { if (f) this.sections.go(f); });
  }
}
