# mmasif.com: Angular micro frontends with Native Federation

The source of [mmasif.com](https://mmasif.com), Muhammad Asif's portfolio, built as an **Angular 22 shell
with eight independently built micro frontends** in an **Nx** monorepo, using
[Native Federation](https://www.npmjs.com/package/@angular-architects/native-federation).
It deploys as static files to ordinary shared hosting.

```
mmasif.com  (shell: header, nav, hero, theme, footer)
 ├─ about        eager   loads with the home page
 ├─ knowledge    eager   live architecture diagrams (multi-agent, MCP, RAG, micro frontends)
 ├─ projects     eager   agent "fleet" with architecture briefs
 ├─ workflow     lazy    loads on demand: nav button or the "Load" card in its place
 ├─ experience   lazy
 ├─ skills       lazy
 ├─ contact      lazy
 └─ chat         lazy    the "Ask about Asif" RAG assistant, loaded when the chat is opened
```

## Architecture highlights

| Decision | Why |
|---|---|
| **Native Federation, dynamic host** | Remote locations are read at runtime from `federation.manifest.json`, so a remote can be redeployed or moved without rebuilding the shell. Native Federation works with Angular's esbuild builder. |
| **Eager and lazy remotes side by side** | First-screen sections load at startup; the rest cost nothing until a visitor asks for them. Which is which is one flag in `apps/shell/src/app/sections.service.ts`. |
| **One page, slots in a fixed order** | Lazy sections fill their own slot in the original order, whatever order they are loaded in, so the page always reads top to bottom. |
| **Failure isolation** | Every remote load has a loading state and a fallback with Retry. One remote being down never breaks the page. |
| **Shared design tokens** | `libs/ui/theme` holds CSS variables used by every app; switching `data-theme` on `<html>` restyles all loaded remotes at once. |
| **Shared library** `@mmasif/ui` | Diagram engine and animation helpers (`libs/ui/src`), imported by the shell and remotes. |
| **Strangler-fig migration** | The original hand-built site's JavaScript was moved into Angular components as-is (with cleanup on destroy), so design and animations stayed identical; typed rewrites follow piece by piece. The chat remote is the fully typed, signals-based example. |
| **No personal data in code** | Contact details load at runtime from `/contact.json`, which is not in the repo (see `apps/shell/public/contact.example.json`). |

## Run locally

Requires Node.js 20+.

```bash
npm install
cp apps/shell/public/contact.example.json apps/shell/public/contact.json   # then edit
npm start                  # shell on http://localhost:4200, remotes on ports 4201-4208
```

Each remote also runs on its own, for example `npx nx serve experience` (http://localhost:4201).

The chat needs the separate RAG service and its PHP gateway (not in this repo); without them it
shows "Offline", which is the designed fallback.

## Build

```bash
npm run build:all          # production builds of the shell and every remote into dist/apps/*
```

## Tech

Angular 22 · Nx · Native Federation · TypeScript · RxJS · Signals · SCSS · esbuild · Vitest
