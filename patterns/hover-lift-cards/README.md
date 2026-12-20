# 10 — Hover Lift Cards

Cards rise 6px with a soft shadow on hover, press down on click. The workhorse card state across the reference sites.

## When to use

- Any card that links somewhere: services, projects, posts, pricing tiers.
- Combined with `stagger-grid` for entrance — that pattern animates the grid container's children on reveal, this handles the steady-state hover.

## When NOT to use

- Non-interactive cards (a lift that goes nowhere reads as a broken link).
- Huge feature panels where a 6px float reads as a glitch — use `hover-tilt` or an arrow slide instead.

## How it works

1. Hover: `translateY(-6px)` + shadow grows, both over .45s with the measured ease — transform and shadow animate together so the card reads as one object rising.
2. Active (press): settles to -2px with `.985` scale over .15s — the fast press duration from the references.
3. `:focus-within` mirrors the hover so keyboard users get the same affordance.
4. Touch: `@media (hover: none)` disables the hover lift (no sticky-hover trap on iPhone) but keeps the press.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| lift `transform .45s var(--ease)` | meridian | `transition:transform .45s var(--ease),background .35s,color .35s,box-shadow .45s` |
| press `transform .15s` | northlight | `transition:border-color .3s,background .3s,box-shadow .3s,transform .15s` |
| spring release `cubic-bezier(.2,.8,.2,1)` | winflowai `--spring` | CSS custom property |
| color transitions `.2–.35s` | winflowai (`--t-color: .18s`, `background-color .35s`) | shipped rules |
| lift distance 6px | [ASSUMPTION] ours — references use 4–8px translateY lifts; 6px mid-range | design decision |

## Standards checklist

- transform/opacity (+box-shadow, paint-only) : yes
- replays: n/a — state-driven hover, not scroll-triggered
- no scroll-jacking: yes
- prefers-reduced-motion: yes (transforms disabled, shadow snap kept minimal)
- touch-safe: yes (hover: none media query)

## Files

- `demo.html` — six lift cards
- `snippet.css`
