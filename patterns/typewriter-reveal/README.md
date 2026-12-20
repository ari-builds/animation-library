# 23 — Typewriter Reveal

A line types itself left to right over ~1.1s with a caret settling at the end. Rebuilt from winflowai's typed hero (`animation: type 1.1s steps(var(--n), end) var(--td, .4s) both` using `clip-path`), reworked as per-character opacity + translateY to keep all motion on transform/opacity.

## When to use

- One hero headline or key statement per page that deserves a moment on arrival.
- Short lines under ~70 characters; longer lines should be split into two or three typed blocks with separate observers.

## When NOT to use

- Body paragraphs, lists, FAQs or anything visitors scan rather than read.
- More than two or three lines on one screen — the effect stops feeling intentional.
- Form labels, buttons or legal copy (never delay or obscure essential text).
- If the site targets reduced-motion users heavily; they see the text immediately, which is fine, but the effect is invisible to them.

## How it works

1. Without JS the original text is fully visible. With JS and motion allowed, the script adds `.a-on` to `<html>`, reads the text, writes it to `aria-label`, and replaces the children with per-character `<span>`s plus an end caret.
2. Each character gets `--d` from `200ms` to `1050ms` spread evenly across the line; chars start `opacity: 0; transform: translateY(.5em)` and transition `opacity .3s` / `transform .42s` on `var(--ease)` when `.on` is present.
3. An IntersectionObserver (threshold `.14`, rootMargin `0px 0px -6% 0px`) adds `.on` on entry and removes it on exit, so the line replays when scrolled down and back up.
4. The caret is a 2px inline block that appears after the typing finishes and blinks with a `steps(1)` opacity keyframe.
5. Reduced motion: script bails, CSS shows characters instantly and hides the caret.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| typing duration `1.1s` | winflowai | `animation: type 1.1s steps(var(--n), end) var(--td, .4s) both` |
| start delay `.4s` (compressed to `.2s` lead) | winflowai | `--td, .4s` in the same declaration |
| steps(count) cadence | winflowai | `steps(var(--n), end)` |
| easing `cubic-bezier(.22,1,.36,1)` | winflowai `--ease` | CSS custom property |
| IO threshold `.14`, rootMargin `0px 0px -6% 0px` | northlight / meridian | shipped observer config |
| char-level translateY replacing clip-path; 0.5em rise | [ASSUMPTION] ours — substitute technique to honour the transform/opacity rule; the measured reference clips with `clip-path: inset(0 100% 0 0)` | design decision |
| caret 2px + 1.1s steps blink | [ASSUMPTION] ours | design decision |

## Standards checklist

- transform/opacity only: yes — every character uses opacity + translateY; caret uses opacity; no clip-path or width animation
- no scroll-jacking: yes — observer only
- prefers-reduced-motion: yes — script bails, text static, caret hidden
- never blank: yes — text is normal markup before JS; hidden state gated on `.a-on`
- replays down and up: yes — `.on` removed when leaving view
- screen readers: full line in `aria-label`; character spans `aria-hidden`
- works with sticky/parallax: yes — class toggle only
- no emojis: yes

## Files

- `demo.html` — dark stage with four typed lines
- `snippet.css` — character transition + caret
- `snippet.js` — splitter + observer
