# 24 — Stat Bars

Rating-distribution and progress bars that grow from the left when their card enters view. Rebuilt from northlight's review breakdown `.bars` rules.

## When to use

- Review distributions beside a headline rating (5★→1★).
- Capability, skill or progress bars where the labels and values are already legible without animation.
- Any "out of 100" breakdown (poll results, scorecards) that fits in one card.

## When NOT to use

- Charts where bar length encodes precise comparison — the 1.4s grow delays reading; show the final state.
- More than one animated stats card in the same viewport.
- Invented data: only use real figures the client can verify.

## How it works

1. Each row is a 3-column grid: star label, track, count. The fill has a static `width: var(--w)` and starts at `transform: scaleX(1)` without JS.
2. With JS and motion allowed, `.a-on` is added to `<html>`; fills start at `transform: scaleX(0)` with `transition: transform 1.4s var(--ease)` and a per-row `transition-delay: var(--d)`.
3. An IntersectionObserver (threshold `.3`, rootMargin `0 0 -10% 0`) adds `.on` to the `[data-stats]` list when it enters and removes it on exit — so the bars regrow every time, down and up.
4. Scale origin is left centre (`0 50%`) so bars grow rightwards without changing layout width.
5. Reduced motion / no JS / no IO: bars are shown at full width with no transition.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| `transform: scaleX(0)` → none, `transition: transform 1.4s var(--ease)` | northlight | `.bars i b{transform-origin:0 50%;transform:scaleX(0);transition:transform 1.4s var(--ease);transition-delay:var(--d)}` |
| `.gbox.in .bars i b { transform: none }` | northlight | same review widget |
| static width `var(--w)` on the bar | northlight | `.bars i b{...width:var(--w)}` |
| IO threshold `.3` | northlight (value calculator) / quadra | shipped observer configs `threshold:.3` |
| bottom rootMargin `-10%` | winflowai | `rootMargin: '0px 0px -10% 0px'` |
| easing `cubic-bezier(.22,1,.36,1)` | northlight `--ease` | CSS custom property |
| 7px bar height, 90ms stagger step, entrance `.on` removal for replay | [ASSUMPTION] ours — reference bars animate once (`unobserve` style); height chosen for legibility | design decision |

## Standards checklist

- transform/opacity only: yes — only `scaleX` animates; static width set once
- no scroll-jacking: observer only
- prefers-reduced-motion: yes (full width, no transition; script bails)
- never blank: bars full without JS; hidden state gated on `.a-on`
- replays down and up: yes (`.on` added/removed)
- works in sticky/parallax sections: class toggle only
- accessible: text labels and counts are real text; stars are SVG with no reliance on colour
- no emojis: yes

## Files

- `demo.html` — sample rating breakdown card
- `snippet.css` — bars and transition
- `snippet.js` — observer
