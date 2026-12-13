// @ts-nocheck
/**
 * Projects agent fleet (robots, wires to the agent core, live architecture briefs), ported as-is
 * from the classic site. Timers and window listeners are tracked so they stop when the page closes.
 */
export function startFleet() {
  var SVGNS = 'http://www.w3.org/2000/svg';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers = [], winListeners = [];
  var setTimeout = function (fn, ms) { var id = window.setTimeout(fn, ms); timers.push(id); return id; };
  var clearTimeout = function (id) { window.clearTimeout(id); };
  function onWindow(type, fn, opts) { window.addEventListener(type, fn, opts); winListeners.push([type, fn, opts]); }
  /* ---------------- projects: agent fleet + architecture briefs ---------------- */
  function robot(kind, uid) {
    var m = 'url(#' + uid + 'm)', g = 'url(#' + uid + 'g)', V = '#15110e', J = '#5d564e';
    var defs = '<defs><linearGradient id="' + uid + 'm" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e4ddd2"/><stop offset=".8" stop-color="#a39a8e"/><stop offset="1" stop-color="#6c645b"/></linearGradient>' +
      '<radialGradient id="' + uid + 'g"><stop offset="0" stop-color="currentColor" stop-opacity=".9"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>';
    var beacon = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 2.4) + '" fill="' + g + '" opacity=".7"/><circle class="beacon" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="currentColor"/>'; };
    var eye = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 2) + '" fill="' + g + '" opacity=".55"/><circle class="eye" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="currentColor"/>'; };
    var body = {
      conductor:
        '<path d="M50 18V9" stroke="' + J + '" stroke-width="2.5"/>' + beacon(50, 7, 3.4) +
        '<path d="M23 38C23 9 77 9 77 38" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>' +
        '<rect x="17" y="30" width="10" height="17" rx="5" fill="currentColor"/><rect x="73" y="30" width="10" height="17" rx="5" fill="currentColor"/>' +
        '<path d="M21 46q0 13 15 13" fill="none" stroke="' + J + '" stroke-width="2"/>' + beacon(37, 59, 2.2) +
        '<rect x="26" y="18" width="48" height="38" rx="16" fill="' + m + '"/>' +
        '<rect x="32" y="27" width="36" height="19" rx="9.5" fill="' + V + '"/>' + eye(43, 36.5, 3.6) + eye(57, 36.5, 3.6) +
        '<rect x="45" y="56" width="10" height="6" fill="' + J + '"/>' +
        '<rect x="22" y="63" width="9" height="22" rx="4.5" fill="' + m + '"/><rect x="69" y="63" width="9" height="22" rx="4.5" fill="' + m + '"/>' +
        '<path d="M32 62h36l-4 28q-14 7-28 0z" fill="' + m + '"/>' +
        '<rect x="41" y="68" width="18" height="15" rx="3.5" fill="' + V + '"/>' +
        '<g class="eq"><rect x="44" y="71" width="3" height="9" rx="1" fill="currentColor"/><rect x="48.5" y="71" width="3" height="9" rx="1" fill="currentColor"/><rect x="53" y="71" width="3" height="9" rx="1" fill="currentColor"/></g>',
      drone:
        '<g class="wingL"><path d="M30 44 7 35q-6 9 1 18l22 3z" fill="' + m + '" stroke="currentColor" stroke-width="1.5"/><path d="M12 43h14" stroke="currentColor" stroke-width="2"/></g>' +
        '<g class="wingR"><path d="M70 44 93 35q6 9-1 18l-22 3z" fill="' + m + '" stroke="currentColor" stroke-width="1.5"/><path d="M74 43h14" stroke="currentColor" stroke-width="2"/></g>' +
        '<path d="M44 28 50 15 56 28z" fill="currentColor"/>' +
        '<ellipse cx="50" cy="47" rx="24" ry="22" fill="' + m + '"/>' +
        '<rect x="30" y="39" width="40" height="15" rx="7.5" fill="' + V + '"/>' +
        '<ellipse cx="44" cy="46.5" rx="11" ry="6" fill="' + g + '" opacity=".6"/><rect class="scan" x="36" y="43.5" width="14" height="6" rx="3" fill="currentColor"/>' +
        '<rect x="37" y="67" width="9" height="7" rx="2" fill="' + J + '"/><rect x="54" y="67" width="9" height="7" rx="2" fill="' + J + '"/>' +
        '<path class="thrust" d="M38.5 74 41.5 92 44.5 74z" fill="currentColor" opacity=".9"/><path class="thrust" d="M55.5 74 58.5 92 61.5 74z" fill="currentColor" opacity=".9"/>',
      orb:
        '<path d="M50 26v-8" stroke="' + J + '" stroke-width="2.5"/>' + beacon(50, 16, 3) +
        '<g transform="rotate(-22 50 50)"><g class="ringA"><ellipse cx="50" cy="50" rx="41" ry="13" fill="none" stroke="currentColor" stroke-width="2" opacity=".75"/><circle cx="9" cy="50" r="3.2" fill="currentColor"/><circle cx="91" cy="50" r="3.2" fill="currentColor"/></g></g>' +
        '<circle cx="50" cy="50" r="24" fill="' + m + '"/>' +
        '<g transform="rotate(28 50 50)"><g class="ringB"><ellipse cx="50" cy="50" rx="36" ry="10" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".55" stroke-dasharray="4 4"/><rect x="83" y="47" width="6" height="6" rx="1.5" fill="currentColor"/></g></g>' +
        '<rect x="36" y="41" width="28" height="15" rx="7.5" fill="' + V + '"/>' + eye(44, 48.5, 3) + eye(56, 48.5, 3) +
        '<path d="M42 75h16l-4 13h-8z" fill="' + m + '"/>',
      stack:
        '<path d="M50 22v-8" stroke="' + J + '" stroke-width="2.5"/>' + beacon(50, 12, 3) +
        '<path d="M35 38a15 15 0 0 1 30 0z" fill="' + m + '"/>' +
        '<rect x="40" y="26" width="20" height="8" rx="4" fill="' + V + '"/><g class="look">' + eye(50, 30, 2.6) + '</g>' +
        '<rect x="31" y="39" width="38" height="14" rx="6" fill="' + m + '"/>' +
        '<rect x="27" y="55" width="46" height="14" rx="6" fill="' + m + '"/>' +
        '<rect x="23" y="71" width="54" height="15" rx="6.5" fill="' + m + '"/>' +
        '<path d="M36 46h20M33 62h28M29 78h36" stroke="' + V + '" stroke-width="2" stroke-linecap="round" opacity=".55"/>' +
        beacon(63, 46, 2) + beacon(67, 62, 2) + beacon(71, 78.5, 2),
      cube:
        '<path d="M50 20V10" stroke="' + J + '" stroke-width="2.5"/>' + beacon(50, 8, 3.2) +
        '<path d="M28 30 50 19 72 30 50 41z" fill="#f6f1ea"/>' +
        '<path d="M28 30 50 41v33L28 63z" fill="' + m + '"/>' +
        '<path d="M50 41 72 30v33L50 74z" fill="#8d8479"/>' +
        '<g transform="matrix(1 .5 0 1 0 -15)"><rect x="31" y="47" width="16" height="22" rx="2.5" fill="' + V + '"/>' +
        '<rect class="tile" x="33" y="49.5" width="5.5" height="8" rx="1" fill="currentColor"/><rect class="tile" x="40" y="49.5" width="5.5" height="8" rx="1" fill="currentColor"/>' +
        '<rect class="tile" x="40" y="59" width="5.5" height="8" rx="1" fill="currentColor"/><rect class="tile" x="33" y="59" width="5.5" height="8" rx="1" fill="currentColor"/></g>' +
        '<g transform="matrix(1 -.5 0 1 0 25)"><circle cx="58" cy="25" r="2.4" fill="currentColor"/><circle cx="65" cy="25" r="2.4" fill="currentColor"/></g>' +
        '<rect x="33" y="70" width="7" height="13" rx="2" fill="' + J + '"/><rect x="58" y="68" width="7" height="13" rx="2" fill="' + J + '"/>' +
        '<ellipse cx="36.5" cy="84" rx="6" ry="2.5" fill="' + J + '"/><ellipse cx="61.5" cy="82" rx="6" ry="2.5" fill="' + J + '"/>',
      radar:
        '<g class="sweep"><path d="M50 30 50 2a28 28 0 0 1 24 13.5z" fill="currentColor" opacity=".16"/></g>' +
        '<g class="dish"><ellipse cx="50" cy="31" rx="24" ry="9" fill="' + m + '" stroke="currentColor" stroke-width="1.5"/><ellipse cx="50" cy="30" rx="15" ry="5" fill="' + V + '"/>' +
        '<path d="M50 30V17" stroke="' + J + '" stroke-width="2"/>' + beacon(50, 15, 2.8) + '</g>' +
        '<rect x="45" y="38" width="10" height="13" rx="2" fill="' + J + '"/>' +
        '<rect x="22" y="56" width="9" height="20" rx="4.5" fill="' + m + '"/><rect x="69" y="56" width="9" height="20" rx="4.5" fill="' + m + '"/>' +
        '<rect x="31" y="50" width="38" height="36" rx="14" fill="' + m + '"/>' +
        '<circle cx="50" cy="66" r="9" fill="' + V + '" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="66" r="7" fill="' + g + '" opacity=".7"/><circle class="eye" cx="50" cy="66" r="3.4" fill="currentColor"/><circle cx="52.5" cy="63.5" r="1.3" fill="#fff"/>' +
        '<rect x="29" y="86" width="42" height="9" rx="4.5" fill="#4d4740"/><path d="M34 90.5h32" stroke="#6c645b" stroke-width="2" stroke-dasharray="3 3"/>'
    }[kind];
    return '<svg class="bot" viewBox="0 0 100 100" aria-hidden="true">' + defs + body + '</svg>';
  }
  var PI = {
    ticket: '<path d="M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M10 7v12"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    file: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/>',
    split: '<path d="M4 12h5M9 12l5-6h6M9 12l5 6h6M14 12h6"/>',
    loop: '<path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/>',
    plug: '<path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 4.5-8 12-8 0 7.5-4 11-8 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    plane: '<path d="M10.5 21 13 14l7-2.5c1.2-.4 1.2-2.1 0-2.5L13 6.5 10.5 3h-1l1 5.5L5 10 3.5 8h-1l1 4-1 4h1L5 14l5.5 1.5-1 5.5z"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PI[k] + '</svg>'; }

  var PROJECTS = [
    { id: 'orch', cat: 'ai', code: 'ORCH-01', bot: 'conductor', accent: '#a78bfa',
      role: 'SDLC orchestrator bot', badge: 'In daily use', catLabel: 'Agentic AI',
      title: 'Ticket-to-PR Agent Orchestrator',
      status: ['picked up DEMO-142', 'planner: 3 tasks', 'tests 14/14 passing', 'PR ready for review'],
      summary: 'A fleet of specialized AI agents that takes a Jira or Aha! ticket from acceptance criteria to a reviewed, tested pull request.',
      pipe: [['ticket', 'Ticket intake', 'Jira / Aha! story and acceptance criteria'], ['brain', 'Plan', 'Planner maps tasks to modules and APIs'], ['code', 'Build & review', 'Coder and reviewer agents, quality tools via MCP'], ['check', 'Engineer gate', 'Tests pass, human approves, CI/CD ships']],
      challenge: 'Routine stories still took days of hand-offs: refining tickets, setting up branches, writing boilerplate, chasing review comments and back-filling tests. Senior engineers spent their time on mechanics instead of design.',
      built: 'An orchestrator with seven specialist agents in VS Code (architecture, implementation, review, debugging, documentation, security and testing) driven by Claude and GPT models. It reads the ticket, plans the work, creates the branch, implements to our architecture rules, reviews against SonarQube and Fortify findings, writes tests and hands a pull request to an engineer.',
      impact: [['Ticket → PR', 'one continuous agent flow'], ['7 agents', 'specialist roles, one orchestrator'], ['100% reviewed', 'an engineer approves every change']],
      sim: [
        ['1. Ticket', '<span class="k">jira</span> DEMO-142  Add state tax withholding form\n  acceptance criteria   4\n  touches               forms remote, UI kit, API\n<span class="k">orchestrator</span> routing to planner'],
        ['2. Agents at work', '<span class="v">planner</span>   3 tasks created\n<span class="v">coder</span>     branch feature/DEMO-142, schema + component\n<span class="v">reviewer</span>  sonar.issues via MCP: 2 fixes applied\n<span class="v">security</span>  fortify.findings via MCP: 0 new\n<span class="v">tester</span>    14 unit tests written'],
        ['3. Pull request', '<span class="ok">✓</span> tests 14/14 passing\n<span class="ok">✓</span> coverage gate met\n<span class="ok">✓</span> accessibility checks clean\n<span class="k">PR</span> ready, waiting for engineer review']
      ],
      stack: ['Claude', 'GPT', 'VS Code agents', 'MCP', 'Jira', 'Aha!', 'SonarQube', 'Fortify', 'Git'] },

    { id: 'form', cat: 'ai', code: 'FORM-02', bot: 'drone', accent: '#f07a54',
      role: 'Form forge bot', badge: 'Google ADK', catLabel: 'Agentic AI',
      title: 'PDF-to-Digital-Form Agent Pipeline',
      status: ['reading uploaded PDF', 'parallel: fields · layout · rules', 'validator loop: pass 3', 'schema published'],
      summary: 'Multi-agent pipeline that turns a static PDF form into a validated, ready-to-render digital form schema.',
      pipe: [['file', 'PDF intake', 'Static government or customer form'], ['split', 'Parallel agents', 'Fields, layout and rules extracted at once'], ['loop', 'Validation loop', 'Refines until the schema passes'], ['rocket', 'Live form', 'Rendered by the forms platform']],
      challenge: 'Every new or changed compliance form meant hand-building a digital version: reading the PDF, mapping each field, writing validation and testing the layout. It was slow, repetitive and easy to get wrong.',
      built: 'Designed and built a proof of concept in Google ADK where parallel agents extract fields, layout and validation rules from the PDF, a merge step builds one schema, and a loop agent keeps refining until it validates. I defined how generated schemas plug into the existing form platform and how they are checked before anyone sees them, and built a React chatbot with CopilotKit and AG-UI that expands the form in plain language.',
      impact: [['PDF → schema', 'form generation without hand-mapping'], ['Parallel + loop', 'ADK agent patterns'], ['Validated', 'before a person reviews it']],
      sim: [
        ['1. Raw PDF', '<span class="k">[pdf]</span> state_withholding_form.pdf  (static, 2 pages)\n  Employee name     ____________________\n  Filing status     [ ] single  [ ] married\n  Allowances        ____\n  Signature         ____________________'],
        ['2. Agents', '<span class="v">fields agent</span>   12 fields found\n<span class="v">layout agent</span>   3 sections, 2 columns\n<span class="v">rules agent</span>    required, numeric, date rules\n<span class="v">validator</span>      pass 1: 2 issues  pass 2: 1 issue  pass 3: <span class="ok">clean</span>'],
        ['3. Form schema', '{\n  "form": "state-withholding",\n  "sections": ["employee", "filing", "signature"],\n  "fields": 12,\n  "validation": "<span class="ok">passed</span>"\n}']
      ],
      stack: ['Google ADK', 'Gemini', 'CopilotKit', 'AG-UI', 'RAG', 'Angular', 'TypeScript'] },

    { id: 'mcp', cat: 'ai', code: 'MCP-03', bot: 'orb', accent: '#5eead4',
      role: 'Toolsmith bot', badge: 'Model Context Protocol', catLabel: 'Agentic AI',
      title: 'MCP-Connected Quality & Security Agents',
      status: ['tools/list: 4 servers', 'sonar.issues on branch', 'fortify: 0 new findings', 'fix proposed'],
      summary: 'Coding agents wired to Jira, GitHub, SonarQube and Fortify through MCP, so reviews and fixes start from real findings.',
      pipe: [['plug', 'MCP servers', 'Jira, GitHub, SonarQube, Fortify'], ['brain', 'Agent reasoning', 'Copilot custom agents and Claude Code'], ['shield', 'Grounded fix', 'Change tied to a real finding'], ['check', 'Human review', 'Engineer approves the pull request']],
      challenge: 'Code-quality and security findings piled up in separate tools. Developers had to jump between dashboards, and AI assistants guessed at problems because they could not see the real data.',
      built: 'Introduced GitHub Copilot custom agents and Claude Code connected through the Model Context Protocol to Jira, GitHub, SonarQube and Fortify. Agents discover the tools, pull the actual issue and finding, propose a fix and open a pull request. I set the team guidelines for prompting, scoping tool access and reviewing AI-generated code.',
      impact: [['One protocol', 'for every engineering tool'], ['Real findings', 'not guesses, drive each fix'], ['Scoped access', 'agents only touch what they need']],
      sim: [
        ['1. Finding', '<span class="k">sonarqube</span> cognitive complexity too high\n  file      form-validator.ts\n  rule      complexity 22 (limit 15)\n<span class="k">jira</span>      linked to DEMO-157'],
        ['2. MCP calls', '<span class="v">tools/call</span> jira.get_issue      → requirements\n<span class="v">tools/call</span> sonar.issues        → 3 hotspots\n<span class="v">tools/call</span> fortify.findings    → 0 new\n<span class="v">agent</span>      refactor into 3 smaller validators'],
        ['3. Grounded fix', '<span class="ok">✓</span> complexity 22 → 9\n<span class="ok">✓</span> unit tests passing\n<span class="ok">✓</span> no new security findings\n<span class="k">github</span> draft PR opened for engineer review']
      ],
      stack: ['MCP', 'GitHub Copilot', 'Claude Code', 'Jira', 'GitHub', 'SonarQube', 'Fortify'] },

    { id: 'mfe', cat: 'enterprise', code: 'MFE-04', bot: 'stack', accent: '#fbbf24',
      role: 'Platform bot', badge: 'Flagship platform', catLabel: 'Enterprise platform',
      title: 'Employee Onboarding & Compliance Platform',
      status: ['shell online', '4 remotes loaded', 'state-forms v3.3 deployed', 'WCAG checks clean'],
      summary: 'Enterprise HR platform that brings I-9, WOTC and tax withholding forms into consistent digital onboarding workflows.',
      pipe: [['layers', 'Shell app', 'Routing, auth and layout'], ['split', 'Micro frontends', 'Module Federation remotes per form area'], ['grid', 'Shared UI kit', 'One accessible component library'], ['lock', 'BFF & APIs', 'Secure enterprise integration']],
      challenge: 'Employers each need their own form presentation and data capture, regulations keep changing, and one large front end meant every change waited on every other team.',
      built: 'Own the solution architecture: an Angular shell application loading independently deployable micro frontends with Module Federation, an Nx monorepo with a shared UI kit, and Node.js/Express BFF services. Quality is built into CI/CD with SonarQube coverage, Fortify scans and WCAG accessibility checks. I partner with product, compliance and backend teams to turn regulations into designs.',
      impact: [['Independent', 'deploys for each form area'], ['Configurable', 'per-customer form experiences'], ['Accessible', 'WCAG built into every release']],
      sim: [
        ['1. Shell', '<span class="k">shell</span> booting\n  /tax           → tax-forms remote      v2.3\n  /eligibility   → eligibility remote    v1.8\n  /state         → state-forms remote    v3.2\n  /offboarding   → offboarding remote    v1.2'],
        ['2. Deploy one remote', '<span class="k">ci</span> state-forms  build v3.3  <span class="ok">ok</span>\n<span class="k">ci</span> state-forms  tests       <span class="ok">ok</span>\n<span class="k">ci</span> state-forms  deploy      <span class="ok">ok</span>\n   tax, eligibility, offboarding: untouched'],
        ['3. Live', '<span class="ok">✓</span> shell picks up state-forms v3.3 on next load\n<span class="ok">✓</span> shared UI kit, same look everywhere\n<span class="ok">✓</span> accessibility and security gates passed']
      ],
      stack: ['Angular', 'TypeScript', 'Module Federation', 'Nx', 'Node.js', 'Express', 'PrimeNG', 'SonarQube', 'Fortify', 'WCAG'] },

    { id: 'kit', cat: 'enterprise', code: 'KIT-05', bot: 'cube', accent: '#f472b6',
      role: 'Design system bot', badge: 'Nx monorepo', catLabel: 'Enterprise platform',
      title: 'Shared UI Kit & Monorepo',
      status: ['tokens compiled', 'components published', 'a11y checks passing', 'used by every remote'],
      summary: 'One accessible component library that every micro frontend builds from, so the whole product looks and behaves the same.',
      pipe: [['grid', 'Design tokens', 'Color, type and spacing'], ['code', 'Components', 'Fields, layouts, form patterns'], ['shield', 'Quality gates', 'Accessibility and unit tests'], ['layers', 'Every remote', 'Consumed as Nx libraries']],
      challenge: 'With several teams shipping their own micro frontends, forms started to drift: different spacing, different validation behavior and uneven accessibility.',
      built: 'Designed and built a shared UI kit in an Nx monorepo: design tokens, reusable form components and responsive layouts, with accessibility and unit tests in the pipeline. Every micro frontend consumes the kit, so a fix in one place lands everywhere.',
      impact: [['One kit', 'every form, same behavior'], ['Nx', 'shared libraries and boundaries'], ['a11y first', 'checks in every build']],
      sim: [
        ['1. Tokens', '<span class="k">tokens</span>\n  color.primary   #2346c4\n  space.md        16px\n  radius.field    6px\n  type.body       16 / 24'],
        ['2. Components', '<span class="v">ui-field</span>       label, hint, error states\n<span class="v">ui-address</span>     validated address block\n<span class="v">ui-signature</span>   accessible e-sign capture\n<span class="ok">✓</span> unit tests and a11y checks passing'],
        ['3. Every remote', 'tax-forms       uses @org/ui-kit\neligibility     uses @org/ui-kit\nstate-forms     uses @org/ui-kit\noffboarding     uses @org/ui-kit\n<span class="ok">✓</span> one fix, shipped everywhere']
      ],
      stack: ['Angular', 'Nx', 'PrimeNG', 'TypeScript', 'SCSS', 'Jest', 'WCAG'] },

    { id: 'faa', cat: 'federal', code: 'ATC-06', bot: 'radar', accent: '#7dd3fc',
      role: 'Skyward bot', badge: 'FAA 2015 – 2022', catLabel: 'Federal system',
      title: 'Air Traffic Control Platforms',
      status: ['watch schedule published', 'iPad training synced', 'airspace mapper online', 'analytics updated'],
      summary: 'Angular applications for the Federal Aviation Administration, from 24x7 facility operations to a controller training program planned for nationwide rollout.',
      pipe: [['plane', 'Operations', 'ATOMS: schedules, bidding, sign-in'], ['lock', 'Secure access', 'Keycloak authentication'], ['rocket', 'Training apps', 'Gamified iPad and desktop training'], ['chart', 'Analytics', 'Matomo and Chart.js reporting']],
      challenge: 'Air traffic control facilities never close. Scheduling, sign-in and credential tracking had to be exact for payroll, and a new training program had to reach controllers nationwide on iPads.',
      built: 'Built the AngularJS front end for ATOMS (watch schedules, bidding, sign-in through NOP, position and training tracking), then led Angular 7–10 development for the training platform on a Spring Boot and MongoDB backend: Keycloak security, Airspace Mapper and Visualizer on the Google Maps API, analytics with Matomo and Chart.js, and an Angular starter kit for other FAA teams.',
      impact: [['24x7', 'facility operations supported'], ['First facility', 'training live, nationwide rollout planned'], ['Starter kit', 'reused by other FAA teams']],
      sim: [
        ['1. Operations', '<span class="k">atoms</span> watch schedule published\n  bids        open for next period\n  sign-in     synced with NOP\n  credentials tracked for payroll'],
        ['2. Training', '<span class="k">training</span> module released to iPads\n  airspace mapper   loaded\n  visualizer        live\n  access            Keycloak SSO'],
        ['3. Analytics', '<span class="k">matomo</span> training events collected\n<span class="k">chart.js</span> progress dashboard updated\n<span class="ok">✓</span> supervisors see completion by facility']
      ],
      stack: ['Angular', 'AngularJS', 'Spring Boot', 'MongoDB', 'Keycloak', 'Google Maps API', 'Matomo', 'Chart.js', 'Jenkins'] }
  ];

  var stations = document.getElementById('stations');
  var brief = document.getElementById('brief');
  var legend = document.getElementById('legend');
  var simTimer = null, openId = null;
  PROJECTS.forEach(function (p) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'station'; b.dataset.cat = p.cat; b.dataset.id = p.id;
    b.style.setProperty('--accent', p.accent);
    b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'brief');
    b.innerHTML = '<span class="unit">' + robot(p.bot, 'st' + p.id) + '<span class="holo" aria-hidden="true"></span><span class="code">' + p.code + '</span></span>' +
      '<span class="card"><span class="role"><i aria-hidden="true"></i><span class="r"></span><span class="badge"></span></span><h3></h3><span class="status" aria-hidden="true"></span><span class="open">Deploy &amp; open brief &rarr;</span></span>';
    b.querySelector('.r').textContent = p.role;
    b.querySelector('.badge').textContent = p.badge;
    b.querySelector('h3').textContent = p.title;
    b.addEventListener('pointermove', function (e) { var r = b.querySelector('.card').getBoundingClientRect(); b.style.setProperty('--cx', (e.clientX - r.left) + 'px'); b.style.setProperty('--cy', (e.clientY - r.top) + 'px'); });
    b.addEventListener('click', function () { if (openId === p.id) closeBrief(); else openBrief(p, b); });
    stations.appendChild(b);
    var t = document.createElement('button');
    t.type = 'button'; t.dataset.id = p.id; t.dataset.cat = p.cat; t.style.setProperty('--accent', p.accent);
    t.innerHTML = '<span class="n">0' + (PROJECTS.indexOf(p) + 1) + '</span><span class="c">' + p.code + '</span><span class="t"></span><span class="go" aria-hidden="true">&#8599;</span>';
    t.querySelector('.t').textContent = p.title;
    t.addEventListener('click', function () { openBrief(p, b); });
    legend.appendChild(t);
    var st = b.querySelector('.status'), si = 0;
    (function typeStatus() {
      var text = '> ' + p.status[si % p.status.length], n = 0;
      if (reduced) { st.textContent = text; return; }
      (function step() { st.textContent = text.slice(0, ++n); if (n < text.length) setTimeout(step, 26); else setTimeout(function () { si++; typeStatus(); }, 2400 + Math.random() * 1600); })();
    })();
  });
  ['all', 'ai', 'enterprise', 'federal'].forEach(function (c) {
    document.getElementById('count-' + c).textContent = PROJECTS.filter(function (p) { return c === 'all' || p.cat === c; }).length;
  });

  /* agent core in the middle of the deck, with wires to each card (wide screens) */
  var core = document.createElement('div');
  core.className = 'core'; core.setAttribute('aria-hidden', 'true');
  core.innerHTML = '<span class="ring r6"></span><span class="ring r5"></span><span class="ring r7"></span><span class="ring"></span><span class="ring r2"></span><span class="ring r3"></span><span class="ring r4"></span>' +
    '<div class="core-text"><p class="core-k">Agent core &middot; idle</p><p class="core-t">Select an agent to deploy</p><p class="core-s">6 agents online</p></div>';
  stations.appendChild(core);
  var wires = document.createElementNS(SVGNS, 'svg');
  wires.setAttribute('class', 'wires'); wires.setAttribute('aria-hidden', 'true');
  stations.insertBefore(wires, stations.firstChild);
  function setCore(p) {
    var k = core.querySelector('.core-k'), t = core.querySelector('.core-t'), sub = core.querySelector('.core-s');
    if (p) { core.style.setProperty('--core', p.accent); k.textContent = 'Deployed \u00b7 ' + p.code; t.textContent = p.title; sub.textContent = 'Full architecture brief unlocked below \u2193'; core.classList.remove('flash'); void core.offsetWidth; core.classList.add('flash'); }
    else { core.style.removeProperty('--core'); k.textContent = 'Agent core \u00b7 idle'; t.textContent = 'Select an agent to deploy'; sub.textContent = stations.querySelectorAll('.station:not([hidden])').length + ' agents online'; }
  }
  /* idle mode: when no agent is selected, data flows from each agent to the core, one at a time */
  var idleList = [], idleIdx = -1, idleTimer = null;
  function anyOpen() { return !!stations.querySelector('.station[aria-expanded="true"]'); }
  function clearIdle() {
    idleList.forEach(function (it) { it.path.classList.remove('idle'); it.st.classList.remove('ping'); });
    Array.prototype.slice.call(wires.querySelectorAll('.idle-dot')).forEach(function (c) { c.remove(); });
  }
  function idleStep() {
    idleTimer = setTimeout(idleStep, 1700);
    if (reduced || anyOpen() || !idleList.length || getComputedStyle(core).display === 'none') { clearIdle(); return; }
    clearIdle();
    idleIdx = (idleIdx + 1) % idleList.length;
    var it = idleList[idleIdx];
    if (!it.path.isConnected) return;
    it.path.style.setProperty('--w', it.accent); it.st.style.setProperty('--w', it.accent);
    it.path.classList.add('idle'); it.st.classList.add('ping');
    var dot = document.createElementNS(SVGNS, 'circle'); dot.setAttribute('r', '4'); dot.setAttribute('class', 'idle-dot'); dot.style.setProperty('--w', it.accent);
    var mo = document.createElementNS(SVGNS, 'animateMotion');
    mo.setAttribute('dur', '1.3s'); mo.setAttribute('repeatCount', '1'); mo.setAttribute('fill', 'freeze'); mo.setAttribute('begin', 'indefinite'); mo.setAttribute('path', it.d);
    dot.appendChild(mo); wires.appendChild(dot);
    try { mo.beginElement(); } catch (e) {}
    setTimeout(function () {
      if (anyOpen()) return;
      core.style.setProperty('--core', it.accent); core.classList.remove('flash'); void core.offsetWidth; core.classList.add('flash');
      setTimeout(function () { if (!anyOpen()) core.style.removeProperty('--core'); }, 900);
    }, 1250);
  }
  setTimeout(idleStep, 1200);
  function drawWires() {
    idleList.forEach(function (it) { it.st.classList.remove('ping'); });
    idleList = [];
    while (wires.firstChild) wires.removeChild(wires.firstChild);
    if (getComputedStyle(core).display === 'none') return;
    var box = stations.getBoundingClientRect(), c = core.getBoundingClientRect();
    var cx = c.left + c.width / 2 - box.left, cy = c.top + c.height / 2 - box.top, rad = c.width / 2;
    stations.querySelectorAll('.station').forEach(function (st) {
      if (st.hidden) return;
      var card = st.querySelector('.card').getBoundingClientRect();
      var left = card.left + card.width / 2 < c.left + c.width / 2;
      var x1 = (left ? card.right : card.left) - box.left, y1 = card.top + card.height / 2 - box.top;
      var ang = Math.atan2(y1 - cy, x1 - cx), x2 = cx + Math.cos(ang) * rad, y2 = cy + Math.sin(ang) * rad;
      var mx = (x1 + x2) / 2;
      var d = 'M' + x1 + ',' + y1 + ' C' + mx + ',' + y1 + ' ' + mx + ',' + y2 + ' ' + x2 + ',' + y2;
      var path = document.createElementNS(SVGNS, 'path');
      path.setAttribute('d', d);
      var on = st.getAttribute('aria-expanded') === 'true';
      if (on) {
        var p = PROJECTS.filter(function (q) { return q.id === st.dataset.id; })[0];
        wires.style.setProperty('--wire', p.accent);
        path.setAttribute('class', 'on');
      }
      wires.appendChild(path);
      if (!on) { var pp = PROJECTS.filter(function (q) { return q.id === st.dataset.id; })[0]; idleList.push({ path: path, d: d, st: st, accent: pp.accent }); }
      if (on && !reduced) {
        var dot = document.createElementNS(SVGNS, 'circle'); dot.setAttribute('r', '4');
        var mo = document.createElementNS(SVGNS, 'animateMotion');
        mo.setAttribute('dur', '1.6s'); mo.setAttribute('repeatCount', 'indefinite'); mo.setAttribute('path', d);
        dot.appendChild(mo); wires.appendChild(dot);
      }
    });
  }
  onWindow('resize', drawWires);
  if (window.ResizeObserver) new ResizeObserver(drawWires).observe(stations);
  setTimeout(drawWires, 300);
  document.querySelectorAll('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter'), shown = 0;
      document.querySelectorAll('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)); });
      stations.querySelectorAll('.station').forEach(function (s) { var on = f === 'all' || s.dataset.cat === f; s.hidden = !on; if (on) shown++; });
      legend.querySelectorAll('button').forEach(function (t) { t.hidden = !(f === 'all' || t.dataset.cat === f); });
      if (!openId) setCore(null); setTimeout(drawWires, 50);
      document.getElementById('fleetCount').textContent = shown + ' online';
      if (openId && stations.querySelector('[data-id="' + openId + '"]').hidden) closeBrief();
    });
  });

  function runSim(p, start) {
    clearTimeout(simTimer);
    var steps = document.getElementById('simSteps'), screen = document.getElementById('simScreen');
    steps.innerHTML = '';
    p.sim.forEach(function (s, i) {
      var t = document.createElement('button');
      t.type = 'button'; t.setAttribute('role', 'tab'); t.textContent = s[0];
      t.addEventListener('click', function () { show(i, false); });
      steps.appendChild(t);
    });
    function show(i, auto) {
      clearTimeout(simTimer);
      Array.prototype.forEach.call(steps.children, function (t, j) { t.setAttribute('aria-selected', String(i === j)); });
      var lines = p.sim[i][1].split('\n'), n = 0;
      screen.innerHTML = '';
      (function line() {
        n++;
        screen.innerHTML = lines.slice(0, n).join('\n') + (n < lines.length || auto ? '<span class="cur"></span>' : '');
        if (n < lines.length) simTimer = setTimeout(line, reduced ? 0 : 320);
        else if (auto && !reduced) simTimer = setTimeout(function () { show((i + 1) % p.sim.length, true); }, 3200);
      })();
    }
    show(start || 0, true);
  }
  function openBrief(p, card) {
    openId = p.id;
    stations.classList.add('has-open');
    stations.querySelectorAll('.station').forEach(function (s) { s.setAttribute('aria-expanded', String(s === card)); });
    legend.querySelectorAll('button').forEach(function (t) { t.setAttribute('aria-current', String(t.dataset.id === p.id)); });
    setCore(p); drawWires();
    brief.style.setProperty('--accent', p.accent);
    document.getElementById('briefBot').innerHTML = robot(p.bot, 'br' + p.id);
    document.getElementById('briefCode').textContent = p.code + ' · ' + p.role + ' · ' + p.catLabel;
    document.getElementById('briefTitle').textContent = p.title;
    document.getElementById('briefSummary').textContent = p.summary;
    var pipe = document.getElementById('briefPipe'); pipe.innerHTML = '';
    p.pipe.forEach(function (s, i) {
      var li = document.createElement('li'); li.style.setProperty('--i', i);
      li.innerHTML = icon(s[0]) + '<b></b><span></span>';
      li.querySelector('b').textContent = s[1]; li.querySelector('span').textContent = s[2];
      pipe.appendChild(li);
    });
    document.getElementById('briefChallenge').textContent = p.challenge;
    document.getElementById('briefBuilt').textContent = p.built;
    var imp = document.getElementById('briefImpact'); imp.innerHTML = '';
    p.impact.forEach(function (m) { var d = document.createElement('div'); d.innerHTML = '<b></b><span></span>'; d.querySelector('b').textContent = m[0]; d.querySelector('span').textContent = m[1]; imp.appendChild(d); });
    var stack = document.getElementById('briefStack'); stack.innerHTML = '';
    p.stack.forEach(function (s) { var li = document.createElement('li'); li.textContent = s; stack.appendChild(li); });
    brief.hidden = false;
    brief.style.animation = 'none'; void brief.offsetWidth; brief.style.animation = '';
    runSim(p, 0);
    brief.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { document.getElementById('briefTitle').focus({ preventScroll: true }); }, 400);
  }
  function closeBrief() {
    var card = openId && stations.querySelector('[data-id="' + openId + '"]');
    openId = null; clearTimeout(simTimer);
    brief.hidden = true;
    stations.classList.remove('has-open');
    stations.querySelectorAll('.station').forEach(function (s) { s.setAttribute('aria-expanded', 'false'); });
    legend.querySelectorAll('button').forEach(function (t) { t.setAttribute('aria-current', 'false'); });
    setCore(null); drawWires();
    if (card) { card.focus({ preventScroll: true }); card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); }
  }
  document.getElementById('briefClose').addEventListener('click', closeBrief);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openId) closeBrief(); });

  return function dispose() {
    timers.forEach(function (id) { window.clearTimeout(id); });
    winListeners.forEach(function (l) { window.removeEventListener(l[0], l[1], l[2]); });
  };
}
