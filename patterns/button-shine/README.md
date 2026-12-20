# 11 — Button Shine

A light sweep crosses the primary button once on load (delayed 1.6s) and again on hover. The sweep is a skewed translucent band left-to-right — compositing only, no canvas. The load-delayed pass respects the measured hero-CTA delays from the reference sites; the hover pass is faster for quick feedback.

## When to use

- Primary CTA on any landing page.
- Buttons that need a subtle "this is active" polish without a heavy animation budget.

## When NOT to use

- Buttons with links that open in a new tab — the sweep won't finish before the new page load.
- On buttons used in forms with lots of interactive fields under reduced motion; disable under the media query.

## How it works

1. A `::after` pseudo-element carries a skewed `linear-gradient` that animates from `left: -80%` to `left: 135%` over 1.1s.
2. The load pass starts 1.6s after DOMContentLoaded (meridian delays its first shine 2.5s; we compress to 1.6s so the CTA gets it while the visitor's eye is still on the fold).
3. The hover pass starts 0s after cursor enters, runs 0.7s — faster than the first pass, so cursor entry gives quick polish.
4. Under `prefers-reduced-motion` the sweep is removed entirely.
5. Touch devices: `:hover` is stripped by `hover: none`, only the initial load pass runs.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| load delay `2.5s` (compressed to `1.6s`) | meridian | `animation:shine 4.5s 2.5s infinite` on its CTA |
| load sweep `4.5s` total | meridian | `animation:shine 4.5s 2.5s infinite` |
| hover sweep `3.6s` period | northlight | `animation:sh 3.6s 2s infinite` |
| sweep speed `1.1s` travel | [ASSUMPTION] ours — references run continuous loops; our one-pass 1.1s travel reads as one sweep without the long idle tails of the infinite loops | design decision |
| easing `cubic-bezier(.22,1,.36,1)` | northlight/meridian `--ease` | CSS custom property |
| sweep skew `105deg` / `-18deg` | [ASSUMPTION] ours — references don't publish skew angles; chosen so the band crosses the button at a readable, not verticle, angle | design decision |

## Standards checklist

- transform/opacity (+ gradient paint, compositing only) : yes
- replays: n/a — load-pass once per session; hover-pass once per hover
- prefers-reduced-motion: yes (sweep removed)
- never blank: yes (button is always fully visible; sweep only adds light)

## Files

- `demo.html` — one CTA button
- `snippet.css`
