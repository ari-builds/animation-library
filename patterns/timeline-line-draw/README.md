# 26 — Timeline Line Draw

A vertical process timeline whose connector draws downward over 1.2s while numbered nodes pop in on the spring curve and each copy block rises 20px. Rebuilt from the line-draw timing of the reference sites, using `scaleY` instead of SVG `stroke-dashoffset` so the motion stays on transform/opacity.

## When to use

- 3–5 step process sections: survey → quote → build → handover, onboarding steps, treatment stages.
- Any ordered list where the sequence matters and the page can afford one tall section.

## When NOT to use

- More than five or six items — the line becomes very tall and the stagger trails too far behind.
- Side-by-side horizontal steps on desktop unless you rewrite the connector for horizontal scaleX.
- When the order does not matter (services, features); use a grid.

## How it works

1. `.a-tl` is a positioned ordered list with a faint 2px background track (`::before`) and a matching accent line drawn by `::after`, both at `left: 19px`.
2. The fill line starts at `transform: scaleY(1)` without JS. With JS and motion allowed, `.a-on` is added to `<html>`; `::after` starts at `scaleY(0)` with `transform-origin: 50% 0` and transitions over `1.2s var(--ease)` when the list gets `.on`.
3. Nodes scale from 0.4 to 1 over 0.5s on the spring curve; bodies fade and rise 20px over 0.8s on the library easing. Both use per-item `--d` delays (80 / 330 / 580 / 830ms) matched to the line's travel.
4. IntersectionObserver (threshold `.2`, rootMargin `0 0 -8% 0`) adds `.on` on entry and removes it on exit, so the line redraws every time in both directions.
5. Reduced motion / no JS: line is full, nodes and copy are visible, no transitions.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| line draw `1.2s var(--ease)` | siteoffice | `transition: stroke-dashoffset 1.2s var(--ease)` |
| line draw `.9s var(--ease) .3s`, `.8s` variants | meridian | `transition: stroke-dashoffset .9s var(--ease) .3s` / `height .8s var(--ease)` |
| timeline draw `1.8s var(--ease)` | quadra | `animation: ddraw 1.8s var(--ease) forwards` |
| step draw `.6s .4s` | winflowai | `.done .ok path{...transition:stroke-dashoffset .6s .4s}` |
| spring easing `cubic-bezier(.2,.8,.2,1)` | winflowai `--spring` | CSS custom property |
| `scaleY` line instead of `stroke-dashoffset` | [ASSUMPTION] ours — substitute to honour transform/opacity only | design decision |
| node scale `.4 → 1`, copy rise 20px, delays 80–830ms | [ASSUMPTION] ours — paced to the 1.2s line travel | design decision |

## Standards checklist

- transform/opacity only: yes — line uses `scaleY`; nodes use `scale`; copy uses `translateY` + opacity
- no scroll-jacking: observer only
- prefers-reduced-motion: yes — everything visible instantly, no transitions; script bails
- never blank: visible without JS; hidden states gated on `.a-on`
- replays down and up: yes — `.on` removed on exit
- works in sticky/parallax: class toggle only
- accessible: real `<ol>` with text content; alternating backgrounds meet contrast
- no emojis: yes

## Files

- `demo.html` — four-step process timeline
- `snippet.css` — connector, nodes and reveal transitions
- `snippet.js` — observer
