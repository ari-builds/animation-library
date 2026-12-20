# 02 — Split-Word Headline Reveal

Headline words rise out of tight clip masks one after another — the signature hero/section heading effect on the reference sites (split-word reveal present on 8/13 teardown-matrix sites, including all five Azends demos and winflowai).

## When to use

- H1/H2 headlines where arrival should feel typographic rather than blocky.
- Hero headings (pairs with `hero-entrance`), big statement lines above the fold loaded after first paint, section statements further down.
- Keep headlines to ~10 words: every word is a mask element; long paragraphs should use plain `scroll-reveal` instead.

## When NOT to use

- Body copy, buttons, anything that must remain selectable/copyable in a strict a11y audit (words become spans; screen readers still read the text fine, but line-broken words can read oddly on narrow screens if you force `white-space: nowrap` — we don't).
- Text that changes at runtime (the split is one-shot per element).

## How it works

1. JS wraps each word: `<span class="w"><span style="--i:N">word</span></span>`. The `.w` is `overflow: hidden` — the mask. `.06em` bottom padding stops descenders (g, y, p) from being shaved while the mask stays tight to the cap height.
2. Inner spans start at `translateY(108%)` — fully below the mask — and transition to `none`. Delay per word: `--i * 55ms`.
3. One shared IntersectionObserver toggles `.on` on the heading as it enters/leaves — replays down and up like every pattern here.
4. If JS never runs, the heading keeps its original text: nothing blank.

## Measured timing (from reference site sources)

| Value | Measured from | Where |
|---|---|---|
| mask: `overflow:hidden; padding-bottom:.06em; margin-bottom:-.06em` | northlight | `.w{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.06em;margin-bottom:-.06em}` |
| slide from `translateY(108%)` | northlight | `.w>span{transform:translateY(108%)}` |
| per-word `transition: transform 1s` | northlight | same rule |
| word delay `--i * 55ms` | northlight | `transition-delay:calc(var(--i)*55ms + var(--d,0ms))` |
| easing `cubic-bezier(.22,1,.36,1)` | northlight `--ease`, meridian `--ease` | CSS custom property |
| IO threshold `.14`, rootMargin `-6%` | northlight, meridian | shipped observer config |

## Standards checklist

- transform/opacity only: yes (transform on inner spans, opacity untouched)
- replays down and up: yes
- no scroll-jacking: yes
- prefers-reduced-motion: yes (CSS pins visible; JS never splits)
- never blank: yes (split happens in JS; original text stands until then)

## Files

- `demo.html` — headline examples, scroll down and back up
- `snippet.css` / `snippet.js`
