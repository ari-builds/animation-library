# Animation Library

Tested, drop-in scroll animations and interaction patterns, rebuilt from measured teardowns of reference sites (winflowai, northlight, meridian, site-office, quadra; Stripe/Linear/Vercel checked for carousel and marketing conventions). Every pattern is original code written from technique + measured timing — no third-party code or assets.

**Live gallery:** https://ari-builds.github.io/animation-library/

## Standards (every pattern)

- Animate `transform` and `opacity` only (two documented exceptions: accordion `grid-template-rows` height, before/after direct-manipulation `clip-path`)
- No scroll-jacking — native scroll, observers only
- Respects `prefers-reduced-motion`
- Plays early (fires before the element lands) and never leaves content blank — initial hidden states exist only after JS adds a gate class; content is visible without JS
- Replays every time a section re-enters view, scrolling down **and** back up
- Works alongside sticky/parallax sections
- No emojis

## What is here

- `index.html` — gallery with category filters, timing facts and live iframe previews of all 27 patterns.
- `patterns/` — 27 numbered patterns (20 with JS, 7 CSS-only). Each folder has:
  - `demo.html` — working standalone demo (links back to the gallery)
  - `snippet.css` + `snippet.js` — drop-in code
  - `README.md` — when to use, measured timing/source table, accessibility and reduced-motion notes, `[ASSUMPTION]` flags where behaviour was not observed on a reference site
- `shared/base.css` — shared design tokens (`--ease`, `--ease-soft`, `--spring`) and demo chrome.
- `CHECKLIST.md` — what was tested, per-pattern results in Chromium 1440 and WebKit 390, interaction checks, screenshots.
- `FEATURES.md` — six researched site features (sticky call bar, booking widget, review carousel, calculator, FAQ + search, quiz routing) mapped to patterns with client fit.
- `tools/test.js` — Playwright harness: load, overflow, stuck hidden, replay down/up, reduced motion, screenshots at top / mid-down / bottom / mid-up for every pattern in both browser profiles.
- `tools/interact.js` — real click/key/pointer/scroll checks for interactive patterns.
- `tools/shots/` — committed screenshots (4 positions × 2 browser profiles per pattern, plus gallery shots).
- `tools/test-results.json`, `tools/interact-results.json` — raw results from the last full run.

## Usage

Open `index.html` for the gallery, or copy a pattern's `snippet.css`/`snippet.js` into a site and follow its README. Demos link `../shared/base.css` for tokens and demo styling; snippets reference the same `--ease`, `--ease-soft` and `--spring` variables, so define those in the host site (or replace with `cubic-bezier(.22,1,.36,1)`, `cubic-bezier(.16,1,.3,1)`, `cubic-bezier(.2,.8,.2,1)`).

## Running the tests

Requires Node and Playwright (`npm install`, `npx playwright install chromium webkit`).

```bash
NODE_PATH=/path/to/node_modules node tools/test.js            # all 27 patterns, both profiles
NODE_PATH=/path/to/node_modules node tools/test.js tilt-card  # one pattern
NODE_PATH=/path/to/node_modules node tools/interact.js        # 26 interaction checks
```

Last full run: `tools/test.js` → **ALL PASS (54 runs)**; `tools/interact.js` → **ALL PASS (26 checks)**. 216 pattern screenshots plus gallery shots are committed under `tools/shots/`.
