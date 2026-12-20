# 09 — Parallax Drift

Background layers crawl slightly slower than the page as it scrolls. Present on 14/48 teardown sites, always as a hero/section background layer — never on text.

## When to use

- Full-bleed photographic section backgrounds (quote sections, CTA bands, hero washes).
- Adding depth to `sticky-stack-cards` or `clip-image-reveal` sections.

## When NOT to use

- On text or cards — moving content alongside its background kills reading rhythm and hurts the eyes tracking scroll.
- On iOS where the visitor is one thumb-flick from momentum scrolling: our clamp keeps drift subtle enough to survive it, but resist making the factor aggressive (>0.25).

## How it works

1. `[data-parallax="0.18"]` marks the background layer; the factor is the fraction of a viewport-half it may drift.
2. One passive scroll listener + rAF: per frame it computes the layer's section center vs the viewport center, clamps to ±1.2 (quadra clamps its scroll math the same way), and writes one `translate3d`.
3. Offscreen layers are skipped; ResizeObserver re-measures when layout changes.
4. The layer is oversized 16% (`top:-8%` etc.) so the ±43px max drift never exposes an edge.
5. Reduced motion: JS bails and CSS pins the layer full-size.

## Measured values (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| rAF scroll loop with clamped progress `p=clamp(y/(h*.85),0,1)` | quadra | shipped rAF code |
| RAF-throttled hero parallax (14/48 sites) | teardown100 survey | feature matrix |
| background-only drift, content static | site-office (`drift 18s` on decorative blobs, not content) | shipped animation |
| default factor `0.15`–`0.18`, clamp ±1.2, max drift ~43px | [ASSUMPTION] ours — references clamp but don't publish factors; values chosen to stay subtle on mobile | design decision, flagged |

## Standards checklist

- transform only: yes (translate3d on the bg layer)
- no scroll-jacking: yes (passive listener; native scroll untouched)
- prefers-reduced-motion: yes (JS bail + CSS pin)
- never blank: yes (decorative layer)
- works with sticky sections: yes (`isolation: isolate` keeps stacking contexts separate)

## Files

- `demo.html` — two parallax bands with inline SVG backgrounds
- `snippet.css` / `snippet.js`
