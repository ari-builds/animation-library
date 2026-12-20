# 25 — Image Zoom Hover

Project cards whose image eases from `scale(1.04)` to `scale(1.12)` over 1.4s on hover or keyboard focus, while the "View project" hint rises 8px and fades in. Rebuilt from meridian's project image rules.

## When to use

- Portfolio, project and case-study grids where the photograph is the main proof.
- Service cards with a strong hero image and a short caption.
- Any grid where a hover state should feel calm rather than clicky.

## When NOT to use

- If the image is not sharp at 112% — the zoom will expose softness; use a higher-resolution or larger source.
- On text-heavy cards where the image is decorative and small.
- When the card has no destination link; a zoom with no action feels broken.

## How it works

1. `.a-zoom-card` is an `<a>` with `aspect-ratio: 10 / 7`, rounded corners, hidden overflow and a bottom gradient pseudo-element for text contrast.
2. The image fills the card, starts at `scale(1.04)`, and transitions `transform 1.4s var(--ease), filter .8s var(--ease)`.
3. Inside `@media (hover: hover) and (pointer: fine)`, `:hover` and `:focus-visible` set `scale(1.12)`, a slight saturation/brightness filter, and reveal `.a-zoom-more` (`opacity` + `translateY(8px)` → none over 0.4–0.45s). The arrow nudges 4px on the spring curve.
4. Touch/coarse pointers skip the hidden state: `.a-zoom-more` is always visible and no zoom is triggered.
5. Reduced motion removes the zoom and transitions; the caption hint remains readable.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| base image `transform: scale(1.04)` | meridian | `.ph .pimg img{...transform:scale(1.04);transition:transform 1.4s var(--ease),filter .8s}` |
| open state `transform: scale(1.12)` | meridian | `.proj.open .ph .pimg img{transform:scale(1.12)}` |
| `transform 1.4s var(--ease)` + `filter .8s` | meridian | same rule |
| large image settle `scale(1.15)` → 1 over `2.4s var(--ease)` | meridian | `.final img` / `.final.in img` |
| hover image scale transition `.5s`–`1.4s var(--ease)` | quadra / siteoffice | `.tile`, `.svc` hover rules |
| caption rise 8px / `.4s`–`.45s` | [ASSUMPTION] ours — reference projects use a drawer/overlay; we use a lighter caption hint | design decision |
| arrow nudge 4px on spring curve | winflowai `--spring` + hover translate rules | CSS custom property |

## Standards checklist

- transform/opacity only: yes — image scales; caption hint fades and translates; filter is a paint-only secondary effect (removed under reduced motion)
- no scroll-jacking: no scroll code
- prefers-reduced-motion: yes (no zoom or transitions)
- never blank: image and title always visible; hint visible on touch and without JS
- keyboard: card is a real link with `:focus-visible` ring and the same reveal
- touch: caption hint always shown; no hover-only information hidden
- works in sticky/parallax sections: yes, local card overflow only
- no emojis: yes
- assets: original SVGs (`exterior.svg`, `kitchen.svg`) created for this library

## Files

- `demo.html` — two project cards
- `snippet.css` — card, image and caption rules (no JS needed)
- `exterior.svg`, `kitchen.svg` — original demo illustrations (800×560)
