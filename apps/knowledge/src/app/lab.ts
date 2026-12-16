// @ts-nocheck
/** Knowledge-lab diagrams and tabs, ported as-is from the classic site. */
export function startLab(kit) {
  var mount = kit.mount, N = kit.N;
  /* ---------------- lab: multi-agent patterns ---------------- */
  var agentsCaption = document.getElementById('agentsCaption');
  var patterns = {
    sequential: {
      w: 560, h: 220,
      nodes: {
        a: N(10, 85, 110, 50, 'Extract', 'agent 1'),
        b: N(155, 85, 110, 50, 'Transform', 'agent 2'),
        c: N(300, 85, 110, 50, 'Validate', 'agent 3'),
        d: N(445, 85, 105, 50, 'Publish', 'agent 4')
      },
      edges: [{ id: 'ab', from: 'a', to: 'b' }, { id: 'bc', from: 'b', to: 'c' }, { id: 'cd', from: 'c', to: 'd' }],
      steps: [
        { on: ['a'], cap: 'Each agent waits for the one before it.' },
        { on: ['b'], edges: ['ab'], cap: 'Output of step 1 becomes input to step 2.' },
        { on: ['c'], edges: ['bc'], cap: 'Simple to reason about and easy to debug.' },
        { on: ['d'], edges: ['cd'], cap: 'Best when every step depends on the last.' },
        { ms: 1800 }
      ]
    },
    parallel: {
      w: 560, h: 260,
      groups: [{ x: 168, y: 8, w: 214, h: 244, label: 'run at the same time' }],
      nodes: {
        in: N(10, 105, 110, 50, 'PDF form', 'input'),
        f: N(200, 34, 150, 44, 'Field agent', 'fields'),
        l: N(200, 108, 150, 44, 'Layout agent', 'layout'),
        r: N(200, 182, 150, 44, 'Rules agent', 'validation'),
        m: N(430, 105, 120, 50, 'Merge', 'form schema')
      },
      edges: [
        { id: 'if', from: 'in', to: 'f' }, { id: 'il', from: 'in', to: 'l' }, { id: 'ir', from: 'in', to: 'r' },
        { id: 'fm', from: 'f', to: 'm' }, { id: 'lm', from: 'l', to: 'm' }, { id: 'rm', from: 'r', to: 'm' }
      ],
      steps: [
        { on: ['in'], cap: 'One input, split into independent jobs.' },
        { on: ['f', 'l', 'r'], edges: ['if', 'il', 'ir'], ms: 1700, cap: 'Three specialists work at once, so total time drops.' },
        { on: ['m'], edges: ['fm', 'lm', 'rm'], ms: 1500, cap: 'Results merge into one form schema.' },
        { ms: 1800 }
      ]
    },
    loop: {
      w: 560, h: 250,
      nodes: {
        g: N(40, 70, 140, 54, 'Generate', 'draft 1'),
        v: N(300, 70, 140, 54, 'Validate', 'checking'),
        ok: N(300, 180, 140, 50, 'Done', 'passed')
      },
      edges: [
        { id: 'gv', from: 'g', to: 'v' },
        { id: 'vg', d: 'M370,70 C370,10 110,10 110,70', loop: true },
        { id: 'vo', from: 'v', to: 'ok' }
      ],
      steps: [
        { on: ['g'], subs: [['g', 'draft 1'], ['v', 'checking']], cap: 'An agent drafts the output.' },
        { on: ['v'], edges: ['gv'], subs: [['v', '2 issues']], cap: 'A checker finds two issues.' },
        { on: ['g'], edges: ['vg'], subs: [['g', 'draft 2']], cap: 'Feedback loops back. The agent revises.' },
        { on: ['v'], edges: ['gv'], subs: [['v', '1 issue']], cap: 'Closer. One issue left.' },
        { on: ['g'], edges: ['vg'], subs: [['g', 'draft 3']], cap: 'Another pass.' },
        { on: ['v'], edges: ['gv'], subs: [['v', '0 issues']], cap: 'Validation passes.' },
        { on: ['ok'], edges: ['vo'], ms: 1500, cap: 'The loop exits with a result that meets the bar.' },
        { ms: 1800 }
      ]
    }
  };
  function withCaption(spec, capEl) {
    spec.onStep = function (s) { if (s.cap) capEl.textContent = s.cap; };
    return spec;
  }
  var agentsDiagram = mount('agentsGraph', withCaption(patterns.sequential, agentsCaption));
  document.querySelectorAll('[data-pattern]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-pattern]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      agentsDiagram.restart(withCaption(patterns[b.getAttribute('data-pattern')], agentsCaption));
    });
  });

  /* ---------------- lab: MCP ---------------- */
  var mcpDiagram = mount('mcpGraph', withCaption({
    w: 560, h: 300, lazy: true,
    groups: [{ x: 196, y: 8, w: 162, h: 284, label: 'MCP servers' }],
    nodes: {
      agent: N(10, 120, 120, 60, 'AI agent', 'LLM'),
      jira: N(214, 30, 126, 40, 'Jira'),
      gh: N(214, 90, 126, 40, 'GitHub'),
      sonar: N(214, 150, 126, 40, 'Code quality'),
      fort: N(214, 210, 126, 40, 'Security scan'),
      res: N(420, 120, 130, 60, 'Grounded action', 'fix + PR')
    },
    edges: [
      { id: 'aj', from: 'agent', to: 'jira' }, { id: 'ag', from: 'agent', to: 'gh' },
      { id: 'as', from: 'agent', to: 'sonar' }, { id: 'af', from: 'agent', to: 'fort' },
      { id: 'sr', from: 'sonar', to: 'res' }, { id: 'fr', from: 'fort', to: 'res' }
    ],
    steps: [
      { on: ['agent'], cap: 'The agent discovers which tools exist and what they accept.' },
      { on: ['jira'], edges: ['aj'], cap: 'tools/call jira.get_issue  →  requirements' },
      { on: ['sonar'], edges: ['<aj', 'as'], cap: 'tools/call quality.issues  →  code smells on the branch' },
      { on: ['fort'], edges: ['<as', 'af'], cap: 'tools/call security.findings  →  security results' },
      { on: ['gh'], edges: ['<af', 'ag'], cap: 'tools/call github.create_pr  →  draft pull request' },
      { on: ['res'], edges: ['<ag', 'sr', 'fr'], ms: 1600, cap: 'Every change traces back to a real ticket and a real finding.' },
      { ms: 1800 }
    ]
  }, document.getElementById('mcpCaption')));

  /* ---------------- lab: RAG ---------------- */
  var ragDiagram = mount('ragGraph', withCaption({
    w: 560, h: 280, lazy: true,
    groups: [{ x: 4, y: 4, w: 552, h: 112, label: 'indexing' }, { x: 4, y: 136, w: 552, h: 140, label: 'answering' }],
    nodes: {
      docs: N(16, 36, 100, 48, 'Documents', 'policies'),
      chunk: N(148, 36, 100, 48, 'Chunk', '512 tokens'),
      embed: N(280, 36, 100, 48, 'Embed', 'vectors'),
      store: N(420, 36, 120, 48, 'Vector index', '0 chunks'),
      q: N(16, 186, 100, 48, 'Question', 'user'),
      ret: N(170, 186, 110, 48, 'Retrieve', 'top-k'),
      llm: N(310, 186, 100, 48, 'LLM', '+ context'),
      ans: N(440, 186, 100, 48, 'Answer', 'with sources')
    },
    edges: [
      { id: 'dc', from: 'docs', to: 'chunk' }, { id: 'ce', from: 'chunk', to: 'embed' }, { id: 'es', from: 'embed', to: 'store' },
      { id: 'qr', from: 'q', to: 'ret' }, { id: 'sr', d: 'M480,84 C480,140 225,130 225,186' },
      { id: 'rl', from: 'ret', to: 'llm' }, { id: 'la', from: 'llm', to: 'ans' }
    ],
    steps: [
      { on: ['docs'], subs: [['store', '0 chunks']], cap: 'Source documents are collected.' },
      { on: ['chunk'], edges: ['dc'], cap: 'They are split into small, meaningful chunks.' },
      { on: ['embed'], edges: ['ce'], cap: 'Each chunk becomes an embedding vector.' },
      { on: ['store'], edges: ['es'], subs: [['store', '1,240 chunks']], cap: 'Vectors are stored in an index, ready to search.' },
      { on: ['q'], cap: 'A user asks a question.' },
      { on: ['ret'], edges: ['qr', 'sr'], cap: 'The closest chunks are retrieved by similarity.' },
      { on: ['llm'], edges: ['rl'], cap: 'The model answers using only that context.' },
      { on: ['ans'], edges: ['la'], ms: 1600, cap: 'The answer cites its sources.' },
      { ms: 1800 }
    ]
  }, document.getElementById('ragCaption')));

  /* ---------------- lab: micro frontends ---------------- */
  var mfeCaption = document.getElementById('mfeCaption');
  var idle = [{ on: ['shell'], cap: 'The shell loads each remote at runtime.', ms: 1400 },
              { on: ['r1', 'r2', 'r3', 'r4'], edges: ['s1', 's2', 's3', 's4'], ms: 1800, cap: 'Remotes are built and deployed separately.' },
              { on: ['kit'], edges: ['k1', 'k2', 'k3', 'k4'], ms: 1600, cap: 'All of them share one UI kit.' },
              { ms: 1600 }];
  var mfeSpec = {
    w: 560, h: 300, lazy: true, dir: 'v',
    nodes: {
      shell: N(150, 12, 260, 54, 'Shell application', 'routing, auth, layout', { hub: true }),
      r1: N(10, 120, 124, 54, 'Tax forms', 'v2.3'),
      r2: N(148, 120, 124, 54, 'Eligibility', 'v1.8'),
      r3: N(286, 120, 124, 54, 'State forms', 'v3.1'),
      r4: N(424, 120, 126, 54, 'Offboarding', 'v1.2'),
      kit: N(10, 234, 540, 50, 'Shared UI kit', 'one design system, accessible by default')
    },
    edges: [
      { id: 's1', from: 'shell', to: 'r1' }, { id: 's2', from: 'shell', to: 'r2' },
      { id: 's3', from: 'shell', to: 'r3' }, { id: 's4', from: 'shell', to: 'r4' },
      { id: 'k1', from: 'kit', to: 'r1' }, { id: 'k2', from: 'kit', to: 'r2' },
      { id: 'k3', from: 'kit', to: 'r3' }, { id: 'k4', from: 'kit', to: 'r4' }
    ],
    steps: idle
  };
  var mfeDiagram = mount('mfeGraph', withCaption(mfeSpec, mfeCaption));
  var version = 1;
  document.getElementById('deployBtn').addEventListener('click', function () {
    version += 1;
    var v = 'v3.' + version;
    mfeSpec.steps = [
      { on: ['r3'], subs: [['r3', 'building ' + v]], cap: 'Only the State forms remote is rebuilt.', ms: 1300 },
      { on: ['r3'], subs: [['r3', 'deploying ' + v]], cap: 'It deploys on its own. Nothing else changes.', ms: 1300 },
      { on: ['shell'], edges: ['s3'], subs: [['r3', v]], cap: 'The shell picks up the new version on the next load.', ms: 1600 },
      { on: ['r1', 'r2', 'r4'], cap: 'Tax forms, Eligibility and Offboarding never redeployed.', ms: 2000 }
    ].concat(idle);
    mfeDiagram.restart(withCaption(mfeSpec, mfeCaption));
  });

  /* ---------------- lab tabs ---------------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.lab-tab'));
  var tabDiagrams = { 'tab-agents': agentsDiagram, 'tab-mcp': mcpDiagram, 'tab-rag': ragDiagram, 'tab-mfe': mfeDiagram };
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      var d = tabDiagrams[t.id];
      if (on) { d.visible = true; d.i = 0; d.setActive(true); } else d.setActive(false);
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
      }
    });
  });
  [mcpDiagram, ragDiagram, mfeDiagram].forEach(function (d) { d.active = false; });
}
