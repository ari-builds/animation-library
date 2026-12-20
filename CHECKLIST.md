# Tested checklist

Every pattern in this library was run, scrolled, screenshotted and interacted with — not just opened.

- **Desktop:** Chromium 1440×900, device scale 2, headless Playwright.
- **Mobile:** WebKit (iPhone profile) 390×844, mobile + touch, device scale 2.
- **Harness:** `tools/test.js` (54 runs: 27 patterns × 2 browser profiles; every run also loads the demo in a reduced-motion context) and `tools/interact.js` (26 real click/key/pointer/scroll checks).
- **Result at last full run:** `tools/test.js` → **ALL PASS (54 runs)**; `tools/interact.js` → **ALL PASS (26 checks)**. Raw output is stored in `tools/test-results.json` and `tools/interact-results.json`.
- **Screenshots:** 4 per pattern per browser profile = **216 PNGs** in `tools/shots/` — `-0-top`, `-1-mid-down`, `-2-bottom`, `-3-up` (captured while scrolling down, then after scrolling back up) — plus 4 gallery screenshots (`gallery-chromium-1440-*`, `gallery-webkit-390-top`).

## What the harness asserts for every pattern

- [x] Page loads with no uncaught JS errors or console errors.
- [x] No horizontal overflow at 1440×900 or 390×844.
- [x] No gated content stuck invisible on screen at top, mid-down, bottom or mid-up scroll positions.
- [x] Content re-hides when scrolled away and re-shows on re-entry (down and up replay where the pattern uses an observer).
- [x] With `prefers-reduced-motion: reduce` emulated, no content is hidden or stuck mid-reveal (loader removes itself, observers are skipped, CSS transitions disabled).
- [x] Works with JavaScript disabled in the sense required by the brief: hidden states only exist after JS adds a gate class; without JS the original markup is visible (loader also lifts via CSS animation and releases pointer events).
- [x] Transform/opacity motion only, with two documented exceptions (accordion height via `grid-template-rows`, before/after direct-manipulation `clip-path`); no scroll-jacking, observers and passive listeners only.
- [x] Original code and original SVG scenes only; no third-party scripts, fonts, images or copied copy.

## Per-pattern results

| # | Pattern | JS | Chromium 1440 | WebKit 390 | Interaction checks verified |
|---|---------|----|---------------|------------|-----------------------------|
| 01 | [Scroll Reveal](patterns/scroll-reveal/README.md) | yes | PASS | PASS | CSS-only states / scroll reveal |
| 02 | [Split-Word Headline Reveal](patterns/split-word-reveal/README.md) | yes | PASS | PASS | CSS-only states / scroll reveal |
| 03 | [Stagger Grid](patterns/stagger-grid/README.md) | yes | PASS | PASS | CSS-only states / scroll reveal |
| 04 | [Clip-Path Image Reveal](patterns/clip-image-reveal/README.md) | yes | PASS | PASS | CSS-only states / scroll reveal |
| 05 | [Hero Entrance](patterns/hero-entrance/README.md) | no | PASS | PASS | CSS-only states / scroll reveal |
| 06 | [Scroll Progress Bar](patterns/scroll-progress/README.md) | yes | PASS | PASS | progress bar tracks scroll |
| 07 | [Count-Up Stat](patterns/count-up/README.md) | yes | PASS | PASS | stats count to their data-count values |
| 08 | [Sticky Stack Cards](patterns/sticky-stack-cards/README.md) | no | PASS | PASS | CSS-only states / scroll reveal |
| 09 | [Parallax Drift](patterns/parallax-drift/README.md) | yes | PASS | PASS | layer transform changes with scroll |
| 10 | [Hover Lift Cards](patterns/hover-lift-cards/README.md) | no | PASS | PASS | CSS-only states / scroll reveal |
| 11 | [Hover-Reveal Cards](patterns/reveal-cards/README.md) | yes | PASS | PASS | CSS-only states / scroll reveal |
| 12 | [Button Shine](patterns/button-shine/README.md) | no | PASS | PASS | CSS-only states / scroll reveal |
| 13 | [Marquee](patterns/marquee/README.md) | no | PASS | PASS | CSS-only states / scroll reveal |
| 14 | [Accordion](patterns/accordion/README.md) | yes | PASS | PASS | click opens and closes with aria state |
| 15 | [Pill Tabs](patterns/pill-tabs/README.md) | yes | PASS | PASS | click and arrow keys switch panels |
| 16 | [Before / After](patterns/before-after/README.md) | yes | PASS | PASS | pointer and keyboard update slider value |
| 17 | [Sticky CTA Bar (bottom dock)](patterns/sticky-cta-bar/README.md) | yes | PASS | PASS | dock appears past 70% and hides at quote form |
| 18 | [Nav Scroll State](patterns/nav-scroll-state/README.md) | yes | PASS | PASS | header solid on scroll and menu opens/closes |
| 19 | [Page Loader](patterns/page-loader/README.md) | yes | PASS | PASS | loader clears itself and replay works |
| 20 | [Cursor Follower](patterns/cursor-follower/README.md) | yes | PASS | PASS | disabled on touch devices; dot, ring and active state follow the pointer |
| 21 | [Slider Carousel](patterns/slider-carousel/README.md) | yes | PASS | PASS | next/prev scroll the snap track and update progress |
| 22 | [Press States](patterns/press-states/README.md) | no | PASS | PASS | click updates the status line |
| 23 | [Typewriter Reveal](patterns/typewriter-reveal/README.md) | yes | PASS | PASS | types characters to visible and shows caret |
| 24 | [Stat Bars](patterns/stat-bars/README.md) | yes | PASS | PASS | bars grow to full width after entering view |
| 25 | [Image Zoom Hover](patterns/image-zoom-hover/README.md) | no | PASS | PASS | hovering a card scales its image |
| 26 | [Timeline Line Draw](patterns/timeline-line-draw/README.md) | yes | PASS | PASS | timeline gets .on and line fill scales |
| 27 | [Tilt Card](patterns/tilt-card/README.md) | yes | PASS | PASS | pointer move tilts and leaving resets |

## Interaction checks covered by `tools/interact.js`

- Accordion click opens/closes, `aria-expanded` and panel height verified.
- Pill tabs click + `ArrowRight` switch panels and move focus.
- Before/after pointer click and `Home`/`End`/`ArrowRight` keys update `aria-valuenow`.
- Sticky CTA dock appears past 70% viewport and hides while the quote form is visible.
- Nav becomes solid past 80px; mobile menu opens, locks scroll, Escape closes and returns focus to the burger.
- Page loader removes itself after its exit and unlocks scroll; replay re-mounts and clears.
- Cursor follower creates dot + ring only on fine pointers, expands over an interactive target, and is not created on touch.
- Slider carousel next/prev scroll the snap track and scale the progress line; native swipe remains available.
- Press states update the demo status line on click.
- Image zoom hover reaches a scale above 1.04; tilt card sets `--rx`/`--ry` on pointer move and resets on leave.
- Count-up reaches `86`, `7`, `412`, `4.9`; typewriter characters reach full opacity with a caret; stat bars grow; timeline gets `.on`; scroll progress scales; parallax layer transform changes with scroll.

## Deliverable checklist

- [x] At least 25 patterns — 27 shipped, numbered 01–27.
- [x] Each pattern has `demo.html`, `snippet.css`, `snippet.js` (20 with JS, 7 CSS-only), and a `README.md` with when to use, measured timing/source table, accessibility and reduced-motion notes, and `[ASSUMPTION]` flags where behaviour was not observed on a reference site.
- [x] Gallery `index.html` lists all 27 with live non-interactive iframe previews (each preview scrolls to its pattern when served over HTTP), category filters, timing facts and links to demo + README.
- [x] `FEATURES.md` documents researched site features (booking, quiz, sticky call bar, review carousels, calculators, FAQ search) with how built + client fit.
- [x] Screenshots at top, mid-down, bottom and mid-up in both browser profiles.
- [x] Reduced motion and no-JS fallbacks verified.
- [x] Repo pushed to `github.com/ari-builds/animation-library`; GitHub Pages live at `https://ari-builds.github.io/animation-library/`.
