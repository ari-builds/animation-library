# Site features teardown

The library's patterns are the motion vocabulary. This document maps the six site features clients ask for most often onto observed reference-site behaviour and the library patterns that build them. Measurements come from `research/measurements.md` (teardowns of winflowai, northlight, meridian, site-office and quadra; Stripe/Linear/Vercel checked for carousel/marketing conventions). Anything not observed on those sites is explicitly marked **[ASSUMPTION]**.

None of these features require a third-party widget, library or tracking script. Everything is native HTML, CSS and small vanilla JS snippets from this repo.

## 1. Sticky call / book bar

**Observed on references**
- **meridian** ships a sticky `.dock` bar and shows it once scroll passes roughly 75% of viewport height and the quote section is not in view (`y > H*.75 && !qIn`), with a `.7s` show transition.
- **quadra** ships a `.dock` with a lower threshold (`y > h*.7`), holding the primary "book/call" action at thumb height on mobile.

**How it is built here**
- `patterns/sticky-cta-bar/` — bottom dock translated in/out on `transform`, rAF-throttled passive scroll listener, optional `data-dock-hide` selector that hides the dock while the conversion form is on screen. 48px touch targets, safe-area padding, reduced-motion support.
- Paired with `patterns/press-states/` (`.96–.98` press scale, `.1s` in / `.3s` spring out) so the call/book buttons feel responsive when tapped.

**Client fit**
- Trades, clinics, restaurants and local services where the two real actions are "call now" and "book/quote", and the page is long enough that a visitor may never scroll back to the hero CTA.
- Do not show it on short pages or while the booking form itself is visible; the demo shows both guards.

## 2. Booking widget / multi-step form

**Observed on references**
- **meridian** runs a multi-step quote/booking form whose steps flip in 3D (rotating panels on `transform`).
- **winflowai** links its primary booking actions out to **cal.com** rather than shipping an in-house calendar.
- **siteoffice** uses segmented pills (`.seg`/`.pill`, `transform .4s`) for toggling options.

**How it is built here**
- In-page steps use `patterns/pill-tabs/` (accessible tablist, sliding pill at `.4s`, arrow-key navigation, panels hidden natively) or `patterns/accordion/` for mobile-friendly single-open groups.
- Field and button feedback uses `patterns/press-states/`; field errors appear with `patterns/scroll-reveal/` and never animate layout.
- For real scheduling, keep the booking link external (as winflowai does) behind a primary button; the multi-step form collects scope and contact details before handing over, or posts to the client's existing endpoint.
- No custom date picker is included: native inputs keep mobile keyboards and accessibility correct.

**Client fit**
- Service businesses that need to qualify a lead before a call (job type, postcode, budget band, preferred times).
- Keep steps to 2–4, validate on submit, and never trap the user in a wizard: a no-JS fallback shows all fields in one page.
- **[ASSUMPTION]** A full availability calendar is out of scope for this library; embed cal.com/Calendly only as an outbound link or iframe the client already uses.

## 3. Review carousel + rating bars

**Observed on references**
- **northlight** ships a vertical review marquee at `46s` and `52s` linear loops and Google-style rating distribution bars (`.bars i b` scaled with `scaleX` over `1.4s var(--ease)`, staggered by `--d`).
- **winflowai** uses a stat counter that runs `1700ms` on `requestAnimationFrame`.

**How it is built here**
- `patterns/marquee/` — transform-only infinite strip (duplicated track, `translateX(-50%)`), pauses on hover/focus; reduced motion switches it to a manual scrollable row.
- `patterns/stat-bars/` — rating distribution bars growing with `scaleX` on `.a-stats.on`, each row staggered `90ms`, replaying down and up.
- `patterns/count-up/` — real numbers only (`data-count`), `1700ms` rAF ease-out; supports decimals and replay via `data-replay`.
- `patterns/slider-carousel/` — native scroll-snap card row for written reviews, with desktop arrows and a scaleX progress line; swipe works natively on touch.

**Client fit**
- Local services, clinics, restaurants and agencies showing Google/Trustpilot-style proof without third-party scripts that slow the page.
- Only animate real, verifiable numbers and real reviews; do not invent ratings. Keep the rating summary static text so it is readable with JS off and by screen readers.

## 4. Quote / savings calculator

**Observed on references**
- **northlight** ships an interactive project calculator on its landing page alongside its review / FAQ sections.
- **quadra** uses a narrow two-column hero ladder and live figures in its process section, with `1.4s` count/settle motion.

**How it is built here**
- Form controls are native `input[type="range"]` / radios styled in the client's palette; results update instantly and use `patterns/count-up/`-style rAF interpolation (`1700ms` ease-out) for the single changing figure.
- Options/results layout uses `patterns/pill-tabs/` or `patterns/reveal-cards/`; an "apply / request quote" CTA uses `patterns/press-states/` and scrolls to the `sticky-cta-bar` target.
- All formula constants are passed in the client's markup; the library ships no invented pricing, savings or emission claims.

**Client fit**
- Loft conversions, solar, insulation, kitchens, removals and clinics where budget range is the main conversion blocker.
- Keep the result a range and a clear next step; show the same inputs/results as a plain form without JS. **[ASSUMPTION]** Exact calculator inputs/rules are client-specific; the reference was observed to have a calculator, not its exact formula.

## 5. FAQ accordion + FAQ search

**Observed on references**
- **northlight** ships FAQ disclosure panels (`.fq .a`, grid-based height transition around `.6s`) with the familiar rotating plus/close icon.
- **No reference site in this teardown shipped a live FAQ search field.** **[ASSUMPTION]** for the search-box behaviour, client fit and expected volume of questions.

**How it is built here**
- `patterns/accordion/` — `grid-template-rows` height animation (documented exception to transform/opacity), rotating 135° icon, full `aria-expanded`/`aria-controls`/region wiring, optional `data-single` mode, and all panels open without JS.
- Search is a small progressive enhancement on top: an `<input type="search">` filters FAQ items by text on `input`, hides non-matches with `hidden` (never a layout animation per keystroke), keeps matching panels open, and announces "N results" in a status region. With JS off the search field is hidden and all FAQs remain visible.
- The search markup is not part of the drop-in accordion snippet; it is a short site-level script so the accordion stays generic.

**Client fit**
- Trades and clinics with 8–25 pre-sale questions (access, permits, warranty, deposits, timelines).
- Use search only above roughly 8 questions; below that, plain accordions scan faster and avoid empty-state dead ends.

## 6. Quiz / routing flow

**Observed on references**
- **No reference site in this teardown shipped a scored quiz or routing flow.** **[ASSUMPTION]** for the behaviour, scoring and conversion effect.

**How it is built here**
- Build it as a small form with radio fieldsets, one question per step, wrapped in the `pill-tabs` accessibility pattern (tablist + panels, arrow keys, roving tabindex) or as a stacked single page on mobile.
- Progress is shown with a `transform: scaleX` bar like `patterns/scroll-progress/`; option cards use `patterns/press-states/`; the final recommendation reveals with `patterns/scroll-reveal/` and routes to the matching `pill-tabs` panel, FAQ group or quote form.
- No artificial loading spinner and no gated email step before showing the result. With JS off the fieldsets render sequentially and the recommendation falls back to a summary table.

**Client fit**
- Trades where visitors don't know the service name ("loft conversion vs dormer vs rooflight", "invisalign vs braces") and a 3–5 question qualifier reduces bounce before the quote form.
- Keep questions single-select with 3–4 plain-language options, show progress, and make the result an honest recommendation plus one obvious next action.

## Supporting features

**Case-study / project modal (observed on winflowai)**
- winflowai ships a sticky case-card that opens into a detailed case view. In this library, build it with a native `<dialog>` (focus trap and Escape for free), `patterns/image-zoom-hover/` for the project image, `patterns/tilt-card/` for a subtle card moment on desktop only, and `patterns/sticky-stack-cards/` for a case sequence page.

**Branded page loader (no reference site shipped a full-page loader; [ASSUMPTION])**
- `patterns/page-loader/` is optional polish for slow hero media: a short mark/word settle and a `0.9s` sheet lift that self-clears via `animationend` with a 2.4s failsafe. It never blocks the page with JS off (CSS animation + `pointer-events: none`) and removes itself instantly under reduced motion. Use it at most once per visit; do not put it in front of a content page.

**Mobile navigation (observed on winflowai / meridian / quadra)**
- `patterns/nav-scroll-state/` turns a transparent hero header into a blurred solid bar past 80px (`.24s cubic-bezier(.45,.05,.55,.95)` on the measured source) and ships a mobile menu with `aria-expanded`, body scroll lock, Escape-close and focus return; meridian's circular clip-path menu can be layered on as a separate overlay if the brand wants it.

## Pattern-to-feature matrix

| Feature | Primary patterns | Supporting patterns |
|---------|------------------|---------------------|
| Sticky call/book bar | `sticky-cta-bar` | `press-states`, `scroll-reveal` |
| Booking widget | `pill-tabs`, `accordion` | `press-states`, `scroll-reveal`, `nav-scroll-state` |
| Review carousel + bars | `marquee`, `stat-bars` | `count-up`, `slider-carousel` |
| Calculator | `count-up`, `pill-tabs` | `press-states`, `sticky-cta-bar` |
| FAQ + search | `accordion` | `reveal-cards`, `scroll-reveal` |
| Quiz / routing | `pill-tabs` | `scroll-progress`, `press-states`, `scroll-reveal` |
| Case-study modal | `image-zoom-hover`, `sticky-stack-cards` | `tilt-card`, `page-loader` |
