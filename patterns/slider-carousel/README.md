# 21 — Slider Carousel

Horizontal scroll-snap carousel with desktop arrow buttons and a progress bar. Rebuilt from Stripe's shipped carousel CSS (native `overflow-x: auto` + `scroll-snap-type: x mandatory`, hidden scrollbar, nav hidden below 640px).

## When to use

- Project lists, service tiles, testimonials or product cards where 4–8 items would otherwise stack into a long mobile column.
- Any touch-first row that should feel native on iPhone (momentum, snap, one-card paging).

## When NOT to use

- Comparing data that must be seen side by side (pricing tables, specs).
- More than ~10 items: replace with a grid or a dedicated listing page.
- If you need autoplay — don't; let the visitor drive.

## How it works

1. `.a-carousel-track` is a flex row with `overflow-x: auto`, `scroll-snap-type: x mandatory`, `scrollbar-width: none`, `-webkit-overflow-scrolling: touch`, `touch-action: pan-x pan-y`. Each item uses `scroll-snap-align: start` (last item aligns to end on wide screens).
2. Cards are `84%` wide on phones, `~2.2` per view at 640px, and 3 per view at 900px+; the gap is 14px.
3. Desktop arrows scroll by one card width (or one viewport on 900px+) with `scrollBy({ behavior: 'smooth' })`; reduced motion uses `'auto'`. Buttons disable at the start/end.
4. A passive, rAF-throttled scroll handler writes `transform: scaleX(progress)` on the 2px progress bar.
5. No autoplay, no drag library, no scroll hijacking: touch uses the browser's own scrolling.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| `scroll-snap-type: x mandatory` + `overflow-x: auto` | stripe | `.carousel__scroller` rule in `Carousel-*.css` |
| `scrollbar-width: none` + webkit scrollbar hidden | stripe | `.carousel__scroller::-webkit-scrollbar{display:none}` |
| `-webkit-overflow-scrolling: touch; touch-action: pan-x pan-y` | stripe | `.carousel__scroller` |
| smooth scroll behavior on arrow click | stripe | shipped carousel JS uses `scroll-behavior: auto` only while dragging |
| nav hidden below 640px | stripe | `@media (max-width: 639px){.carousel-nav{display:none}}` |
| card widths 84% / 2.2 / 3-up, gap 14px | [ASSUMPTION] ours — reference uses CSS custom properties per carousel instance | design decision |
| progress bar 2px, `.2s linear` | [ASSUMPTION] ours | design decision |

## Standards checklist

- transform/opacity only: JS writes only `scaleX` on the progress bar; scrolling is native browser scrolling, not an animated CSS property
- no scroll-jacking: yes — vertical scroll untouched; horizontal scroll is user-driven
- prefers-reduced-motion: yes — button scrolling switches to instant, progress transition removed; no autoplay
- never blank: yes — all cards are in the DOM and visible without JS; track remains scrollable
- keyboard: track is focusable and natively scrollable; buttons have labels and focus rings
- works inside sticky/parallax sections: yes — no viewport observers
- iPhone Safari: tested in WebKit 390×844
- no emojis: yes

## Files

- `demo.html` — five project cards
- `snippet.css` — track, snap, card and control styling
- `snippet.js` — arrow paging + progress bar
