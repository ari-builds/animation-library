# 27 — Tilt Card

Cards that pivot toward the pointer in 3D: up to 14° on each axis plus a 24px inner depth and a glare that tracks the pointer. Rebuilt from quadra's choice-tile pointer formula.

## When to use

- Feature or process cards on a studio, agency or premium service page where desktop visitors get a tactile moment.
- A row of 3–4 cards with short headings and one link each.

## When NOT to use

- Touch-first audiences: cards stay flat automatically, so the effect does nothing there.
- Cards with long paragraphs, form fields or tables — tilted text is harder to read.
- Dense pages with many cards; one tilted group per screen is enough.

## How it works

1. `.a-tilt-scene` sets `perspective: 900px`. Each `.a-tilt-card` sets `transform: rotateX(var(--rx)) rotateY(var(--ry))` and `transform-style: preserve-3d`.
2. On `pointermove` (mouse only), JS computes `x` and `y` as pointer position relative to the card minus 0.5, clamps to ±0.5, and writes `--ry = x * 14deg`, `--rx = -y * 14deg`, matching quadra's shipped formula `rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(10px)`.
3. `.is-tilting` shortens the transform transition to `.08s linear` for responsive tracking; removing it lets the card settle back over `.45s var(--spring)`.
4. `.a-tilt-glare` is a radial-gradient overlay offset with `translate3d(calc(var(--gx)*22%), calc(var(--gy)*22%), 0)` and faded in via opacity.
5. `.a-tilt-inner` is translated 24px on Z for depth; the link arrow nudges 4px on hover.
6. Pointer leave/cancel and window blur reset all values. Keyboard focus on the link zeroes the tilt so text is flat to read.
7. The script bails on coarse pointers and reduced motion; CSS also disables the transform and glare under the media query.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| `rotateY(x*14deg) rotateX(-y*14deg) translateZ(10px)` | quadra | choice tile `pointermove` handler in shipped JS |
| `x, y` normalized as `(clientX-left)/width - .5` and `(clientY-top)/height - .5` | quadra | same handler |
| spring easing `cubic-bezier(.2,.8,.2,1)` for hover return | winflowai `--spring`; quadra `--ease` | CSS custom properties |
| return transition `.45s var(--ease)` | winflowai | `transition: transform .45s var(--ease)` |
| inner depth 24px (reference tile uses `translateZ(10px)`) | [ASSUMPTION] ours — deeper card content lift; same axis technique | design decision |
| glare overlay + `.08s` tracking transition | [ASSUMPTION] ours | design decision |

## Standards checklist

- transform/opacity only: yes — tilt is `rotateX/rotateY`, depth uses `translateZ`, glare moves with `translate3d` and fades via opacity
- no scroll-jacking: no scroll listeners
- prefers-reduced-motion: yes — CSS disables tilt/glare and script bails
- touch safe: script requires `(hover: hover) and (pointer: fine)`; cards stay flat
- keyboard: links remain normal links with visible focus; tilt resets on focus
- never blank: all content is plain markup, visible without JS
- works with sticky/parallax: cards are self-contained; perspective is local
- no emojis: yes

## Files

- `demo.html` — three process cards
- `snippet.css` — card, glare and inner depth
- `snippet.js` — pointer tilt engine
