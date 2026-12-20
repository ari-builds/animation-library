# 19 — Page Loader

A short brand curtain on page load. The mark rises in, a 140px line fills with `scaleX`, then the dark sheet lifts away with `translateY(-100%)` over 0.9s — about 1.2s of visible time before the page is clear. Self-clearing by CSS, with a JS failsafe.

## When to use

- Premium marketing pages where a one-second branded transition sets the tone before a hero video or large image settles.
- Sites that want to mask a brief font/image settle without ever risking a blank screen.

## When NOT to use

- Content-first pages, blogs, local service sites and anything where speed to first interaction matters more than polish.
- Slow connections where assets load after the curtain lifts — the loader only hides perceived blankness if the page underneath is actually ready.
- If you need it on repeated in-site navigation: don't. Restrict to first load per session if you keep it at all.

## How it works

1. The overlay `.a-loader` is fixed at `z-index: 200` with a dark background and `pointer-events: none`.
2. CSS animations run immediately: inner mark/word settle in (`opacity` + `translateY(18px)` → none, 0.7s on `--ease-soft`), the progress line scales from 0 to 1 on X (0.95s), and the sheet lifts `translateY(0 → -100%)` over 0.9s starting at 1.05s with `forwards`.
3. The script locks scroll while the sheet is visible, listens for the `a-loader-out` animation end, removes the overlay and unlocks scroll. A 2.4s timeout removes it even if animation events never fire.
4. If the script never runs, the CSS still lifts the sheet and `pointer-events: none` leaves the page usable underneath.
5. If the script runs under `prefers-reduced-motion: reduce`, it removes the overlay immediately; CSS also sets `display: none` under the media query.
6. A demo-only `Replay loader` button re-mounts the overlay for previews; it listens on `window`, so drop the `data-loader-replay` script part when shipping.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| hero settle `1.5s var(--ease-soft) .05s`, transform-only | winflowai | `.anim .hero h1{animation:settle 1.5s var(--ease-soft) .05s both}` |
| staged fade `1.4s var(--ease-soft)` with 90ms item step | winflowai | `.anim [data-hfade]{animation:settle 1.4s var(--ease-soft) both;animation-delay:calc(.18s + var(--i)*90ms)}` |
| clip/rise entrance `translateY(105%)→none` | quadra | `@keyframes rise` |
| easing `cubic-bezier(.16,1,.3,1)` (`--ease-soft`) | winflowai | CSS custom property |
| full-screen loader overlay itself | [ASSUMPTION] ours — not present in the 8 fetched reference sources; built from winflowai's settle vocabulary and compressed to ~1.2s total | design decision |
| exit `0.9s`, lift start `1.05s`, bar `0.95s` | [ASSUMPTION] ours | chosen to resolve just after the gallery screenshot window while staying under 1.3s visible |

## Standards checklist

- transform/opacity only: yes — inner rise uses translate/opacity, bar uses `scaleX`, exit uses `translateY`
- no scroll-jacking: yes — scroll is locked only while the overlay covers the viewport (~1.2s), then released
- prefers-reduced-motion: yes — overlay removed/hidden, no animations
- never blank: yes — the page renders underneath; exit is CSS `forwards` even if JS fails; 2.4s JS failsafe; `pointer-events: none`
- iPhone Safari: visible duration is short and everything resolves without JS events; no reliance on load event or viewport units
- no emojis: yes

## Files

- `demo.html` — demo page with replay control
- `snippet.css` — overlay, entrance and lift keyframes
- `snippet.js` — cleanup, scroll lock, failsafe, demo replay
