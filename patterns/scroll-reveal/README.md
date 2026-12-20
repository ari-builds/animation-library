# 01 — Scroll Reveal

Fade-and-rise reveal for headings, paragraphs and cards. The default reveal used across nearly all reference sites (IntersectionObserver scroll reveal was present on 41/48 sites in the teardown100 survey).

## When to use

- Any content block that should arrive as the visitor scrolls to it: section headings, text columns, cards, images.
- Combine with `--i` on sibling elements for a cascade (see `stagger-grid` for the grid-specific version).
- Works inside sticky/parallax sections because it only toggles a class — it never positions anything.

## When NOT to use

- On content above the fold at load (use `hero-entrance` instead — same vocabulary, plays on load).
- On elements inside a horizontal scroll container where IO with the default root misreports.

## How it works

1. JS adds `.a-on` to `<html>` — only then does the hidden initial state (opacity 0, `translateY(26px)`) exist. Without JS, content is fully visible: never blank.
2. An IntersectionObserver (threshold `.14`, rootMargin `0px 0px -6% 0px`) adds `.on` when the element enters, removes `.on` when it leaves. Removing is what makes it replay when a section re-enters view going **down and back up**.
3. Only `opacity` and `transform` animate — compositable properties, 60fps on iPhone Safari.
4. Reduced motion: the media query pins everything visible with no transition; JS also bails out entirely.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| `opacity .6s` | northlight, meridian | `.fadeel{transition:opacity .6s var(--ease)}` / reveal rules |
| `transform .9s–1.2s` | northlight, meridian | `transition:opacity .7s var(--ease),transform .9s var(--ease)` |
| easing `cubic-bezier(.22,1,.36,1)` | winflowai `--ease`, northlight `--ease`, meridian `--ease` | CSS custom property |
| stagger step `55ms` | northlight | `transition-delay:calc(var(--i)*55ms + .25s)` |
| stagger base `+250ms` | northlight | same rule |
| IO `threshold: .14` | northlight, meridian | shipped observer config |
| IO `rootMargin: 0px 0px -6% 0px` | northlight, meridian | shipped observer config |
| rise distance `26px` | derived: quadra/winflowai use 24–32px rises; 26px sits mid-range | assumption flagged: [ASSUMPTION] exact pixel pick is ours |

## Standards checklist

- transform/opacity only: yes
- replays down and up: yes (class removed on exit)
- no scroll-jacking: yes (observer only)
- prefers-reduced-motion: yes (CSS + JS bail)
- plays early / never blank: yes (rootMargin fires before landing; hidden state gated on `.a-on`)

## Files

- `demo.html` — working demo (load it, scroll down and back up)
- `snippet.css` — the pattern
- `snippet.js` — the engine
