# 22 — Press States

Tactile hover, press and release states for buttons, icon controls and cards. Press compresses to 0.96 in 0.1s; release springs back over 0.3s; hover lifts a control or nudges an arrow 4px.

## When to use

- Every interactive control on a client site: primary/secondary buttons, phone icons, card links, add-to-cart or submit controls.
- Anywhere the site currently has `:active { opacity: .8 }` or no press feedback at all.

## When NOT to use

- Never remove the focus-visible ring to "clean up" the look; keyboard users need it.
- Avoid applying the card press to non-interactive divs — use a real `<button>` or `<a>` so the state is reachable and announced.

## How it works

1. `.a-press` sets a 48px minimum target, pill radius and `transition: transform .3s var(--spring), box-shadow .3s var(--spring), background-color .18s ease`.
2. Hover lifts 1px and adds a soft shadow; an `.a-arrow` child shifts 4px right with `transform`.
3. `:active` scales to `--press-scale` (default `.96`) with a `.1s` transition so the press feels immediate; background darkens.
4. Variants: `.ghost` (outlined light), `.icon` (48px round), `[disabled]` (dimmed, no pointer events).
5. `.a-press-card` lifts 4px on hover over `.45s var(--spring)` and presses to `translateY(-1px) scale(.985)` in `.1s`.
6. Reduced motion strips transforms and transitions; focus-visible rings remain.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| press scale `.96` (`:active { transform: scale(.96) }`) | winflowai | shipped button `:active` rules; also `@keyframes press { 40% { transform: scale(.96) } }` |
| other measured press scales `.97` / `.95` / `.975` | winflowai, northlight, meridian | `:active { transform: scale(.97) }` etc. in shipped CSS |
| spring easing `cubic-bezier(.2,.8,.2,1)` | winflowai `--spring` | CSS custom property |
| `transform .3s var(--spring)` | winflowai | button rules `transition: transform .3s var(--spring)` |
| `transform .45s var(--spring)` | winflowai | `transition: transform .45s var(--spring), opacity .3s var(--ease)` |
| fast press-out `.1s` (`:active{transition:transform .1s}`) | winflowai | shipped `:active` rule |
| colour `background-color .18s` | winflowai `--t-color: .18s` | CSS custom property |
| hover lift 1px / card lift 4px / arrow 4px | [ASSUMPTION] ours — distance derived from reference hover translates (translateY -2px to -4px) | design decision |

## Standards checklist

- transform/opacity only: motion is transform (scale/translate) + box-shadow/colour paint; no layout properties
- no scroll-jacking: no scroll code
- prefers-reduced-motion: yes (transforms and transitions removed)
- never blank: static content
- keyboard: real buttons/links, visible focus ring
- touch: 48px minimum target; `-webkit-tap-highlight-color: transparent`
- no emojis: yes

## Files

- `demo.html` — button row, disabled state and three pressable cards
- `snippet.css` — the pattern (no JS required)
