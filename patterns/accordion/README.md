# 14 — Accordion

Disclosure list for FAQs and service details. Panels expand by transitioning `grid-template-rows` from `0fr` to `1fr` and the icon turns 135° — the technique shipped by northlight's FAQ and quadra's FAQ.

## When to use

- FAQ sections, service detail lists, pricing inclusions, mobile footer link groups.
- Any answer that is secondary to the heading and would otherwise make the page too long to scan.

## When NOT to use

- Content every visitor must read before acting (pricing terms, legal warnings) — keep those open.
- Deeply nested accordions; two levels is the practical maximum on mobile.

## How it works

1. Markup is a list of `.a-acc-item`, each with a button and a `.a-acc-panel` grid row. The first item starts `open`.
2. Without JavaScript every panel is expanded: the collapsed state only applies once JS adds `.a-acc-ready`.
3. Clicking a button toggles `.open` and `aria-expanded`; the panel transitions `grid-template-rows` `0fr` ↔ `1fr` over `.6s var(--ease)`.
4. The inner `> div` clips overflow, so no height is read or written by script.
5. `data-single` on the container gives single-open behaviour.
6. The icon is one pseudo-element pair rotated 135° via `transform` and turns the accent colour on open.
7. Reduced motion removes the transition; panels open and close instantly.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| `grid-template-rows .6s` + `var(--ease)` | northlight | `.fq .a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s var(--ease)}` |
| `grid-template-rows .55s` + `var(--ease)` | quadra | `.fq-b{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s var(--ease)}` |
| `grid-template-rows .8s` variant | northlight / meridian | `.pj .pb` / `.m-panel` rules in shipped CSS |
| icon rotate `135deg`, `transform .5s var(--ease)` | northlight | `.fq.open button i{transform:rotate(135deg);background:var(--acc);color:#fff}` |
| icon rotate `45deg`, `transform .3s var(--ease)` | winflowai | `.qa[open] summary::after{transform:rotate(45deg)}` |
| easing `cubic-bezier(.22,1,.36,1)` | northlight / quadra `--ease` | CSS custom property |
| 28px icon tile / 48px min row | [ASSUMPTION] ours — icon size from northlight's 26px icon tile; 48px min row for tap targets | design decision |

## Standards checklist

- transform/opacity only: icon rotation is transform; the panel height uses the measured `grid-template-rows` disclosure technique (no JS height measurement, no per-frame layout thrash) — the one exception, stated openly
- no scroll-jacking: yes
- prefers-reduced-motion: yes (no transition)
- never blank: yes (all panels visible without JS; first open by default)
- keyboard + ARIA: `aria-expanded`, `aria-controls`, `role="region"`, visible focus ring
- works in sticky/parallax sections: yes, no positioning assumptions
- no emojis: yes

## Files

- `demo.html` — four-question FAQ demo
- `snippet.css` — styling and measured transition
- `snippet.js` — progressive-enhancement engine
