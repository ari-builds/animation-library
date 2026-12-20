# 04 — Clip-Path Image Reveal

A photo un-masks from an inset rounded rectangle to full bleed while the image settles from a 1.12 zoom — the portfolio/work-card treatment used across the Azends demos.

## When to use

- Work grids, project cards, before/after pairs, gallery intros.
- One or two images per viewport; more than that and the masks read as stutter.
- Pairs well with `stagger-grid` (mask on the figure, cascade on the grid).

## When NOT to use

- Hero backgrounds (use `parallax-drift` or `hero-entrance`).
- On lazy-loaded images that swap `src` late — the wipe would play around an empty frame. Our demo embeds inline SVG data URIs so it never blanks; with real photos, reveal only after `img.complete` if you lazy-load.

## How it works

1. The figure is clipped to `inset(14% 10% 14% 10% round 22px)` and transparent; the image inside starts at `scale(1.12)`.
2. `.on` opens the clip to `inset(0 round 14px)` over 1.3s while the image settles to `scale(1)` over 1.9s — the inner zoom outlasts the mask so it reads as one move.
3. Observer toggles `.on` on enter/exit — replays down and up.
4. `clip-path` is compositable in modern Safari/Chrome/Firefox; the fallback if it stutters on low-end Android is `data-clip="fade"` behavior (opacity only) — see snippet notes.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| clip wipe `1.3s` | meridian | `transition:clip-path 1.3s var(--ease)` |
| clip wipe `1.6s` (slow variant) | northlight | `transition:clip-path 1.6s var(--ease)` |
| clip wipe `.7s` (snappy variant) | quadra | `transition:clip-path .7s var(--ease2)` |
| easing `cubic-bezier(.22,1,.36,1)` | meridian/northlight `--ease` | CSS custom property |
| inner zoom-outlasting-mask layering | [ASSUMPTION] derived from meridian's `transform 1.4s` paired with its `clip-path` rules | design decision |
| IO threshold `.14`, rootMargin `-6%` | meridian, northlight | shipped observer config |

## Standards checklist

- transform/opacity (+clip-path, a compositor property on modern Safari): yes
- replays down and up: yes
- no scroll-jacking: yes
- prefers-reduced-motion: yes
- never blank: yes (gated on `.a-on`; demo uses inline SVG data URIs)

## Files

- `demo.html` — two reveals plus a 2-up grid
- `snippet.css` / `snippet.js`
