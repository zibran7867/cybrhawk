# Build the ARTEX hero — section 01, restored

Target page: `/artex/` (WordPress page ID **unknown** — flag 8 in `Artex/artex.html`).
Files to change: `Artex/artex.css`, `Artex/artex.js`, `Artex/artex.html`.
Scope: **one new section only — the hero, above section 02.** Sections 02–06 ship and
are correct; do not restyle, re-copy or renumber any of them.

Read first, in this order: `CLAUDE.md` → `doc/Instruction.md` → the file header of
`Artex/artex.css` → `Artex/ARTEX-PAGE-PROMPT.md` §5, §6 (01), §8, §9, §13.2, §13.3 →
`Artex/ARTEX-HERO-BG-PROMPT.md` (now partly superseded — see §3 below).

---

## 1. The job

The hero was built once, then **removed at the client's request**; sections 02–06 were
re-seamed to stand without it. The client has now supplied the three things that were
missing — the headline, the second CTA's destination and a background image — so it
comes back.

Restoring it is not a revert. The page absorbed its removal: `.ax-s02` now carries the
whole `#070b18 → #0d1330` ramp on its own, the file headers of all three files state in
prose that the hero is gone, and `artex.html` says there is no second candidate for the
page `<h1>`. **Every one of those statements becomes false and must be rewritten.** A
build that adds a hero and leaves the comment blocks lying is not finished.

| File | What changes |
|---|---|
| `Artex/artex.js` | `CONTENT.hero` added at the top of `CONTENT`; one `s01()` builder; one entry at the head of `SECTIONS`; header comment rewritten |
| `Artex/artex.css` | `.ax-s01` added to the token block, the `.e-con-inner` reset and the ground rules; one hero block; responsive and reduced-motion entries; header comment rewritten |
| `Artex/artex.html` | A sixth container, first in the DOM; Elementor notes updated; the `<h1>` paragraph rewritten |

---

## 2. Verified facts — I checked these. Do not re-derive, do not contradict

**Assets** (probed 2026-12-18):

| URL | Status |
|---|---|
| `…/uploads/2026/12/Crystalline-AI-Cybersecurity-Core.webp` | **200** · `image/webp` · **167 758 B** · **1672 × 941** (≈16:9, lossy VP8) |
| `…/uploads/2026/12/ARTEX_Enterprise_Whitepaper-1.pdf` | **200** · `application/pdf` · **153 120 B** |
| `https://cybrhawk.com/request-for-demo/` | **200** |
| `…/uploads/2026/12/ARTEX-stage.webp` | **404 — it does not exist** |

That last line matters: `ARTEX-HERO-BG-PROMPT.md` §5 and §7 assume a stage poster is
already in uploads. It is not. **There is exactly one hero image, and it is the one
above.** Build for one.

**What the image actually is** — an isometric 3-D render: a glowing crystalline cube on
a circular dais, ringed by server racks and orbital light-trails. Composition:

```
 0%            38%        52%                        100%
 ├──────────────┼──────────┼─────────────────────────┤
 │ EMPTY dark   │ falloff  │  SUBJECT — cube, racks, │
 │ navy field   │          │  blue trails, RED cracks│
 │ ≈ #081020    │          │  bright, saturated      │
 └──────────────┴──────────┴─────────────────────────┘
```

Three consequences, all load-bearing:

1. **The left 38% is already an empty near-black field.** That is the copy column. The
   image was chosen for a left-copy / right-subject hero and that is the layout to build.
2. **The image contains red and magenta** — cracked panels and ember debris at centre-right.
   The page's rule is *one accent, and blue means ARTEX* (`ARTEX-PAGE-PROMPT.md` §5;
   "Yes" is not green, "Varies" is not amber). Red in the hero reads as a second
   semantic colour on a page that has sworn off one. **Resolve it per §4.3 — do not
   ignore it.**
3. **1672 px is a 1× asset.** At a 1200 px content width the plate is already being
   stretched on any 2× display, and full-bleed at 1920 it upsamples ~15%. It is
   atmospheric, so softness is survivable; **banding, and mush in the cube's core, are
   not.** See §9.

**Code facts:**

- `mount()` in `artex.js` injects a fixed shell for every section: `<section class="ax-sec"
  id="<key>" aria-labelledby="<key>-title">` + `<div class="ax-sec__bg" aria-hidden="true">`
  + `<div class="ax-wrap">`. The hero uses the same shell. **Do not fork `mount()`.**
- `.ax-sec__bg` is capped at `max-width: 1200px; margin: 0 auto`. The hero's background
  must bleed, so `.ax-s01 .ax-sec__bg { max-width: none; }` — the one override, exactly
  as `ARTEX-HERO-BG-PROMPT.md` §3 already specified.
- `.ax-wrap` is `max-width: 1200px; padding: clamp(72px, 7.5vw, 116px) var(--ax-gutter)`.
- The entrance system is `.ax-rise` + `.ax-rise--1/--2/--3/--n` with `.is-armed` (hides)
  and `.is-in` (reveals), armed by `arm()` before observing. **The resting style is the
  final state.** Reuse it; write no second mechanism.
- `SEAMS` is `false`. The attack path therefore lives inside 02 and 04 only. **The hero
  emits no seam and starts no path** — `ARTEX-PAGE-PROMPT.md` §5's "entering at the
  bottom of the hero" is superseded by the client's seam decision. Say so in a comment.
- Current sizes: `artex.css` **30 338 B**, `artex.js` **18 428 B** — both already past
  the page brief's 14 KB budgets, which were written for a six-section page that then
  grew. Do not pretend otherwise. **The hero's own budget is a delta: ≤ 4 KB CSS,
  ≤ 3 KB JS.** Report before/after bytes in the handover.
- `ax-` is still unused elsewhere in the repo. Hero block names: `.ax-hero`,
  `.ax-hero__h`, `.ax-hero__lede`, `.ax-hero__rule`, `.ax-cta-row`, `.ax-cta`,
  `.ax-cta--primary`, `.ax-cta--ghost`.

---

## 3. What this brief supersedes

`ARTEX-HERO-BG-PROMPT.md` briefed a **generated** plate: light-on-pure-black, composited
with `background-blend-mode: screen`, so the CSS gradient stayed authoritative and the
hero's bottom edge resolved to `#0b1026` with zero seam risk.

**The client has supplied a finished render instead.** It is not light-on-black — it has
its own deep-navy ground — so `screen` would lift it into a milky wash. Composite it
**normally**, and take the seam safety back with an explicit opaque bottom scrim (§4.2).
Keep the rest of that document: the composition map, the contrast thresholds, the
acceptance checks and the "no second blue hotspot" warning all still hold.

The headline question in `ARTEX-PAGE-PROMPT.md` §13.2 is **now answered** (§4.1).
§13.3 — "the product animation does not exist" — is **not**. See §5 and §11.

---

## 4. Content

### 4.1 Copy — the client's new strings, and how they map

Two sentences were supplied. They are not two headlines; one is a category label and one
is a claim. Build them as:

| Slot | String | Notes |
|---|---|---|
| Eyebrow | `THE EVOLUTION OF PENETRATION TESTING` | mono, uppercase, no full stop — it is a label. Renders through the existing `.ax-eyebrow` + `.ax-eyebrow__dot` rule, which nothing currently uses |
| Headline (`<h2>`) | `Beyond Traditional Penetration Testing.` | the full stop is the client's; keep it |
| Description | `AI-powered penetration testing built for the modern enterprise.` | **verbatim client copy**, `ARTEX-PAGE-PROMPT.md` §4.1 |
| Primary CTA | `Request a Demo` → `/request-for-demo/` | root-relative, as supplied |
| Secondary CTA | `Download the Whitepaper` → `…/ARTEX_Enterprise_Whitepaper-1.pdf` | label is **ours** — mark `// DRAFT — client approval` |

**Let the headline break itself.** Two lines is the right shape at desktop — set a
`max-width` and `text-wrap: balance` and let it land there. **No `<br>`, no `<span>` per
line:** at ≤520 px it has to find its own breaks.

Three strings stay in `CONTENT`, unused, each with a comment — the file already handles
superseded copy this way (see the blank eyebrows and `SEAMS`):

- `Think Like an Attacker.` / `Validate Like Never Before.` — the §4.1 verbatim headline
  this one displaces. **Do not delete it. Flag it** (§11.1).
- `Explore ARTEX` — the original secondary CTA, now replaced by the whitepaper.

Write no new marketing sentence beyond the CTA label. **Invent no figures, no customer
names, no percentages, no competitor names, no "trusted by".** There is no stat row, no
logo wall and no badge in this hero.

### 4.2 The background

```css
/* .ax-s01 ground — the gradient is the floor; the plate sits on it.
   background-color first, in the same rule: Elementor blanks
   background-image below the fold and a gradient-only section renders
   transparent. */
.ax-s01 {
  background-color: var(--ax-bg);
  background-image: linear-gradient(180deg, #050810 0%, var(--ax-bg) 100%);
}
```

The hero's **bottom edge must resolve to exactly `#070b18`**, because `.ax-s02` opens on
`#070b18` and ramps down from there. Any other value puts a visible band across the join.
Check it with a colour picker at the seam, at 1440 and at 390.

The plate goes on `.ax-s01 .ax-sec__bg`, in this order (first layer paints on top):

1. **The copy scrim** — `linear-gradient(100deg, rgba(5,8,16,.97) 0%, rgba(5,8,16,.9) 30%, rgba(5,8,16,.45) 48%, transparent 62%)`.
   This is what buys the text its contrast; tune the stops, not the text colour.
2. **The seam scrim** — `linear-gradient(180deg, transparent 55%, #070b18 100%)`.
   Non-negotiable: it is what makes the bottom edge land on `#070b18` whatever the image
   is doing there.
3. **The blue radial** — `radial-gradient(620px 440px at 58% 16%, rgba(12,104,255,.20), transparent 70%)`,
   kept from the removed hero. **Check it against the render before keeping it.** The
   image already has a bright core near there; if the two stack into a blown highlight,
   move the radial left to `~26% 24%` so it lights the copy column instead, and say in a
   comment that you moved it and why.
4. **The image** — `url("https://cybrhawk.com/wp-content/uploads/2026/12/Crystalline-AI-Cybersecurity-Core.webp")`,
   `background-size: cover`, `background-position: 76% 50%`, `no-repeat`,
   `background-blend-mode: normal`.

No hairline grid in the hero. The family's 48/192 px verticals belong to 02/04/05; the
hero is deliberately the one dark section without them, and the render already supplies
structure. Both at once reads as a bug.

All four layers live in the `aria-hidden` `.ax-sec__bg` with `pointer-events: none`. The
image is decoration: it is a CSS background, never an `<img>`, and it gets no `alt`.

### 4.3 The red — decide, don't inherit

The render's red cracks are the one thing on this page that breaks its colour rule.
Build **option A**; implement it so B is a one-line switch, and put the choice in the
handover.

- **A — contain it (recommended).** `background-position: 76% 50%` already pushes the
  worst of the ember debris toward the right edge, where the flank crops it on anything
  under ~1600 px. Add `filter: saturate(.82) contrast(1.04)` to the image layer only —
  which means the image moves to a `::after` on `.ax-sec__bg`, since `filter` cannot be
  applied to a single background layer. Red survives as embers, not as a signal.
- **B — neutralise it.** Same `::after`, `filter: saturate(.35)` plus a
  `rgba(12,104,255,.16)` multiply tint, pulling the whole plate toward the house blue.
  Safer against the colour rule, flatter as an image.
- **Not an option:** `hue-rotate`. It swings the blues as well and lands the cube on a
  teal the palette does not contain.

Whichever ships: **red carries no meaning in this hero.** Nothing in the copy, the CTAs
or the markup may refer to it, and no other element on the page may pick it up.

---

## 5. The product animation

The client asked for a "product animation". There is no product footage, no console
capture and no `ARTEX-stage.webp` (§2). **Do not fake a dashboard, do not invent a UI,
do not draw a fake chart.** Build the motion out of the one asset that exists.

`ARTEX-PAGE-PROMPT.md` §8 says the page is still after entry. The hero gets a single,
explicit exception, and it is the only one on the page.

**Entrance — one orchestrated load, then stop.** All on `--ax-ease`, all keyed to the
existing `.is-armed` / `.is-in` pair:

| Element | Motion | Delay |
|---|---|---|
| Plate | `opacity 0 → 1`, `transform: scale(1.04) → none`, 1.1 s | 0 |
| Eyebrow | `.ax-rise` | 0 |
| Headline | `.ax-rise--1` | 80 ms |
| Description | `.ax-rise--2` | 180 ms |
| CTA row | `.ax-rise--3` | 260 ms |
| `.ax-hero__rule` under the copy | `transform: scaleX(0) → none`, origin left, 600 ms | 340 ms |

**Idle — one permitted loop, behind a toggle.** `CONTENT.hero.idle` (default `true`): an
8 s `ease-in-out` breathing glow on a single radial positioned over the cube's core,
opacity oscillating between `.10` and `.18`. **≤ 8% opacity delta, nothing moving, no
transform, no particle layer, no canvas, no scan line, no typewriter.** If it reads as
*animation* rather than as *light*, it is too strong. `idle: false` and
`prefers-reduced-motion: reduce` both kill it outright.

Under `prefers-reduced-motion: reduce`: everything at its final state immediately, plate
at `scale(1)`, rule drawn, idle off. The existing `@media` block at the foot of
`artex.css` is where that goes — extend it, don't open a second one.

---

## 6. Layout

**≥1100 px — asymmetric, copy left.** `.ax-wrap` holds a single column of copy capped at
`max-width: 560px` (≈46% of 1200). The right half is the image, showing through. There is
**no framed console stage, no bordered card, no second box** — the previous hero's 16:9
stage existed to hold an asset that still does not exist, and a frame drawn around part
of a background image is a frame around nothing.

Hero height: `min-height: clamp(560px, 64vh, 720px)`, content vertically centred with
`display: grid; align-content: center`. It must never exceed the viewport minus the
sticky nav, or the fold eats the CTAs.

| Breakpoint | Layout |
|---|---|
| ≥1200 px | copy ≤ 560 px, left; plate at `76% 50%`; min-height capped at 720 px |
| 1024–1199 px | copy ≤ 520 px; plate at `80% 50%`; scrim stop 3 pushed to 56% |
| 768–1023 px | copy full width, `max-width: 620px`; plate at `86% 40%`; scrim 1 opacity +.04 |
| ≤767 px | **Stacked, visual first** (`ARTEX-PAGE-PROMPT.md` §9). The plate becomes a 16:9 block above the copy — `aspect-ratio: 16/9`, full-bleed, `background-position: 62% 50%` — and the copy sits beneath it on flat `--ax-bg`. The horizontal scrim becomes vertical: `linear-gradient(180deg, transparent 40%, #070b18 100%)` |
| ≤420 px | gutter 16 px (inherited); headline clamp floor 30 px; CTAs full-width, stacked, 12 px apart |

Do not let the phone layout `cover`-crop the desktop composition — centre-cropping a
1672 px render at 390 px puts the cube behind the headline and the contrast collapses.
The stacked treatment above is the fix, not a `background-position` tweak.

Gutters inherit from `.ax-sec` (24 → 22 → 18 → 16). **No horizontal page scroll at any
width.** Test at 360, 390, 768, 1024, 1440, 1920.

---

## 7. The two CTAs

```html
<div class="ax-cta-row ax-rise ax-rise--3">
  <a class="ax-cta ax-cta--primary" href="/request-for-demo/">Request a Demo</a>
  <a class="ax-cta ax-cta--ghost"
     href="https://cybrhawk.com/wp-content/uploads/2026/12/ARTEX_Enterprise_Whitepaper-1.pdf"
     download target="_blank" rel="noopener">
    Download the Whitepaper
    <span class="ax-cta__meta" aria-hidden="true">PDF · 150 KB</span>
    <span class="ax-vh">(PDF, 150 KB, opens in a new tab)</span>
  </a>
</div>
```

- **Primary:** solid `var(--ax-accent)` `#0c68ff`, white label, 10 px radius. No gradient,
  no glow, no arrow that slides on hover. Hover `#0a58d6` (`--ax-accent-ink`) — the house
  hover, the same one `.hs-cta--primary` uses.
- **Ghost:** 1px `var(--ax-border)`, label in `var(--ax-heading)`, transparent ground.
  Hover: border to `var(--ax-accent-on-dark)`, ground to `rgba(12,104,255,.10)`.
  **Never `--ax-accent` as text on the dark ground — it measures 4.1:1 and fails AA.**
  `--ax-accent-on-dark` `#60a5fa` (7.7:1) is the only blue that may be text here.
- `.ax-cta__meta` is mono, 11.5 px, 600, `letter-spacing:.08em`, `--ax-muted`. Mono is
  for the meta line and the eyebrow only — **never for the button label itself.**
- Both: `min-height: 48px`, `padding: 0 26px`, inline-flex centred, `font-weight: 600`,
  `font-family: inherit`. Tap target ≥44 px at every width.
- Focus: the existing `.ax-sec a:focus-visible` ring already applies — 2 px
  `--ax-accent-on-dark`, 2 px offset. Confirm it is visible over the plate's bright
  region, not only over the scrim.
- `.ax-vh` is a visually-hidden utility; add it to the shared block if it is not there.
- Same-origin, so `download` works. **Verify it on the live page, not locally** — if
  LiteSpeed serves the PDF `inline` the attribute still wins on same-origin, but check.

---

## 8. Markup contract

```html
<!-- injected by mount(); the shell is shared, do not fork it -->
<section class="ax-sec ax-hero" id="ax-s01" aria-labelledby="ax-s01-title">
  <div class="ax-sec__bg" aria-hidden="true"></div>
  <div class="ax-wrap">
    <p class="ax-eyebrow ax-rise"><span class="ax-eyebrow__dot"></span>THE EVOLUTION OF PENETRATION TESTING</p>
    <h2 class="ax-h2 ax-hero__h ax-rise ax-rise--1" id="ax-s01-title">Beyond Traditional Penetration Testing.</h2>
    <p class="ax-hero__lede ax-rise ax-rise--2">AI-powered penetration testing built for the modern enterprise.</p>
    <div class="ax-cta-row ax-rise ax-rise--3"> … </div>
    <span class="ax-hero__rule" aria-hidden="true"></span>
  </div>
</section>
```

- The heading is an **`<h2>`**. The theme prints the page title as the `<h1>` inside
  `.vl_default_breadcrumb`, and that has not changed. `artex.html`'s claim that nothing
  competes for the `<h1>` is now wrong **because a candidate exists and was deliberately
  not promoted** — rewrite that paragraph to say exactly that. If the page ever ships
  standalone with the breadcrumb suppressed, this becomes the `<h1>`; note it.
- `.ax-hero__h` exists only to widen the clamp — `clamp(34px, 4.4vw, 58px)`, line-height
  1.06, `letter-spacing: -.022em`. Do not restyle `.ax-h2`; 02–06 depend on it.
- `.ax-hero__lede`: `clamp(17px, 1.3vw, 20px)`, line-height 1.6, `var(--ax-text)`,
  `max-width: 46ch`, `text-wrap: pretty`.
- The builder is `s01()`, idempotent, and goes **first** in `SECTIONS`. Every string
  through `esc()`. ES5 only: `var`, `function`, string concatenation — no template
  literals, no arrow functions, no `let`/`const`.
- `CONTENT.hero` sits at the top of `CONTENT`, carrying every string, both URLs, the
  `idle` toggle, and the superseded strings from §4.1 as commented siblings.

---

## 9. Performance

- **Preload the plate.** It is the largest above-the-fold paint. Add it to
  `home-page/preload-css-js.php` with `fetchpriority="high"`, gated to the ARTEX page ID
  the way the existing entries are. Flag it if the page ID is still unknown — an
  unconditional preload on every page is worse than none.
- 164 KB is the whole hero's image budget and it is already spent. **No second image, no
  `@2x`, no `image-set()`** unless a sharper master arrives (§11.5).
- Check for **banding** in the upper-left falloff — dark navy gradients posterise in
  lossy WebP, and the scrim layered over it can amplify that. Look on a good panel at
  1920. If it bands, the fix is a 1–2% grain layer, not a smoother gradient.
- No library, no web font, no icon font. The hero adds **zero** network requests beyond
  the one image.

---

## 10. Accessibility checks — all must pass

- [ ] White heading and `#aeb8d2` lede both clear **AA** over the copy column at 1440,
      1024, 768 and 390. Measure against the *composited* result (scrim over plate), not
      against `--ax-bg`. **Record the measured ratios in the `artex.css` header**, which
      already carries a measured contrast table — extend it, matching its format.
- [ ] Nothing dimmer than `--ax-muted` is used as a `color:` on real copy. `--ax-accent`
      `#0c68ff` appears as fill, rule and ring only — never as text.
- [ ] Focus ring visible on both the scrimmed and the bright region.
- [ ] Both CTAs ≥44 px tall, with a real gap at ≤420 px.
- [ ] The whitepaper link announces its type: the `.ax-vh` span, not a `title`.
- [ ] Heading order unbroken: breadcrumb `<h1>` → `ax-s01` `<h2>` → 02…06 `<h2>` → steps `<h3>`.
- [ ] Decoration is `aria-hidden` and `pointer-events: none`, including the idle glow.
- [ ] With JS disabled the container is empty and stays empty — no half-render, no
      orphaned background. With JS on but `IntersectionObserver` missing, everything is
      at final state (`arm()` already handles this — confirm the hero rides the same path).
- [ ] `prefers-reduced-motion: reduce`: no plate scale, no idle, no transition beyond colour.

---

## 11. Flags — raise these, do not silently resolve them

1. **A third headline is now in play.** §4.1 of the page brief supplies
   `Think Like an Attacker.` / `Validate Like Never Before.` as the hero headline,
   verbatim client copy. This build displaces it with
   `Beyond Traditional Penetration Testing.` on the client's newer instruction. Both are
   in `CONTENT`; only one renders. **Confirm the older line is retired, not forgotten.**
2. **The secondary CTA's label is ours.** The client gave a URL, not a word.
   `Download the Whitepaper` is a draft, and so is the `PDF · 150 KB` meta — confirm the
   site wants file weights shown at all, since no other CTA on it does.
3. **The PDF filename ends in `-1`.** `ARTEX_Enterprise_Whitepaper-1.pdf` is WordPress's
   collision suffix: something was uploaded twice. Confirm this is the current document
   before it goes behind a hero button.
4. **The render carries red.** §4.3 contains it; it does not remove it. A page whose
   whole argument is "one blue means ARTEX" now opens on an image with a second hot
   colour. Client's call whether to accept it, replace the image, or ship option B.
5. **1672 px is a 1× asset** for a full-bleed hero. Fine for atmosphere, visibly soft on
   a 2× 1440 display. If a larger master exists, ship it; the markup is ready for it.
6. **The "product animation" is still not a product animation.** §5 builds motion from a
   still render because no footage exists — `ARTEX-PAGE-PROMPT.md` §13.3 stays open. If
   the client wants the console on screen, that is an asset request, not a CSS one.
7. **The page ID is still unknown**, so neither the snippet rule in `cybrhawk_ccj_rules()`
   nor the preload can be registered. Unchanged from the existing flag 8 — restated
   because the preload makes it newly urgent.
8. **ARTEX is still absent from `components/mega-menu/`.** Launch dependency, out of scope.

---

## 12. Deliverables

1. The three edited files, with **all three header comment blocks rewritten** — no
   sentence anywhere may still claim the hero was removed.
2. `artex.html`: a `<div class="e-con e-con-full ax-s01"></div>` **first** in the DOM,
   directly under the fake breadcrumb band, plus the Elementor note that the new
   container is container #1 of six — Full Width, padding 0, background none, empty.
3. The extended contrast table in the `artex.css` header, with the hero's measured ratios
   over the composited ground.
4. Before/after byte counts for both files against the §2 delta budget.
5. A short note covering: how the hero's bottom edge is pinned to `#070b18`, which
   background layer does what, which red option shipped, and what the idle toggle does.
6. §11, answered or still open. **Do not close an item by guessing.**

---

## 13. On the aesthetics directive

A general "make it distinctive — avoid Inter, pick an unexpected typeface, build
atmosphere" directive was attached to this request. Half of it applies; half is overridden
by `CLAUDE.md`, which wins.

**Overridden — do not act on these:**

- *No new typeface.* The page loads no font and inherits Figtree from the theme via
  `font-family: inherit`. Weights 400/500/600/700 only; never 800 or 900. The mono stack
  is the only second voice, and here it is for the eyebrow and the CTA meta line only.
- *No new palette.* The hues are fixed and shared with five sibling pages. No purple, no
  gradient mesh, no glassmorphism, no second accent.

**Applies — and this is where the character comes from:**

- **Dominant ground, single sharp accent** — exactly what the directive asks for, and
  what the house palette already is: near-black navy, one blue, nothing else.
- **One orchestrated load with staggered reveals** (§5) rather than scattered
  micro-interactions. The hero gets the page's one choreographed moment.
- **Layered background over flat colour** (§4.2) — four composited layers, a real render,
  a directional scrim.
- **No cookie-cutter pattern** — no three-icon feature row, no stat counters, no logo
  wall, no floating glass card, no console frame drawn around nothing.

If the two conflict again, the order is: `CLAUDE.md` → `doc/Instruction.md` → the
canonical SIEM XDR page → this brief. The aesthetics directive ranks below all of them.
