# 12 — Hover-Reveal Cards

A card's supporting paragraph and link fade and rise into view on hover or keyboard focus. Technique measured from meridian's card hover rules and northlight's expandable-card system.

## When to use

- Service or project cards where a short description and CTA should stay secondary until the visitor shows interest.
- Any card grid where you want a quieter default state without hiding the heading.

## When NOT to use

- Cards whose paragraph is essential to understand the card (pricing, legal, key specs).
- Touch-only layouts if you would hide the copy — this snippet avoids that by only applying the hidden state on `(hover: hover) and (pointer: fine)`.

## How it works

1. JS adds `.a-on` to `<html>` only when motion is allowed. Without JS or with reduced motion, all copy is visible.
2. Inside a `hover: hover` media query, the paragraph starts `opacity: 0; translateY(8px)` and the link `opacity: 0; translateY(4px)`.
3. `:hover`, `:focus-within` and `:focus` restore `opacity: 1; transform: none`.
4. On touch devices the media query never matches, so the copy is always visible.
5. Only `opacity` and `transform` animate; reduced motion pins the final state with no transition.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| copy fade/rise `.3s` | meridian | `transition:opacity .35s var(--ease),transform .35s var(--ease)` on card rules |
| link rise `.35s` | meridian | same card rules, slightly longer transform |
| easing `cubic-bezier(.22,1,.36,1)` | winflowai/northlight/meridian `--ease` | CSS custom property |
| rise distance `8px` / `4px` | [ASSUMPTION] ours | chosen to read as a small lift without reflow |

## Standards checklist

- transform/opacity only: yes
- replays down and up: n/a (hover/focus interaction, not scroll-triggered)
- no scroll-jacking: yes
- prefers-reduced-motion: yes (CSS pins visible)
- never blank: yes (hidden state only on hover-capable pointers, gated by `.a-on`)
- touch safe: yes (copy always visible)
- keyboard accessible: yes (`:focus-within` / `:focus`)

## Files

- `demo.html` — three service cards
- `snippet.css` — the pattern
- `snippet.js` — the gate
