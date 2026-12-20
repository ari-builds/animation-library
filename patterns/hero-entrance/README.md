# 05 — Hero Entrance

Above-the-fold load sequence: badge, headline, subline, CTAs rise in a short ladder; a scroll cue fades in last and loops gently. Pure CSS — no JavaScript dependency.

## When to use

- Every hero. This is the load-time companion to `scroll-reveal` (which handles below-the-fold).
- Landing pages where the first impression must land in under a second and a half.

## When NOT to use

- Below-the-fold content (use `scroll-reveal`).
- Combined with `split-word-reveal` on the same headline unless you keep the word stagger — pick one system per headline, not both.

## How it works

1. One keyframe (`he-rise`) does the work: `translateY(22px)` to none with fade. Elements share it; only `animation-delay` differs (0 / .12s / .24s / .36s).
2. The cue gets a second looping animation (`he-cue`, 2.2s, ±7px) starting after the ladder finishes.
3. No JS at all: `animation-fill-mode: both` means the hidden start state lives in the stylesheet and the animation begins at first paint. A failed script cannot blank the hero.
4. Durations are deliberately shorter than the references: quadra's hero ladder runs 2.4s and winflowai's 1.7s; ours compresses to settle by ~1.16s so the CTA is interactive-feel fast on iPhone Safari.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| ladder step `.35s` / `.5s` (fade delays) | quadra | `animation:fade 1.2s .35s var(--ease) both` / `1.2s .5s` |
| hero ladder total `2.4s` | quadra | `animation:heroIn 2.4s var(--ease) both` |
| text settle `1.5s` at `.05s`, tagline `1.7s` at `.35s` | winflowai | `animation:settle 1.5s var(--ease-soft) .05s both` / `settle-t 1.7s var(--ease-soft) .35s both` |
| scroll cue loop `2.2s` | quadra/meridian | `animation:cue 2.2s var(--ease) infinite` |
| easing `cubic-bezier(.22,1,.36,1)` | winflowai/northlight/meridian/quadra `--ease` | CSS custom property |
| our compressed ladder `.8s + steps of .12s` | [ASSUMPTION] ours — references run 1.7–2.4s; we halve to keep the CTA interactive-feeling and avoid any blank window on slow mobiles | design decision, flagged |

## Standards checklist

- transform/opacity only: yes
- replays down and up: n/a — load sequence by definition plays once per page load; below-fold replays are `scroll-reveal`'s job
- no scroll-jacking: yes
- prefers-reduced-motion: yes (all animations disabled)
- never blank: yes — pure CSS, runs at first paint, no JS gate to fail

## Files

- `demo.html` — full hero on a dark field; reload to replay
- `snippet.css`
