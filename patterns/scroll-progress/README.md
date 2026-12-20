# 06 — Scroll Progress Bar

A 3px bar fixed to the top edge fills left-to-right as the page scrolls. Present on 5/13 teardown-matrix sites (winflowai, meridian, northlight, quadra build it with the same scrollY/scrollHeight frame loop).

## When to use

- Long landing pages (2,500px+) where "how much is left" affects whether visitors keep scrolling.
- Pair with a section nav; the bar doubles as feedback for anchor jumps.

## When NOT to use

- Short pages (under ~1,500px) — the bar jumps to 100% too fast and reads as broken.
- Pages with scroll-jacked pinned sections (bar jumps while pinned; our library avoids that combination).

## How it works

1. A `span` inside a fixed 3px track uses `transform: scaleX(0→1)` with `transform-origin: 0 50%` — transform only, no width/layout animation.
2. A passive scroll listener schedules one rAF update per frame; scroll position math matches the references: `p = y / (scrollHeight - innerHeight)`.
3. Runs with or without reduced motion (it reflects scroll position rather than adding motion), but the transition is disabled under reduced motion.

## Measured timing / values (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| progress formula `p = y / (docHeight - innerHeight)` | northlight | `scrollY,H=innerHeight,Dh=document.documentElement.scrollH…` |
| quadra clamps over the first 85% of viewport for its hero variant | quadra | `p=clamp(y/(h*.85),0,1)` |
| rAF-throttled scroll loop | winflowai (with ScrollTrigger), quadra | shipped rAF patterns |
| bar height `3px` | [ASSUMPTION] ours — reference bars are 2–4px; 3px mid-range | design decision |
| easing | n/a — bar tracks scroll 1:1, no easing | — |

## Standards checklist

- transform only: yes (scaleX)
- no scroll-jacking: yes (passive listener + rAF)
- prefers-reduced-motion: respected (no transitions)
- never blank: yes (bar at 0 is the correct initial state)

## Files

- `demo.html` — long page with the bar; scroll to the bottom and back
- `snippet.css` / `snippet.js`
