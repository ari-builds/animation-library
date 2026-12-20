# 20 — Cursor Follower

Desktop-only pointer companion: a small accent dot tracks the cursor and a larger ring trails behind it, expanding over links, buttons and inputs. No custom cursor image replaces the native pointer; the follower is additive and non-blocking.

## When to use

- Studio, portfolio, agency and premium marketing pages with generous whitespace and desktop traffic, where a subtle pointer detail adds polish.
- Anywhere you already have spring/hover motion and want one more layer of craft on interactive targets.

## When NOT to use

- Local service, clinic, trades or e-commerce sites where clarity and speed matter more than a pointer effect.
- Touch-first audiences: it is automatically disabled on coarse pointers, so it would add nothing.
- Pages with dense forms, tables or data grids — trailing rings distract from precise pointer work.

## How it works

1. The script bails unless `(hover: hover) and (pointer: fine)` matches and reduced motion is not requested.
2. It creates two fixed elements with `pointer-events: none`: an 8px dot and a 36px ring, both hidden until the first mouse move.
3. On `pointermove` the target is recorded. A single rAF loop moves the dot 55% toward the pointer and the ring 16% per frame (`translate3d`), then stops when the gap closes under 0.2px. The loop restarts on the next move.
4. `closest()` against `a, button, [role="button"], input, select, textarea, [data-cursor]` toggles `.a-cursor-active` on `<html>`, which grows the ring to 60px and tints it.
5. Pointer down/up adds/removes `.a-cursor-down` (ring compresses to 30px).
6. Leaving the window or blurring hides both elements and clears the active state.
7. Reduced motion hides both elements in CSS and the script skips injection.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| spring easing `cubic-bezier(.2,.8,.2,1)` | winflowai `--spring`; siteoffice/quadra transitions | CSS custom property |
| ring scale transition `.3s` on the spring curve | winflowai | `transition: transform .3s var(--spring)` on interactive hover/press rules |
| hover size change `transform .45s var(--spring)` | winflowai | `transition: transform .45s var(--spring), opacity .3s var(--ease)` |
| cursor-follower pattern itself | [ASSUMPTION] ours — not observed in the 8 fetched reference sources; included for the brief's cursor-effects category, desktop-only and disabled under reduced motion | design decision |
| dot/ring sizes, lerp 0.55 / 0.16 | [ASSUMPTION] ours | tuned so the ring reads as trailing, not laggy |

## Standards checklist

- transform/opacity only: yes — both elements move with `translate3d`; ring size changes animate width/height on a tiny fixed 36px circle (paint only, no page layout); opacity for visibility
- no scroll-jacking: no scroll listeners at all
- prefers-reduced-motion: yes — CSS hides and script bails
- touch safe: yes — script bails on coarse pointers; no elements created
- never blank / never blocks clicks: `pointer-events: none`, native cursor kept
- works with sticky/parallax: fixed z-index 300, above content
- no emojis: yes

## Files

- `demo.html` — interactive targets to hover
- `snippet.css` — dot/ring styling and state modifiers
- `snippet.js` — pointer tracking engine
