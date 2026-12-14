import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { reveal } from '@mmasif/ui';

/** About section. Loaded EAGERLY by the shell home page, exposed as ./About. */
@Component({
  selector: 'mm-about-section',
  templateUrl: './about-section.html',
  styleUrl: './about-section.scss',
})
export class About implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private disposers: Array<() => void> = [];

  /** Animated architecture stack under the headline: an agentic layer on top of enterprise systems, every change checked by quality gates. */
  protected readonly layers = [
    { name: 'Agentic layer', tone: 'ai', parts: ['AI agents', 'MCP', 'RAG', 'LLMs'] },
    { name: 'Experience layer', tone: 'ux', parts: ['Angular shell', 'Micro frontends', 'Design system'] },
    { name: 'Enterprise core', tone: 'core', parts: ['APIs & BFF', 'Identity', 'Data', 'CI/CD'] },
    { name: 'Quality gates', tone: 'qa', parts: ['SonarQube', 'Fortify', 'Playwright', 'WCAG'] },
  ];

  /** The build story is hidden until the visitor clicks "About this site". */
  protected readonly open = signal(false);

  protected toggle(): void {
    this.open.update((v) => !v);
    if (this.open()) {
      setTimeout(() => this.host.querySelector('#site-build')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
  }

  /** "About this site": what was built, in order. */
  protected readonly steps = [
    { title: 'A curated knowledge base',
      text: 'I wrote my career up as 46 reviewed Markdown documents, one per project and technology, with facts, depth and outcomes. It is the single source of truth for the assistant.',
      tags: ['Markdown', 'Content design'] },
    { title: 'A RAG assistant on a local LLM',
      text: 'The chat runs on a model on my own Mac mini, not a paid API. Hybrid search (embeddings plus BM25 keyword search, merged with reciprocal rank fusion) finds the right passages, and answers stream back grounded in them, with sources.',
      tags: ['RAG', 'Ollama', 'Llama 3.1', 'Python'] },
    { title: 'Job matching',
      text: 'Paste a job link and the assistant reads the posting, breaks it into requirements and compares each one with my experience. URLs are fetched with SSRF protection: public addresses only, every redirect checked.',
      tags: ['Multi-query retrieval', 'SSRF protection'] },
    { title: 'A secured API gateway',
      text: 'The browser never talks to the model directly. A backend-for-frontend gateway checks the origin, rate-limits visitors, signs requests to the model service, keeps secrets server-side and falls back gracefully when the model is offline.',
      tags: ['BFF', 'Rate limiting', 'HMAC'] },
    { title: 'Live without a cloud bill',
      text: 'The Mac mini reaches the website through an outbound tunnel and registers its current address with a signed, time-limited request. Services restart on their own after a reboot.',
      tags: ['Cloudflare Tunnel', 'Service discovery', 'launchd'] },
    { title: 'Micro frontend architecture',
      text: 'The site is an Angular shell with nine micro frontends in an Nx monorepo, using Native Federation and a shared design-system library. Some sections load eagerly, the rest on demand, and a failing section can be retried without breaking the page.',
      tags: ['Angular 22', 'Native Federation', 'Nx', 'Signals'] },
    { title: 'An incremental migration',
      text: 'The original single-file site was rebuilt piece by piece behind the same design, fonts and animations, the strangler-fig approach I use for enterprise modernisation.',
      tags: ['Strangler fig', 'Design system'] },
    { title: 'Automated evaluation',
      text: 'A 37-case test set scores search and answers separately, plus privacy, prompt-injection and honesty checks. Every run is saved with its settings, and the results are published in the Evaluation section.',
      tags: ['Hit rate', 'MRR', 'Answer accuracy'] },
    { title: 'Guardrails in code',
      text: 'When evaluation showed the model would reveal its instructions despite being told not to, I added guards in code: an input filter for extraction attempts and a streaming output check that stops a leak before the visitor sees it.',
      tags: ['Prompt injection', 'Defense in depth'] },
  ];

  ngAfterViewInit(): void {
    this.disposers.push(reveal(this.host));
  }

  ngOnDestroy(): void {
    this.disposers.forEach((d) => d());
  }
}
