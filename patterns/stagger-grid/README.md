# 03 — Stagger Grid

Cards in a grid reveal one after another in a controlled cascade. Present on 32 of 48 teardown sites (`--i` cascade pattern: services, work, team, process grids).

## When to use

- Services / process / work / FAQ card grids, team rosters, feature rows.
- Any grid where the eye should read items left-to-right, top-to-bottom as they land.
- Use instead of manual `--i` attributes when the grid is rendered from a CMS and item count varies.

## When NOT to use

- Grids longer than ~12 visible items — cap the cascade (`data-max="7"`) or later rows all share the max delay, which is what you want (no two-second waits on deep grids).
- Tables or data lists where simultaneous arrival reads better.

## How it works

1. JS reads `data-step` / `data-base` / `data-max` off the container and writes `--sgd` on each child.
2. CSS transitions children from `translateY(24px) + opacity 0` to visible when the container gets `.on`.
3. Delay is capped: child N uses `min(N, max) * step + base`, so row four of a big grid arrives with row three's tail, not seconds later.
4. Container gets `.on` from the shared observer (threshold .14, rootMargin -6%); class removed on exit — replays down and up.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| step `55ms` per item | northlight | `transition-delay:${base+i*55}ms` (JS) and `calc(var(--i)*55ms + .25s)` (CSS) |
| base delay `+250ms` | northlight | same CSS rule |
| child rise `.6s opacity / .8s transform` | meridian (`opacity .6s, transform .9s`), northlight (`.7s/.9s`) — we use the middle of the measured range | shipped reveal rules |
| easing `cubic-bezier(.22,1,.36,1)` | winflowai/northlight/meridian `--ease` | CSS custom property |
| IO `threshold .14`, rootMargin `-6%` | northlight, meridian | shipped observer config |
| cascade cap 7 steps | [ASSUMPTION] ours — no reference caps; chosen so 3-row grids finish under 0.7s | design decision |

## Standards checklist

- transform/opacity only: yes
- replays down and up: yes
- no scroll-jacking: yes
- prefers-reduced-motion: yes (CSS + JS bail)
- never blank: yes (hidden state gated on `.a-on`)

## Files

- `demo.html` — two grids (6 cards and a 9-card long grid with capped cascade)
- `snippet.css` / `snippet.js`
