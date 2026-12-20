# 08 — Sticky Stack Cards

Cards pin near the top of the viewport and each next card slides over the previous one — the "deck" treatment for process steps or showcase items. Pure CSS: no JS required for the core effect.

## When to use

- 2–4 item sequences where each card deserves full attention: process steps, financing options, before/after case studies.
- Dark or photographic cards on light pages — the overlap shadow does the separation work.

## When NOT to use

- More than ~5 items: the pinned top strip eats the viewport and later cards have nothing new to say. Use a plain grid.
- Inside a horizontal scroller or a `transform`ed ancestor — `position: sticky` breaks under any non-none transform on a parent.
- On very short cards; each item needs near-viewport height of scroll room or the slide-over reads as a jump.

## How it works

1. Each `.stack-item` gets `min-height: 96svh` — its own viewport of scroll.
2. The card inside is `position: sticky; top: 110px`, so it pins while its item scrolls, and the next item's card (later in DOM, so painted on top) slides over it.
3. No JS in the core effect; pair with `scroll-reveal` on card content if you want entrance motion.
4. `svh` (small viewport height) is used exactly like the references so mobile browser chrome doesn't cause jumps; 72px top offset on phones.

## Measured values (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| card `position:sticky; top:110px; aspect-ratio:4/4.6; border-radius:26px` | quadra | shipped `.btb` card rules |
| alternate pin offset `top:120px` | quadra (second stack) | shipped sticky rules |
| full-height sticky section `top:0; height:100svh` | northlight | `.stick{position:sticky;top:0;height:100svh;…}` |
| per-item scroll space | quadra (`min-height:92vh` on its `.btb` blocks) | shipped rule |
| our 96svh item height / 72px mobile offset | [ASSUMPTION] ours — between the measured 92vh item height and 100svh sticky sections; mobile offset chosen to clear a compact header | design decision |

## Standards checklist

- transform/opacity only: yes (no JS animates layout; sticky is positional)
- replays down and up: yes — sticky is naturally reversible in both directions
- no scroll-jacking: yes — native scroll only, nothing intercepts wheel/touch
- prefers-reduced-motion: yes — effect is scroll-position-driven, not time-based; content always readable
- never blank: yes — cards are plain content
- works with sticky/parallax sections: yes (that's its native habitat)

## Files

- `demo.html` — three-card stack
- `snippet.css`
