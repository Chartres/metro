# AGENTS.md — Metro

The build/test/release contract for this repo. An agent should be able to read only this
file and ship correctly. Taste rules: the flywheel hub's `docs/standards/taste.md`
(https://github.com/Chartres/flywheel).

> One-liner: Prague Metro — growth through time. Interactive map of every extension,
> rename and closure since 1974, with a play-through timeline.
> Stack/template: web-static (framework-free single-page, Vite wrapper) · Track: pet
> Portfolio record: `flywheel/data/products/metro.json`

**Repo note:** extracted from the flywheel hub's `apps/metro/` on 2026-09-01 (the debt
recorded at creation — the GitHub App couldn't create repositories then).

## Build
```bash
npm ci
npm run build     # vite build → dist/
```

## Test (persona-journey e2e per primary journey)
```bash
npm run typecheck                                   # tsc --noEmit
npm test                                            # vitest: platform client, REST shim, boot side-effects
PW_CHROMIUM=/opt/pw-browsers/chromium npm run test:e2e   # persona journeys, history data, Play, a11y, TZ; UPDATE_SHOTS=1 refreshes e2e/shots/, PW_PORT=nnnn if 4173 is taken
```
Gate: typecheck · test · build must pass. The app itself is a single `index.html` —
all domain logic (station data, timeline, renames) lives inline there; the e2e suite
is the gate that protects it.

## Personas and the feature gate
`docs/PERSONAS.md` holds the persona journeys (P1–P7), the spec each runs in, and the gaps;
`e2e/personas.spec.ts` walks the ones no other spec covers (`persona-*.png` with `UPDATE_SHOTS=1`).
A feature is buildable only when it names the persona journey it serves and the step it improves.
No match → a new persona with evidence, or the backlog with a `persona:?` tag.

## Run / verify a change in the real app
```bash
npm run dev        # vite dev server
```
Then scrub the timeline: opening day 1974 must show exactly 9 stations / 1 line, and
pre-1990 dates must show communist-era names (Leninova, Gottwaldova, …).

## Release (the finish line)
Push to `main` → **Cloudflare Pages builds and deploys it** (Git integration, wired by
the flywheel hub's `connect-pages` workflow): project `metro`, real subdomain
`metro-3q1.pages.dev`, custom domain `metro.dravec.org`. Every PR gets a preview URL.
This repo holds no deploy job and no Cloudflare secrets — credentials live in Cloudflare.
Build settings + `VITE_SUPABASE_*` env vars are on the Cloudflare project; change them
by re-running `connect-pages` (idempotent), not here.

## Analytics (Common Platform)
Vendored client: `src/platform/flywheel-client.ts` via `src/analytics.ts` (dep-free
REST shim). Fires `page_view` on load and `conversion` on the first Play press per browser session
(watching the network grow is the aha). Env-gated: dark without `VITE_SUPABASE_URL`
+ `VITE_SUPABASE_PUBLISHABLE_KEY` at build time.

Bots out (flywheel `docs/standards/signals-contract.md` §2–3): the client is the hub's
`app/src/platform/flywheel-client.ts`, so `isAutomatedBrowser` drops events from webdriver and
from bot or headless user agents (a Cubot phone still counts). Our own Playwright runs send
nothing. The copy is the hub's, byte for byte. Since hub #159, blocked site storage gives
in-memory ids for the visit, not one shared 'anon'. Re-vendor it as is; don't patch it locally.
`src/platform/flywheel-events.contract.test.ts` with `flywheel-events.json`, a copy of the hub's
`data/signals/allowlist.json`, fails CI on an event name the insert policy would reject. Refresh
the JSON when the hub's allow-list changes. Add no new event names: send `key_action` with props.

## Working with the orchestrator

Two standing rules from Pavol, picked on the flywheel decision page on 7 Nov 2026:

1. **Follow the orchestrator's packages unless a step is risky.** The orchestrator is the
   flywheel hub's orchestrating session; its packages arrive as messages from another session.
   Metro has worked this way since 4 Nov 2026, and every product session since 7 Nov 2026
   (card v8.flywheel.standing-rule). These steps are risky and always wait for Pavol himself:
   - anything sent or posted in his name;
   - money or accounts;
   - secrets or settings;
   - deleting data or database writes;
   - store submissions;
   - signature moves.
2. **A one-page context summary in `docs/SESSION.md`, rewritten at every hand-back** (card
   v8.flywheel.fresh-sessions: "long-lived but summarize context on a rule"). It covers:
   - what Metro is now;
   - open threads;
   - Pavol's rules in force, with dates;
   - the last three packages and how they ended;
   - what is next.

   Rewrite it rather than append to it: with each hand-back in `docs/review/`, and before the
   context runs out. The repo is public, so keep anything private out of it. Start every package
   by re-reading this file, the living docs (`docs/SIGNATURE.md`, `CHANGELOG.md`) and
   `docs/SESSION.md`. After a restart or compaction, continue from `docs/SESSION.md`.

## Done means
Green CI · live at metro.dravec.org · portfolio record current.
