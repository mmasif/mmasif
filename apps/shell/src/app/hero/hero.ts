// @ts-nocheck  (hero diagram spec ported as-is from the classic site)
import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { SectionsService } from '../sections.service';
import { countUp, createDiagramKit, networkBackground, typeWords } from '@mmasif/ui';

/** Hero section, owned by the shell: network background, typing tagline, counters and the agent console. */
@Component({
  selector: 'mm-hero',
  templateUrl: './hero.html',
})
export class Hero implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private disposers: Array<() => void> = [];
  private readonly sections = inject(SectionsService);

  protected go(anchor: string, event: Event): void {
    event.preventDefault();
    history.replaceState(null, '', '#' + anchor);
    this.sections.go(anchor);
  }

  ngAfterViewInit(): void {
    const q = (sel) => this.host.querySelector(sel);
    this.disposers.push(networkBackground(q('#net'), q('.hero')));
    this.disposers.push(typeWords(q('#typed'), ['multi-agent AI workflows', 'micro frontend platforms', 'MCP tool integrations', 'RAG pipelines', 'shared UI kits', 'Angular at enterprise scale']));
    this.disposers.push(countUp(q('.stats')));
    const kit = createDiagramKit();
    this.disposers.push(kit.dispose);
    const { mount, N } = kit;
  var logEl = document.getElementById('heroLog');
  var runState = document.getElementById('runState');
  function log(who, text, ok) {
    var row = document.createElement('div');
    row.innerHTML = '<span class="who"></span> <span class="msg"></span>';
    row.firstChild.textContent = who;
    row.lastChild.textContent = text;
    if (ok) row.lastChild.className = 'msg ok';
    logEl.appendChild(row);
    while (logEl.children.length > 6) logEl.removeChild(logEl.firstChild);
  }
  mount('heroGraph', {
    w: 520, h: 300, dir: 'h',
    nodes: {
      ticket: N(10, 125, 92, 50, 'Jira ticket', 'DEMO-142'),
      orch: N(150, 120, 112, 60, 'Orchestrator', 'idle', { hub: true }),
      plan: N(320, 12, 96, 42, 'Planner'),
      code: N(320, 84, 96, 42, 'Coder'),
      review: N(320, 156, 96, 42, 'Reviewer'),
      test: N(320, 228, 96, 42, 'Tester'),
      pr: N(440, 125, 70, 50, 'PR', 'draft')
    },
    edges: [
      { id: 't-o', from: 'ticket', to: 'orch' },
      { id: 'o-p', from: 'orch', to: 'plan' }, { id: 'o-c', from: 'orch', to: 'code' },
      { id: 'o-r', from: 'orch', to: 'review' }, { id: 'o-t', from: 'orch', to: 'test' },
      { id: 'c-pr', from: 'code', to: 'pr' },
      { id: 't-pr', from: 'test', to: 'pr' }
    ],
    steps: [
      { on: ['ticket'], subs: [['orch', 'idle'], ['pr', 'draft']], ms: 900, log: ['jira', 'DEMO-142 picked up: add state withholding form'] },
      { on: ['orch'], edges: ['t-o'], subs: [['orch', 'routing']], log: ['orchestrator', 'acceptance criteria parsed, 4 checks'] },
      { on: ['plan'], edges: ['o-p'], log: ['planner', '3 tasks across forms remote and UI kit'] },
      { on: ['code'], edges: ['<o-p', 'o-c'], log: ['coder', 'branch feature/DEMO-142, schema + component'] },
      { on: ['review'], edges: ['<o-c', 'o-r'], log: ['reviewer', 'quality + security scans via MCP: 2 fixes applied'] },
      { on: ['test'], edges: ['<o-r', 'o-t'], log: ['tester', '14 unit tests written, 14 passing'] },
      { on: ['pr'], edges: ['t-pr', '<o-t'], subs: [['orch', 'complete'], ['pr', 'ready']], ms: 1500, log: ['orchestrator', 'pull request ready for engineer review', true], done: true },
      { ms: 2600 }
    ],
    onStep: function (s) {
      if (s.log) log(s.log[0], s.log[1], s.log[2]);
      runState.classList.toggle('done', !!s.done || (!s.on && !s.log));
      runState.firstChild.textContent = (s.done || (!s.on && !s.log)) ? 'Ready for review' : 'Running';
    }
  });


  }

  ngOnDestroy(): void {
    this.disposers.forEach((d) => d());
  }
}
