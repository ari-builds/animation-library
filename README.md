# Animation Library

Tested, drop-in scroll animations and interaction patterns, rebuilt from measured teardowns of reference sites (winflowai, the Azends demos, Stripe/Linear/Vercel marketing pages). Every pattern is original code written from technique + measured timing — no third-party code or assets.

## Standards (every pattern)

- Animate `transform` and `opacity` only
- No scroll-jacking — native scroll, observers only
- Respects `prefers-reduced-motion`
- Plays early (fires before the element lands) and never leaves content blank — initial hidden states exist only after JS adds a gate class
- Replays every time a section re-enters view, scrolling down **and** back up
- Works alongside sticky/parallax sections
- No emojis

## Usage

Each pattern folder: `README.md` (when to use + measured timing table), `demo.html` (working demo), `snippet.css` + `snippet.js` (drop-in). Open `index.html` for the gallery.
