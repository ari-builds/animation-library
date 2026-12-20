# 15 — Pill Tabs

Segmented control with a white pill that slides between options. Rebuilt from the site-office demo's `.seg` / `.pill` control.

## When to use

- Switching between 2–4 related content panels in the same section: service phases, pricing tiers, use cases, product views.
- Anywhere a tab bar sits directly above the content it controls and needs to feel tactile on mobile.

## When NOT to use

- More than four options on a 390px screen — labels become cramped; use a select or a stacked list.
- Navigation between pages (use real links; tabs are for same-page content swaps).

## How it works

1. Markup: `[data-tabs]` wraps `.a-tabs` (a `role="tablist"` with buttons) and `.a-tab-panel` panels.
2. JS sets `--n` (number of tabs) on the tablist; CSS sizes the pill `calc((100% - 8px) / n)`.
3. Selecting a tab sets `--i`; the pill moves with `transform: translateX(calc(var(--i) * 100%))` over `.4s var(--ease)`.
4. Text colour shifts over `.25s`; the active panel enters with an 8px rise and opacity fade over `.35s`.
5. Keyboard: ArrowLeft / ArrowRight / Home / End move and focus tabs; roving tabindex; `aria-selected`, `aria-controls`, `role="tabpanel"`.
6. Reduced motion removes the pill transition and panel entry animation.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| pill `transition: transform .4s var(--ease)` | siteoffice | `.seg .pill{...transition:transform .4s var(--ease)}` |
| button `transition: color .25s` | siteoffice | `.seg button{...transition:color .25s}` |
| track `background:#EFECE5; border-radius:99px; padding:4px` | siteoffice | `.seg` rule |
| pill width `calc((100% - 8px)/n)`, `translateX(i*100%)` | siteoffice | `placePill()` function in shipped JS |
| pill `background:#fff; box-shadow:0 2px 8px rgba(16,19,26,.12)` | siteoffice | `.seg .pill` rule |
| active label weight 600 | siteoffice | `.seg button.on{color:var(--ink);font-weight:600}` |
| panel entry `8px` rise / `.35s` | [ASSUMPTION] ours — panel swap is instant in the source; motion added with the library's standard reveal timing | design decision |

## Standards checklist

- transform/opacity only: yes — pill slides via `translateX`; panel enters via opacity + translateY; colour transitions are non-layout paint only
- no scroll-jacking: yes
- prefers-reduced-motion: yes (transitions/animations removed)
- never blank: yes — content is in the DOM; panels without JS fall back to all visible except `hidden` ones, first tab is marked `.on`; script is required only for switching
- keyboard + ARIA: full tab pattern
- tap target: 44px min height per tab button
- no emojis: yes

## Files

- `demo.html` — three-tab service demo
- `snippet.css` — styling and pill motion
- `snippet.js` — tab engine
