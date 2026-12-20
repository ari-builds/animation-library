# 18 — Nav Scroll State

A fixed header that starts transparent over the hero, turns into a blurred solid bar after 80px of scroll, and a transform-only mobile menu with staggered links. Rebuilt from quadra's `.nav.solid`, Stripe's navigation timing and meridian's mobile menu.

## When to use

- Marketing sites with a dark or full-bleed hero image and a light content area below.
- Any site with 4–6 primary links plus one primary CTA and a mobile menu that should feel premium.

## When NOT to use

- Sites that need the header visible and opaque from the first pixel (e.g. dense utility bars or e-commerce search headers).
- If the hero is already light — start in the solid state and skip the transition instead of forcing a transparent phase.

## How it works

1. `<header class="a-nav" data-nav>` is fixed at the top with white text by default.
2. A passive, rAF-throttled scroll handler adds `.solid` once `scrollY > 80` (configurable with `data-solid-at`).
3. `.solid` applies `background: rgba(244,245,242,.9)`, `backdrop-filter: saturate(1.4) blur(18px)`, a 1px bottom shadow, dark text, and shrinks the inner bar from 76px to 64px. All change over `.24s cubic-bezier(.45,.05,.55,.95)`.
4. Desktop link underline is a pseudo-element scaled with `transform: scaleX(0 → 1)` over `.35s var(--ease)` — no border-width animation.
5. Mobile burger toggles `aria-expanded` and the `.open` class. The overlay slides from `translateY(-100%)` to `0` over `.7s var(--ease)`; links rise 20px and fade with delays `.2s / .26s / .32s / .38s`.
6. Escape closes the menu and returns focus to the burger; opening locks background scroll with a CSS class.
7. Reduced motion removes transitions and shows menu links in place.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| nav duration `.24s`, easing `cubic-bezier(.45,.05,.55,.95)` | stripe | `--navigation-duration: .24s`, `--navigation-easing` |
| solid bar `blur(18px)`, `saturate(1.4)`, height `64px` | quadra | `.nav.solid{...backdrop-filter:saturate(1.4) blur(18px);height:64px}` |
| link hover `opacity .3s` | quadra | `.nav-links a{transition:opacity .3s}` |
| mobile menu link rise `.7s var(--ease)` + 60ms stagger from `.2s` | meridian | `.menu a{transition:all .7s var(--ease)}`, `.menu-open .menu a:nth-child(1){transition-delay:.2s}` … `.38s` |
| dropdown open one frame after display; close hidden after `220ms`; Escape returns focus | winflowai | `_js_nav.js` `setOpen()` |
| burger timing `.25s` | stripe | `--navigation-hamburger-duration: .25s` |
| solid at 80px / 76px initial height / underline 1.5px | [ASSUMPTION] ours — threshold between references' hero heights; reference solid states switch by sheet position | design decision |

## Standards checklist

- transform/opacity only: menu slide and link stagger use transform + opacity; underline uses transform; header background/height transition is a one-off state change on a fixed bar (paint + fixed height, no page reflow)
- no scroll-jacking: yes — passive rAF listener only
- prefers-reduced-motion: yes
- never blank: yes — header and menu are in the DOM; menu links are visible without JS (overlay hidden by transform/visibility, burger toggles only with JS)
- keyboard + ARIA: `aria-expanded`, `aria-controls`, Escape closes and restores focus
- taps: 44px burger, 42px CTA
- works over sticky/parallax: z-index 80, fixed
- no emojis: yes

## Files

- `demo.html` — dark hero, long page, mobile menu
- `snippet.css` — header states + menu
- `snippet.js` — scroll state + menu engine
