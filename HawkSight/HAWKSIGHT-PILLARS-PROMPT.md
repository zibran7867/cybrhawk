# Build HawkSight §01 — the platform overview and the six pillars

Target page: `/hawksight-network-security-policy-exposure-management/`
Files to change: `HawkSight/HawkSight.js`, `HawkSight/HawkSight.css`, `HawkSight/HawkSight.html`.
Scope: **one new section only, first in the DOM, on a dark blue ground.** Sections 02–10
ship and are correct — do not restyle, re-copy, re-ground or renumber any of them.

Read first, in this order: `CLAUDE.md` → `doc/Instruction.md` → the file header of
`HawkSight/HawkSight.css` (the grounds table and THE ONE DEVICE) → the file header of
`HawkSight/HawkSight.js` → `HawkSight/HawkSight.html` §"01, the hero — REMOVED" and the
three consequences under it → `HawkSight/HAWKSIGHT-CONTENT.md` §0.2, §0.3, §03, §04, §05,
§06, §09.

---

## 1. The job

Give the page an opening section that does three things the page cannot currently do:

1. **Name the product and its category.** §01 (the hero) was deleted at the client's
   request and the page now opens cold on a problem statement. The category phrase this
   page exists to own appears exactly once in the whole build — inside an FAQ answer
   (`HawkSight.js:300`). §0.3 of the content doc requires it in the heading area and the
   first 100 words. That requirement is currently unmet.
2. **Index the platform.** Six pillars, supplied by the client, each a door into a
   section that already ships. The grid is not decoration; it is the page's table of
   contents, and every pillar deep-links.
3. **Set the register.** This page's argument is that automated evidence is bounded and
   attestation needs an owner. The pillar grid is the first place a visitor meets that
   claim, so it states, per pillar, how far HawkSight's own evidence reaches.

**This is not a hero restoration.** No stage image, no split hero layout, no `<h1>`, no
product screenshot, no second CTA. The client removed the hero; this is a quieter thing —
an overview band. If you find yourself writing `.hsg-hero__*`, stop.

| File | What changes |
|---|---|
| `HawkSight.js` | `CONTENT.overview` at the top of `CONTENT`; one `s01()` builder; one entry at the head of `SECTIONS`; header comment rewritten |
| `HawkSight.css` | `.hsg-s01` added to the token block, the dark-anchor block, the ruler selector and the `.e-con-inner` reset; one `01 —` block with its own header comment; responsive and reduced-motion entries |
| `HawkSight.html` | A tenth container, **first** in the DOM; the "§01, the hero — REMOVED" note rewritten; the grounds table updated |

---

## 2. Verified facts — these were checked in the repo. Do not re-derive, do not contradict

**Code facts**

- `mount()` (`HawkSight.js:667`) injects a fixed shell for every section:
  `<section class="hsg-sec" id="<key>" aria-labelledby="<key>-title">` +
  `<div class="hsg-sec__bg <key>__bg" aria-hidden="true">` + `<div class="hsg-wrap">`.
  **§01 uses the same shell. Do not fork `mount()`.** The section id is therefore
  `hsg-s01` and the heading id must be `hsg-s01-title`.
- `hsg-s01` is **free**. The only two occurrences in the repo are prose in
  `HawkSight.html:164` saying the container was deleted. `hsg-` is unused outside this
  page (`hs-` is HawkStrike, `hk-` is HawkINT, `ax-` is ARTEX).
- `.hsg-wrap` is `max-width: 1200px; padding: clamp(72px, 7.5vw, 116px) var(--hsg-gutter)`
  with `--hsg-gutter: 24px`.
- `.hsg-sec__bg` is capped at `max-width: 1200px; margin: 0 auto`, and the 48px tick ruler
  (`--hsg-tick`, `--hsg-tick-major`) is already wired for `.hsg-s05, .hsg-s09` only.
  Adding `.hsg-s01` to that selector list is how §01 gets the ruler — **not a new rule.**
- The dark mechanism is **one block**: `.hsg-s05, .hsg-s09` re-points the `--hsg-c-*`
  context tokens and sets `background-color`. Add `.hsg-s01` to that selector. Write
  **zero** per-component colour overrides in the §01 block.
- Entrance system: `.hsg-rise` + `.hsg-rise--1/--2/--3/--n` (with `--i` on the element)
  and `.hsg-fade`, armed by `arm()` with `.is-armed`, released with `.is-in` by **one**
  page-wide IntersectionObserver. **The resting style is the final state** — a section
  that is never armed is never invisible. `arm()` short-circuits to `.is-in` under
  `reduced()`, without IntersectionObserver, and in the Elementor editor. Reuse all of
  this; write no second mechanism and no second observer.
- The rail: `.hsg-rail` + `--solid` / `--dashed` / `--dotted`, drawn as a 1px gradient so
  the dash pitch is ours at every zoom, with `transform-origin: 50% 0` and a
  `scaleY(0) → none` draw already transitioned at `.6s var(--hsg-ease) .2s`.
- Builders are ES5 only, idempotent, each wrapped in try/catch by `buildAll()`; every
  visible string lives in `CONTENT`; everything reaching HTML goes through `esc()`.
  `head(id, eyebrow, title, lead)` emits the eyebrow / `hsg-h2` / lead triple, and an
  empty eyebrow renders no eyebrow at all.
- `CONTENT.headingTag` is `"h2"` — the theme prints the page `<h1>` in
  `.vl_default_breadcrumb`. **§01's title is an `<h2>` and does not change this.** §01
  being first in the DOM is not a reason to flip decision 1.
- `.hsg-s0N { scroll-margin-top: 120px }` is already set for the sticky nav, so pillar
  deep-links land correctly with no extra work.

**Content facts**

- The six pillar names the client supplied are **not in `HAWKSIGHT-CONTENT.md`** and are
  in neither PDF. They are client-supplied marketing names, which is fine — but every
  supporting sentence under them must be lifted from the content doc, and anything
  written for the web is marked **DRAFT** in the `CONTENT` comment, per the file's
  standing rule that no figure, customer, percentage or competitor is invented.
- **"See beyond the firewall." already exists** as the H2 of the §09 CTA band
  (`HawkSight.js:285`), and that band is **gated off** (`showCta: false`,
  `HawkSight.js:258`). There is no live collision today — but there will be the day the
  gate flips. **§01 renders the tagline as a non-heading display line.** Then the gate can
  flip at any time and the page still has exactly one H2 carrying that sentence.
- Casing: the content doc writes it **sentence case** — "See beyond the firewall." The
  client's brief writes it title case. Ship sentence case; flag it in §13.
- §0.3 rule 1: **the word "compliant" must not appear.** "Continuous Compliance
  Governance" is a pillar *name*, not a claim — its supporting line says *control
  evidence*, never certification. §06's own H2 is "Control evidence, not certification";
  do not undercut it one screen earlier.
- §0.3 rule 3: never imply exploitation or confirmed reachability. "Policy permits" is
  potential access, not a proven path.
- **Topology is the page's one honest gap.** `HAWKSIGHT-CONTENT.md:194` — "Topology and
  NAT | Required to establish actual network paths." HawkSight does not have it; a person
  supplies it. A pillar called "Network Topology & Exposure Intelligence" that renders
  identically to the other five tells a lie the rest of the page spends nine sections
  refusing to tell. It renders **dotted**. This is load-bearing; see §4.2.

---

## 3. The aesthetic brief

<frontend_aesthetics>
Converging on generic, on-distribution output produces what reads as "AI slop." Avoid it.
Typography, colour, motion and background should feel designed for *this* context —
commit to a cohesive aesthetic, use dominant colour with sharp accents rather than a
timid even palette, build atmosphere and depth instead of flat fills, and spend the
motion budget on one well-orchestrated page load with staggered reveals rather than
scattered micro-interactions. No overused font families, no clichéd purple-on-white
gradients, no predictable component patterns, no cookie-cutter layout.
</frontend_aesthetics>

**How that resolves inside this repo**, which is not a greenfield artifact:

The usual levers for distinctiveness — a surprising typeface, a new palette, an unusual
colour story — are **closed here, deliberately.** `CLAUDE.md` loads no new web fonts,
forbids a second accent, and pins the neutrals so eleven pages do not drift. A build that
reaches for a display font or a teal gradient to look "designed" has broken the system
and will be reverted.

So the distinctiveness budget is spent where it is still open:

| Closed | Open — spend here |
|---|---|
| Typeface (Figtree 400/500/600/700 + the mono stack, inherited) | **Composition** — asymmetry, hierarchy, the ratio of the two columns, where things are allowed to run off-grid |
| Palette (one blue, pinned neutrals) | **Structure** — what the six pillars physically *are*; the geometry that connects them |
| A second accent colour | **Density and scale contrast** — mono microtype against a 48px heading, tabular indices, a wide tracked tagline |
| Rounded-card conventions | **Motion** — one orchestrated reveal, drawn rather than faded |
| New background images | **Ground** — layered night: ruler, bloom, ramp, all from tokens that already exist |

**What you must not build** — the slop list for this section specifically:

- Six equal rounded cards in a 3×2 grid, each with a circled icon above a bold title
  above two lines of grey text. This is the single most predictable answer and it is
  wrong here: it makes six unlike things look identical, which is exactly the claim
  §02–§06 refuse to make.
- Glassmorphism, frosted blur panels, neon borders, glow on hover, gradient text.
- An icon per pillar drawn as a generic shield / lock / radar / gear set.
- A full-width purple or violet gradient of any kind. Blue is the only hue on this page.
- A counter animating 0→6, a typewriter tagline, parallax, scroll-jacking, a marquee, or
  anything that moves after entry. **After entry, nothing on this page moves again** —
  only the hover readout in §8.3.

---

## 4. The concept: one instrument, six readings

### 4.1 The device

Not six cards — **one continuous vertical spine with six readings taken off it.**

The page's one device is the evidence rail: a 1px line whose style says where the
evidence came from. §01 scales that device up until it becomes the section's whole
structure. A single hairline runs the full height of the pillar column. Each pillar hangs
off it as a row: a mono index, the rail stub in its own state, the pillar name, and one
line of what HawkSight actually does there.

Read down the spine and you learn the platform. Read the **stroke** down the spine and
you learn something the copy never says out loud: four of these are observed, one is
inferred, one needs a person. The section argues before a word of it is read — which is
the test the rest of this page already passes.

```
  ┌─ .hsg-wrap, 1200px ─────────────────────────────────────────────────────┐
  │                                                                         │
  │  ── PLATFORM ·············                                              │
  │                                      │01  MULTI-VENDOR FIREWALL         │
  │  CybrHawk HawkSight                  ┃    INTELLIGENCE                  │
  │                                      ┃    Configurations normalised …   │
  │                                      ┃                                  │
  │  See beyond the firewall.            │02  NETWORK TOPOLOGY &            │
  │                                      ┆    EXPOSURE INTELLIGENCE         │
  │  Network security policy and         ┆    Required to establish …       │
  │  exposure management for             ┆                                  │
  │  FortiGate and Palo Alto             │03  VULNERABILITY & RISK          │
  │  estates.                            ┃    INTELLIGENCE                  │
  │                                      ┃    Software version intel …      │
  │                                      ┃                                  │
  │                                      │04  SECURITY POLICY               │
  │  ┌ legend ─────────────┐             ┃    OPTIMIZATION                  │
  │  │ ━ observed          │             ┃    Policy checks produce …       │
  │  │ ┅ inferred          │             ┃                                  │
  │  │ ┈ needs a person    │             │05  CONTINUOUS COMPLIANCE         │
  │  └─────────────────────┘             ╏    GOVERNANCE                    │
  │                                      ╏    Selected controls consume …   │
  │                                      ╏                                  │
  │                                      │06  CONFIGURATION CHANGE &        │
  │                                      ┃    LIFECYCLE MANAGEMENT          │
  │                                      ┃    Snapshots compared …          │
  │                                      └ the spine runs on, into §02      │
  └─────────────────────────────────────────────────────────────────────────┘
```

Two details that make it a section and not a list:

- **The spine runs past the last row** by `--hsg-s01-run` (56px, the value §02 already
  uses for its own run-on) and fades into the ground. §02's header comment describes
  exactly this move — "the last rail running past its own text and into the ground."
  §01 opening the page with it and §02 closing with it makes the two sections one
  sentence, and the night→white seam becomes an event rather than a join.
- **The index numbers are the only thing left of the spine.** Mono, tabular,
  `--hsg-c-muted`, hanging outside the rail. They are an instrument's scale marks, not
  decoration, and they are why the column reads as one object.

### 4.2 The six rows — name, state, destination

Keep the client's order. Do not reorder to tidy the stroke pattern (see §13.3).

| # | Pillar (client's name) | Rail | Why that state | Links to |
|---|---|---|---|---|
| 01 | Multi-Vendor Firewall Intelligence | `solid` | Configurations are collected and normalised — HawkSight observes this directly | `#hsg-s03` |
| 02 | Network Topology & Exposure Intelligence | **`dotted`** | Topology and NAT are *required to establish actual network paths* and are not derived — a person supplies them | `#hsg-s05` |
| 03 | Vulnerability & Risk Intelligence | `solid` | Software version intelligence adds CVE/KEV context from the configuration itself | `#hsg-s05` |
| 04 | Security Policy Optimization | `solid` | Policy checks produce findings with severity and affected entities | `#hsg-s04` |
| 05 | Continuous Compliance Governance | **`dashed`** | *Selected* controls consume assessment and attestation evidence. Mapped, not certified | `#hsg-s06` |
| 06 | Configuration Change & Lifecycle Management | `solid` | Snapshot comparison and change records are observed | `#hsg-s06` |

Rows 02 and 03 both land in §05; rows 05 and 06 both land in §06. That is correct — the
grid is an index into a nine-section page, not a 1:1 map, and two pillars sharing a
destination is honest about how the product is actually documented.

**Every state also carries a word.** The stroke is invisible to a screen reader and to
anyone who cannot resolve a 1px dash pattern, so each row prints its state as text
(`Observed` / `Inferred` / `Requires confirmation`) in mono microtype, and the legend
carries the same three words. This is the discipline §03's legend already applies —
colour and stroke never carry meaning alone.

### 4.3 Hierarchy inside the left column

Four things, in descending scale, and the scale jumps are large on purpose:

1. Eyebrow — `PLATFORM` (`.hsg-eyebrow` as-is, dot included).
2. `<h2 class="hsg-h2">` — **CybrHawk HawkSight.** The product name, and the section's
   accessible name. `clamp(30px, 3.6vw, 48px)`, 700, `-.02em`, from the token block.
3. The tagline — **See beyond the firewall.** A non-heading display line, set *larger
   than the lead and smaller than the H2*, weight 500, `-.01em`, in `--hsg-c-heading`
   (white on night). The only line in the section allowed to sit alone with air above
   and below it.
4. The lead — the category sentence, `.hsg-lead`, `max-width: 60ch`, `--hsg-c-body`.

Then the legend block, pinned to the bottom of the left column at ≥1100px
(`align-self: end`) so the two columns agree at their baseline rather than their top.
That single alignment decision is most of what keeps the composition from looking like a
template.

---

## 5. Ground and colour

**The ask was "dark blue."** The house night *is* a blue — `#070b18` base, `#0d1330`
upper — and `CLAUDE.md` pins both. **Do not introduce a new navy.** Depth comes from
three layers, all from tokens that already exist:

```css
.hsg-s01 {
  background-color: var(--hsg-night);     /* ALWAYS first, in the same rule */
  background-image:
    radial-gradient(120% 90% at 18% 0%,
      color-mix(in srgb, var(--hsg-accent) 11%, transparent) 0%, transparent 62%),
    linear-gradient(180deg, var(--hsg-night-2) 0%, var(--hsg-night) 58%);
}
```

1. `background-color: var(--hsg-night)` **declared first, in the same rule.** Elementor's
   lazy-load blanks `background-image` below the fold; a gradient-only section renders
   transparent. Use `background-image:`, never the `background:` shorthand.
2. The `--hsg-night-2 → --hsg-night` ramp, top to bottom: the section gets *darker* as it
   descends, so the page falls into §02's white rather than stepping into it.
3. One blue bloom, anchored behind the left column's heading, ~11% accent. It is
   atmosphere; it never sits behind body copy at a strength that moves the measured
   contrast, and it is the *only* blue fill in the section.

Plus the 48px tick ruler, obtained by adding `.hsg-s01 .hsg-sec__bg` to the existing
`.hsg-s05, .hsg-s09` ruler selector. The ruler is capped at 1200px by `.hsg-sec__bg`,
which is what keeps it behind the content column and off the bleed — leave that cap
alone; §01 has no bleeding image to justify overriding it.

**Tokens.** `.hsg-s01` joins the existing token-block selector list and the existing dark
block. It needs no new colour tokens. A new `--hsg-s01-*` token must be geometry
(`-run`, `-spine-x`, `-gap`) or a structural alpha, and a structural alpha gets a comment
saying it is structure and therefore not held to 3:1 — the pattern `--hsg-s02-rule`
already uses.

**If you do add any colour value**, measure it and write the ratio and the ground into
the comment, as every token in this file already does. Text 4.5:1, 3:1 at 24px+, 3:1 for
UI and graphics. On night, nothing dimmer than `--hsg-on-dark-muted` (`#9aa3bd`) carries
real copy — the mono state words and the index numbers are real copy, so they sit at
`--hsg-c-muted` and no lower.

**Rhythm check.** The grounds become `night, white, tint, white, night, white, tint,
(gated), night, white` — three dark anchors at 01, 05 and 09, evenly spaced three apart.
That is the rhythm the siem-xdr family uses, and it survives the addition. Update the
grounds table in the `HawkSight.css` header; a build that leaves that table stale is not
finished.

---

## 6. Layout and responsive

| Breakpoint | Composition |
|---|---|
| ≥1100px | Two columns, **asymmetric**: `grid-template-columns: minmax(0, .82fr) minmax(0, 1fr)`, `gap: clamp(48px, 6vw, 96px)`. Left column `align-items: start`; legend `align-self: end` |
| 760–1099px | One column. Left block, then the spine, full width. The legend moves **below** the spine, where it reads as a footnote to the six rows rather than a key before them |
| ≤759px | One column at `--hsg-gutter`. Index and name share a line, the body wraps beneath at the rail's inset. Give the index `min-width: 2.25ch; font-variant-numeric: tabular-nums` so it never collapses narrower than its own glyphs |
| ≤420px | Index goes inline-start of the name, rail inset drops to 18px — exactly what `.hsg-rail` already does at this breakpoint |

The section must survive 320px with no horizontal scroll, and the two-line pillar names
(every one of them wraps) must not collide with the next row — row gap
`clamp(28px, 2.6vw, 40px)`, rows `align-items: start`.

---

## 7. Type

Figtree, inherited — `font-family: inherit`, no declaration, no `<link>` change. Weights
**400 / 500 / 600 / 700 only**; never 800 or 900, never an off-scale value.

| Element | Spec |
|---|---|
| Eyebrow | `.hsg-eyebrow` unchanged — mono 12.5px / 600 / `.14em` / uppercase |
| H2 (product name) | `.hsg-h2` unchanged — `clamp(30px, 3.6vw, 48px)` / 700 / 1.08 / `-.02em` |
| Tagline | `clamp(20px, 2.1vw, 28px)` / **500** / 1.25 / `-.01em` / `--hsg-c-heading` / `text-wrap: balance` |
| Lead | `.hsg-lead` unchanged — `var(--hsg-body-size)` / 1.65 / 60ch |
| Pillar index | mono / 12.5px / 600 / `.08em` / tabular-nums / `--hsg-c-muted` |
| Pillar name | **Figtree**, `clamp(16px, 1.35vw, 18px)` / 600 / 1.3 / `-.005em` / `--hsg-c-heading`. Uppercase at `.04em` is permitted here and is the one place it earns its keep — it makes six two-line names scan as labels on an instrument. Pick one treatment and apply it to all six |
| Pillar body | 15.5px / 1.6 / `--hsg-c-body` / `max-width: 46ch` |
| State word | mono / 11.5px / 600 / `.1em` / uppercase / `--hsg-c-muted` |
| Legend rows | mono / 12px / 500 / `--hsg-c-muted`, each row a `.hsg-rail` in its own state |

**Mono is for the eyebrow, the indices, the state words and the legend only** — never a
pillar name, never a body line, never the tagline. That boundary is the house rule, and
it is also what makes the mono mean something when it does appear.

---

## 8. Motion — one orchestrated load, then stillness

All of it reuses classes that exist. No new observer, no JS animation, no new keyframes
unless §8.2 forces one.

### 8.1 The sequence

| t | What |
|---|---|
| 0.08s | Eyebrow (`.hsg-rise--1`) |
| 0.18s | H2 (`.hsg-rise--2`) |
| 0.26s | Tagline (`.hsg-rise--3`) |
| 0.20s | **The spine draws**, top → bottom, `scaleY(0) → none`, 600ms — already in the sheet for `.hsg-rail::before`; the spine is a `.hsg-rail`, so this is free |
| 0.33s + i×0.07s | The six rows, `.hsg-rise--n` with `--i: 0…5` set inline per row |
| last | Lead and legend — the summary arrives after the evidence, not before |

The spine drawing *underneath* rows that have not arrived yet is the whole effect: the
instrument is built, then the readings land on it. Do not stagger the spine per row.

### 8.2 Keyframes

You should need none. If the spine's run-on tail must fade in after the draw completes,
one `@keyframes` is acceptable — name it `hsg-s01-tail`, keep it under 400ms, and comment
why the transition system could not do it.

### 8.3 Hover / focus readout

The one interaction. On `:hover` and `:focus-visible` of a pillar row:

- the row's rail stub goes to full `--hsg-accent` over 180ms;
- a 1px hairline at `--hsg-c-border` extends from the row's text to the right edge of the
  wrap — `transform: scaleX()` from `transform-origin: left`, 240ms `--hsg-ease`;
- the name shifts 2px in the inline direction.

Nothing else moves, nothing scales, nothing glows, no shadow appears — cards on dark
carry no drop shadow and neither does this. Focus outline is never removed:
`2px solid var(--hsg-c-focus)`, `offset: 2px`, which `.hsg-sec a:focus-visible` already
provides.

### 8.4 Reduced motion

Add §01's new animated parts to the existing `@media (prefers-reduced-motion: reduce)`
block — resting state is final, spine drawn at rest, hairline at rest (absent is better
than already-extended), transitions `none`. `arm()` already adds `.is-in` immediately
under `reduced()`, so this is belt-and-braces, not the mechanism.

---

## 9. Accessibility

- `<section id="hsg-s01" aria-labelledby="hsg-s01-title">` comes from `mount()`. The H2
  carries `id="hsg-s01-title"`.
- The pillar list is an `<ol>` — it is ordered, numbered, and the numbers are meaningful
  as an index. Each row is an `<li>` containing one `<a>` wrapping the name, so the link
  text is the pillar name alone, not the body sentence.
- The visual index (`01`…`06`) is `aria-hidden="true"` — the `<ol>` already conveys
  ordinality and a screen reader should not hear "zero one" before every name.
- The state word is **real text** — not a tooltip, not a `title` attribute, not
  pseudo-element content.
- The legend is a `<dl>` or a plain list carrying the three words; never three bare lines
  whose meaning depends on the stroke beside them.
- All decoration stays inside `.hsg-sec__bg`, which `mount()` already marks
  `aria-hidden="true"`.
- Keyboard order runs left column → row 01 → … → row 06. Check it; a grid with `order:`
  or `align-self` games can desynchronise DOM order from visual order.

---

## 10. The JS contract

```js
CONTENT.overview = {
  eyebrow: "Platform",
  title:   "CybrHawk HawkSight",            /* DRAFT — client's wording */
  tagline: "See beyond the firewall.",      /* content doc §09, sentence case */
  lead:    "…",                             /* must contain the category phrase */
  legend: [
    { k: "solid",  w: "Observed" },
    { k: "dashed", w: "Inferred" },
    { k: "dotted", w: "Requires confirmation" }
  ],
  pillars: [
    { n: "01", name: "…", k: "solid", w: "Observed", b: "…", href: "#hsg-s03" }
    /* … six, in the client's order, each with its rail state per §4.2 … */
  ]
};
```

- One builder, `s01()`, placed **above** `s02()` and following its shape exactly: build
  the strings, return the inner HTML, let `mount()` supply the shell. Reuse `head()` if
  the eyebrow/H2/lead triple fits; if the tagline must sit between the H2 and the lead,
  write the three lines inline rather than adding a parameter to `head()` — `head()` is
  shared by nine sections and must not grow a §01-only argument.
- `{ k: "hsg-s01", b: s01 }` goes at the **head** of `SECTIONS`.
- ES5 only. No template literals, no arrow functions, no `const`/`let`, no `Array.from`.
- Every string through `esc()`. Every `href` through `esc()`.
- Mark `title`, the six pillar names and any connective sentence **DRAFT** in the
  `CONTENT` comment. The six bodies are lifted from `HAWKSIGHT-CONTENT.md` §03–§06 — lift
  them, trimmed to one sentence, rather than paraphrasing; the hedges in those sentences
  are the character of this product's copy, not friction to be smoothed away.
- Pillar 02's body must keep "Required to establish actual network paths," or an
  equivalent that still says a person supplies it.

---

## 11. The harness, and the comments that are now lies

Add one container, **first in the DOM**:

```html
<div class="e-con e-con-full hsg-s01"></div>
```

Then rewrite the following, because a build that adds a section and leaves the prose
lying is not finished:

| Where | What is now false |
|---|---|
| `HawkSight.html:157–165` | "§01, the hero — REMOVED … the hsg-s01 container here. The page now opens on §02." The hero is still removed and that record should survive — rewrite it as *the hero was removed and has not returned; §01 is now an overview band, not a hero* — and delete the clause about the container |
| `HawkSight.html`, grounds note | The grounds list and the paragraph enumerating which sections carry the ruler |
| `HawkSight.css` header | The 02–10 grounds table and the sentence naming where the page starts; add `01 Overview — night`, and note the ruler now runs on three grounds |
| `HawkSight.css` header, THE ONE DEVICE | Add §01: "§01 states all six readings at once; §03's legend names them" |
| `HawkSight.js` header | "Builds sections 02–10 into nine empty Elementor containers" → ten, 01–10 |
| `HawkSight.html`, Elementor note | "CSS Classes: hsg-s02 … hsg-s10" → `hsg-s01 … hsg-s10`, and the new container must be the **first** container on the page |

The Google Fonts `<link>` in `HawkSight.html` is **preview-harness only** — it is never
pasted into Elementor and nothing in production loads a font. Do not add to it.

---

## 12. SEO

- The lead must contain **"network security policy and exposure management"** verbatim,
  within the first 100 words of the page body. This is §0.3's unmet requirement and §01
  is where it gets met. Do not also chase "firewall management" — §0.2 is explicit that
  it means vendor device administration and will not convert.
- §01 takes the keyword row the deleted hero vacated: primary **network security policy
  management**, supporting *firewall policy management, HawkSight*. Do not pull terms
  belonging to §04 (`overly permissive rules`, `any-any`), §05 (`KEV`, `PAN-OS CVE`) or
  §06 (`PCI DSS`, `ISO 27001`) into this section — one intent per section, no
  cannibalisation.
- "Enterprise … Platform" from the client's brief line is DRAFT marketing wording. It may
  live in the tagline/lead area but must not displace the category phrase.
- `HawkSight-schema.html` is a separate artefact — check whether its `description` or
  `FAQPage` block should reflect the new opening copy, and report either way.

---

## 13. Decisions to get answered before launch

1. **Pillar copy.** The six names are client-supplied; the six bodies are lifted from the
   whitepaper. Someone must approve that pairing — particularly 02, where the name
   promises topology intelligence and the honest line says topology is an input.
2. **"Enterprise Network Security Policy & Exposure Intelligence Platform."** The content
   doc's category phrase is *network security policy and exposure management*. Two
   near-identical category phrases on one page dilute both. Recommend: the doc's phrase
   in the lead and the client's line nowhere — or the client's line as the tagline's
   subtitle, with the doc's phrase still carried by the lead sentence.
3. **Row order.** The client's order makes the spine read
   solid-dotted-solid-solid-dashed-solid. Grouping observed → inferred → needs-a-person
   would make it argue top to bottom and is the stronger design — but it reorders a
   client list, so it is their call, not the builder's. Ask; default to their order.
4. **Tagline casing** — sentence case per the content doc vs the brief's title case.
5. **Does §01 get a CTA?** The page's only CTA is the §09 band and it is gated off
   (`showCta: false`), so the page currently asks the visitor to do nothing. §01 is the
   obvious second home for one, but that is a content decision, not a design one. Build
   §01 with **no CTA** and raise this as the open question it already is in
   `HawkSight.html`'s "three consequences."

---

## 14. Acceptance checklist

- [ ] Nothing outside `.hsg-s01` changed visually; §02–§10 diff only in comments
- [ ] `hsg-s01` added to the token block, the dark block, the ruler selector and the
      `.e-con-inner` reset — and to **no** selector list it does not belong in
- [ ] Zero per-component dark overrides in the §01 block; the ground is a token swap
- [ ] `background-color` declared before `background-image` in the same rule; the
      `background:` shorthand appears nowhere
- [ ] No new web font; no `font-family` other than `inherit`; no weight outside
      400/500/600/700; no mono on a name, body line or tagline
- [ ] No colour token on `:root`; no hardcoded hex for a ground, text, border or brand
      colour; any new value carries a measured ratio and the ground it was measured on
- [ ] One accent. No amber, no green, no second hue, no purple anywhere
- [ ] Each of the six rows carries its state as a **word** as well as a stroke
- [ ] Topology renders dotted; compliance renders dashed; "compliant" appears nowhere
- [ ] The category phrase is present in the first 100 words
- [ ] Exactly one `<h2>` in §01; no `<h1>`; `headingTag` untouched
- [ ] `<ol>`, real links, index `aria-hidden`, keyboard order matches visual order
- [ ] The load sequence runs once; nothing moves after entry except the hover readout
- [ ] `prefers-reduced-motion`: the resting state is the final state
- [ ] ES5 only; builder idempotent; every string via `esc()`; every string in `CONTENT`
- [ ] 320px: no horizontal scroll, no collision between a two-line name and the next row
- [ ] 200% browser zoom and 400% text-only zoom both survive
- [ ] Every stale comment in §11's table rewritten
