# 16 — Before / After

Drag-to-compare two images of the same scene. The top (after) layer is revealed with `clip-path: inset()` driven by pointer or keyboard input; the handle is a 48px button with `role="slider"`.

## When to use

- Renovation, landscaping, cosmetic or photo-retouching portfolios where the transformation is the selling point.
- Product comparisons where the difference is visual and immediate.

## When NOT to use

- Two images with different crops or focal points — the wipe will feel misaligned and fake.
- On key conversion pages with no obvious label; always label both sides (Before / After).
- If the "after" image is only marginally different; a side-by-side grid reads better.

## How it works

1. Wrapper `.a-ba` holds two absolutely positioned images of identical aspect ratio (`3 / 2`). The second carries `.a-ba-after`.
2. `--p` (percent) is set on the wrapper. The after layer clips to `inset(0 0 0 var(--p))`, the divider line sits at `left: var(--p)`, and the handle sits at `left: var(--p)` with a negative margin to centre it.
3. Pointer down/move on the wrapper updates `--p` from the pointer X relative to the wrapper. `touch-action: pan-y` keeps vertical page scroll while horizontal drags are captured. Pointer capture keeps the drag alive outside the image.
4. The handle is keyboard operable: arrow keys ±2% (±10% with Shift), Home 0%, End 100%; ARIA slider values and text are kept in sync.
5. No CSS transition is applied to the review position: the wipe follows the pointer 1:1. Only the handle's hover/press scale uses a transform transition, removed under reduced motion.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| drag stage `cursor: grab` / `:active { cursor: grabbing }` | quadra compare module | `.cz-stage canvas` rules |
| drag hint pill fades out once used, `opacity .6s` | quadra | `.cz-hint.off { opacity: 0 }` |
| `clip-path` reveals on scroll (1.3s / .7s `.7s` / `.9s`) | meridian, quadra | `[data-r="clip"]`, `.st .on` rules |
| `touch-action: pan-y` on interactive stage | [ASSUMPTION] ours — reference canvas uses the same vertical-scroll allowance | mobile safety decision |
| handle 48px + keyboard slider | [ASSUMPTION] ours — reference compare is pointer-only; we add an accessible control | accessibility improvement |

## Standards checklist

- transform/opacity only: motion is pointer-driven; the wipe uses `clip-path` (paint-only, no layout/reflow) because no transform can reveal a split image; the handle hover/press uses transform only
- no scroll-jacking: yes (`touch-action: pan-y` keeps native vertical scroll)
- prefers-reduced-motion: yes (handle transition removed; direct manipulation unaffected)
- never blank: yes — both images are normal markup and visible without JS (after layer fully covers at 50% default clip via CSS variable)
- keyboard + ARIA: yes — `role="slider"`, arrows/Home/End, visible focus ring
- no emojis: yes
- no third-party assets: yes — both illustrations are original SVGs in this folder

## Files

- `demo.html` — room renovation comparison
- `snippet.css` — layout, clip and handle styling
- `snippet.js` — pointer + keyboard engine
- `before.svg`, `after.svg` — original demo illustrations (1200×800)
