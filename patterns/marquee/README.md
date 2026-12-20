# 13 — Marquee

Seamless horizontal strip for client logos, service keywords or a scrolling ticker. Pure CSS; no JS, no cloned assets, no scroll-jacking.

## When to use

- A quiet "trusted by" or capability strip that should keep moving without demanding attention.
- Long keyword lists that would otherwise wrap awkwardly on mobile.

## When NOT to use

- Text the visitor must read at their own pace (use a static grid).
- More than one or two marquees on a page; constant motion competes with the real content.

## How it works

1. The track contains the list twice; the second copy is `aria-hidden="true"`.
2. A keyframe translates the track by exactly `-50%`, so the seam is invisible and the loop is seamless.
3. Duration is a CSS custom property (`--mq-duration`), default 34s.
4. Hover or keyboard focus pauses the track.
5. Reduced motion stops the animation and makes the strip horizontally scrollable instead of frozen with content cut off.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| `42s linear infinite` | winflowai | `animation: marquee 42s linear infinite` |
| `34s linear infinite` | northlight | `animation: mq 34s linear infinite` |
| `46s linear infinite` (secondary) | northlight | `animation: up 46s linear infinite` |
| linear easing | both | keyframe declarations |
| pause on hover | [ASSUMPTION] ours | accessibility improvement, not observed on sources |

## Standards checklist

- transform/opacity only: yes (`translate3d`)
- no scroll-jacking: yes (no scroll listener)
- prefers-reduced-motion: yes (stops, becomes scrollable)
- never blank: yes (content is in the DOM and visible without JS)
- duplicates hidden from AT: yes (`aria-hidden` on the clone)
- no emojis: yes

## Files

- `demo.html` — two bands at the two measured speeds
- `snippet.css` — the pattern (no JS needed)
