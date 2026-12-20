# 17 — Sticky CTA Bar (bottom dock)

Mobile-first bottom bar with the two actions that convert — call and request a quote. It slides up after the visitor scrolls past 70% of the viewport and retracts when the form is on screen. Rebuilt from meridian's `.dock` and quadra's mobile dock.

## When to use

- Trades, clinics, restaurants and local services where the mobile visitor's main actions are "call" and "book/quote".
- Long marketing pages with a clear primary conversion section to link the dock to.

## When NOT to use

- Desktop-only layouts: the dock is capped at 456px and anchored to the bottom centre, which reads as odd on a wide screen (hide it above 900px if you prefer).
- Sites with an existing cookie banner at the bottom; stack them or suppress the dock until consent is resolved.
- Pages whose footer already contains a persistent bar.

## How it works

1. Fixed `<nav class="a-dock">` is centred with `left: 50%` and parked off-screen with `transform: translate(-50%, 140%)`.
2. `.show` sets `transform: translate(-50%, 0)` with `transition: transform .7s var(--ease)`.
3. A passive, rAF-throttled scroll handler adds `.show` when `scrollY > innerHeight * 0.7` and no `data-dock-hide` target is in view.
4. `backdrop-filter: blur(20px) saturate(1.4)`, 1px border, soft shadow and `bottom: calc(12px + env(safe-area-inset-bottom))`.
5. Buttons are 48px tall; the call button is a 48px square; active press uses `scale(.97)` on the measured spring curve.
6. Reduced motion removes the slide and press transitions; the dock still appears and hides.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| `transform .7s var(--ease)` slide | meridian, quadra | `.dock{...transition:transform .7s var(--ease)}` |
| show threshold `y > h*.7` | quadra | `dock.classList.toggle('on',y>h*.7)` |
| hide while quote form in view (`y > H*.75 && !qIn`) | meridian | `dock.classList.toggle('show',y>H*.75&&!qIn)` |
| `backdrop-filter: blur(20px) saturate(1.4)` | meridian | `.dock` rule |
| `max-width: 456px`, `padding: 8px`, `border-radius: 999px` | meridian | `.dock` rule |
| bottom offset `calc(12px + var(--sab))` / `env(safe-area-inset-bottom)` | meridian, quadra | `.dock` rules |
| 48px button height | meridian, quadra | `.dock .btn{height:48px}`, `.dock a{height:48px}` |
| press scale `.97` on spring | winflowai `:active` + `--spring` | shipped button rules |

## Standards checklist

- transform/opacity only: yes — slide uses `translate`; press uses `scale`
- no scroll-jacking: yes — passive rAF listener, native scroll untouched
- prefers-reduced-motion: yes (transitions removed)
- never blank: yes — dock is hidden until JS adds `.show`; content always visible
- works with sticky/parallax: fixed layer at z-index 70, no interference
- tap targets: 48px; safe-area inset respected
- keyboard: real links, visible focus ring
- no emojis: yes

## Files

- `demo.html` — long page with dock and quote section
- `snippet.css` — dock styling + slide
- `snippet.js` — show/hide engine
