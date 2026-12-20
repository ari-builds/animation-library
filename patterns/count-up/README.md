# 07 — Count-Up Stat

Numbers tick from 0 to their target with an ease-out curve when the stat block enters view. Used for trust stats on 5/13 teardown-matrix sites (northlight "86k added value", meridian "380+ projects", "4.9 rating").

## When to use

- Trust bars under a hero: years trading, projects delivered, average rating.
- Any figure that supports a claim — tick only real, verifiable numbers; invented counters erode the trust the pattern is there to build.

## When NOT to use

- More than four ticking stats in one viewport (reads as a cash register).
- Figures that change server-side on each load — the tick draws attention to the change.

## How it works

1. `[data-count]` holds the target; `data-dec` sets decimals. JS runs a rAF loop for 1700ms with an ease-out cubic — fast start, soft landing, digits settle rather than stop dead.
2. Trigger threshold is `.4` (meridian ships `.4` for its stat blocks): counting starts when the block is properly in view, not clipped at the fold.
3. Default counts **once** so figures stay settled when revisited; add `data-replay` for loops/demos that should re-run both directions.
4. Reduced motion / no IO: final values written instantly, no motion.
5. `font-variant-numeric: tabular-nums` keeps digit widths constant while ticking — no jitter.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| duration `1700ms` | northlight | shipped counter: `el.dataset.count,1700` in its rAF runner |
| ease-out curve | northlight (rAF loop shape) | same counter |
| IO `threshold: .4` | meridian | shipped observer config |
| decimals via `data-dec="1"` (4.9 rating) | meridian | `data-count="4.9" data-dec="1"` in markup |
| replay-both-directions default off | [ASSUMPTION] ours — references count once; we add the opt-in flag | design decision |

## Standards checklist

- transform/opacity only: yes — text updates, no animation properties involved
- replays down and up: opt-in via `data-replay` (default once; flagged in README)
- no scroll-jacking: yes
- prefers-reduced-motion: yes (instant final values)
- never blank: yes (initial text is 0; fallback writes targets without JS)

## Files

- `demo.html` — four-stat trust bar with decimals
- `snippet.css` / `snippet.js`
