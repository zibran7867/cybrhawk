# Build the ARTEX product page — six sections, one spine

Act as a senior frontend engineer and web designer. Build the ARTEX page for
cybrhawk.com: six sections, hand-written HTML/CSS/JS, no framework, no library.

---

## 1. The job

`Artex/artex.html`, `Artex/artex.css` and `Artex/artex.js` exist and are **empty (0 bytes)**.
This is greenfield — there is nothing to refactor and nothing to preserve.

Build six sections on one page:

| # | Section | What it has to do |
|---|---|---|
| 01 | Hero banner | Headline, product description, product animation, two CTAs |
| 02 | The industry problem | Six reasons point-in-time pentesting no longer holds |
| 03 | Introducing ARTEX | Position ARTEX: AI + pentesting + security intelligence |
| 04 | How ARTEX works | Six-step workflow, 01 Discover → 06 Retest |
| 05 | Testing capabilities | Eight capability areas |
| 06 | Competitive differentiation | Six-row positioning matrix, three columns |

`artex.html` is a **local preview harness**, not a deployed file — the same role
`HawkStrike/HawkStrike.html` plays for its hero. On the live site Elementor
supplies the containers. Open the file with a comment block stating the
Elementor setup (one container per section, Full Width, padding 0, background
none, CSS class `ax-s01` … `ax-s06`), the snippet registration in
`home-page/home-page-snippet.php` → `cybrhawk_ccj_rules()`, and the LiteSpeed
purge step. Follow the comment block at the top of `HawkStrike/HawkStrike.html`
as the template for that.

---

## 2. Verified facts — read before designing

I checked these in the repo; do not re-derive or contradict them.

- **`ax-` is unused.** `hs-` belongs to HawkStrike, `cs-` to services, `ci-`,
  `st-`, `bf-` are taken. Use `ax-` for every class and custom property.
- **ARTEX appears nowhere in the repo.** No existing page, nav entry, stylesheet
  or snippet. The mega-menu in `components/mega-menu/` has no ARTEX item — adding
  one is **out of scope here**, but flag it as a launch dependency.
- **The house palette** (counted across `home-page/home-page.css`,
  `services/service.css`, `siem-xdr/siem-xdr.css`): grounds `#070b18` and
  `#0d1330`; blues `#2b40e0`, `#3b52f6`, `#1d4ed8`, `#0c68ff`, `#0a58d6` (ink),
  `#60a5fa` (on dark); tints `#f3f7ff`, `#eef1ff`, `#f8f9fd`; muted `#9aa3bd`,
  `#5b6883`, `#5b6478`. Invent no new hues.
- **HawkStrike is the adjacent product**, sold as "Automated Pen Testing &
  Security Validation". ARTEX as briefed overlaps it heavily. See §13.1 — a
  positioning question for the client, not something to solve in CSS.
- **The page `<h1>`.** The theme prints the page title as `<h1>` inside
  `.vl_default_breadcrumb`. If ARTEX ships on that template the hero heading is
  an `<h2>`; if it ships as a standalone full-width landing page with the
  breadcrumb band suppressed, the hero heading is the `<h1>`. **Confirm which
  before building** — it sets the heading level for all six sections. Default to
  the breadcrumb template (hero `<h2>`, sections `<h2>`) and say so.

---

## 3. House conventions (non-negotiable)

- **JS:** one IIFE with six builders, `"use strict"`, **ES5 only** — `var`,
  `function`, string concatenation. No arrow functions, template literals,
  `let`/`const`, classes, optional chaining, `Object.assign`. Open with a comment
  block, then a **"Content (edit freely)"** object holding every visible string,
  URL and toggle. Everything reaching HTML goes through `esc()`. Builders are
  **idempotent** (re-running must not double-mount) and wrapped in `try/catch`.
  Mount via a `MutationObserver` that gives up after 10 s — copy the pattern from
  `services/service.js` / `HawkStrike/HawkStrike.js`.
- **CSS:** every rule scoped under its section class. No bare element selectors,
  no global rules, no `!important` without a comment saying why. Tokens declared
  once on a shared `.ax-s01, .ax-s02, …` block. `box-sizing: border-box`,
  `font-family: inherit`. Reset `.e-con-inner` padding/max-width inside each
  container the way the other pages do.
- **Fonts:** load nothing. `font-family: inherit` from the theme. The second
  voice is the house mono stack —
  `ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace`
  with `font-variant-numeric: tabular-nums` — used for the step numerals
  (`01`–`06`), the matrix and nothing else. Never `Barlow Condensed`.
- **Icons:** inline SVG, `viewBox="0 0 24 24"`, `fill="none"`,
  `stroke="currentColor"`, `stroke-width="1.7"`, round caps/joins,
  `aria-hidden="true"`, drawn in one `ICONS` map. No icon fonts, no emoji.
- **Budgets:** CSS ≤ 14 KB, JS ≤ 14 KB unminified, for all six sections
  together. If you reach for a library you have misread the brief.

---

## 4. Content — this is the whole of it

Everything in §4.1 is **client copy: reproduce it word for word.** Everything in
§4.2 is a **note from the client to us** — it describes what to build and must
**never** be rendered onto the page. Keep the two apart in the CONTENT block
(notes go in comments, not in string values).

Where the client supplied no sentence — section 02's heading, section 03's body,
section 05's heading — write a draft, mark it `// DRAFT — client approval` in the
CONTENT block, and list it in §13 so it stays visibly pending. **Invent no
figures, no customer names, no percentages, no competitor names.**

### 4.1 Copy — verbatim

**Hero**

- Eyebrow: `THE NEXT EVOLUTION OF PENETRATION TESTING`
- Headline, two lines: `Think Like an Attacker.` / `Validate Like Never Before.`
- Sub: `AI-powered penetration testing built for the modern enterprise.`
- Primary CTA: `Request a Demo`
- Secondary CTA: `Explore ARTEX`
- Also supplied for this section: `Beyond Traditional Penetration Testing.`
  — see §13.2. This is a second headline and needs a decision, not a guess.

**Section 02 — the six problems**

```
Point-in-time security assessments
Lengthy testing and reporting cycles
Rapidly evolving attack surfaces
Limited real-world exploit validation
Increasing sophistication of AI-enabled adversaries
Gap between vulnerability identification and actual business risk
```

**Section 04 — the six steps** (numeral and name are one string in the source;
split them for layout, keep both words exactly)

```
01 — Discover     Identify assets and potential attack surfaces.
02 — Analyze      Evaluate weaknesses and potential attack paths.
03 — Validate     Perform controlled, authorized security testing.
04 — Prioritize   Determine exploitability and business impact.
05 — Remediate    Deliver actionable findings and remediation guidance.
06 — Retest       Verify the effectiveness of remediation.
```

**Section 05 — the eight capabilities**

```
External Infrastructure      API Security            Attack Path Validation
Internal Networks            Cloud Infrastructure    Continuous Security Testing
Web Applications             Active Directory
```

**Section 06 — the matrix**, four columns, six rows, reproduced exactly:

| Capability | Vulnerability scanning | Traditional pentesting | ARTEX target positioning |
|---|---|---|---|
| Vulnerability discovery | Yes | Yes | Yes |
| AI-driven analysis | Varies | Varies | Core capability |
| Exploit validation | Limited or varies | Yes | Core capability |
| Testing frequency | Recurring | Typically periodic | On-demand or continuous |
| Attack-path intelligence | Varies | Manual or tool-assisted | AI-assisted |
| Remediation validation | Varies | Separate retesting | Integrated workflow |

Disclaimer, rendered **visibly on the page**, inside the same section, as a
`<p class="ax-s06__note">` immediately after the table — not a tooltip, not a
footnote marker, not hidden behind a toggle:

```
This is a proposed positioning matrix, not yet a verified product comparison.
```

### 4.2 Notes from the client — build-time only, never rendered

- "Introduce ARTEX with a powerful headline, short product description, product
  animation and two calls to action."
- "Explain why traditional penetration testing needs to evolve."
- "Position ARTEX as a new approach to offensive security that brings together
  artificial intelligence, penetration testing and actionable security
  intelligence."
- "The proposed workflow below should be validated with engineering."
- "Publish only the capabilities currently supported by ARTEX."
- "We should clearly explain where ARTEX fits in the market."

The last two are **gates**, not decoration. Section 05 ships behind a
`CONTENT.capabilities[].supported` flag, default `false`, and unsupported items
are **not rendered at all** — no "coming soon" pill, no greyed-out card. Section
04's note means the six steps are provisional; keep them in one array so a
wording change from engineering is a one-line edit.

---

## 5. Design direction: **the attack path**

The page family — SIEM Cloud / NDR / XDR / Services / HawkStrike — speaks in dark
engineering consoles: hairline grids, mono eyebrows, one blue, no ornament. ARTEX
continues that, and adds **one device of its own that no other page in the family
has**:

> **A single continuous 1px path runs down the whole page**, entering at the
> bottom of the hero and exiting at the top of the matrix. It is the attack path.
> It is drawn in `--ax-muted` at 30% where the page describes the old way, and in
> the accent where ARTEX acts. In section 02 it is **broken** — six dashed
> segments with visible gaps, one per problem. In section 04 it is **whole** — one
> unbroken line threading the six steps, each node a 9px square rotated 45°
> sitting on the line. With the text removed, the page still makes its argument.

That is the signature detail. **Keep it to this one.** No radar sweeps, no
glowing shields, no terminal typewriter, no particle canvas, no glassmorphism, no
animated gradient mesh, no counting-up statistics, no three-icon feature row.

**Ground:** `#070b18 → #0d1330` at 180deg across the hero and section 02; section
03 is the one light band (`#f3f7ff`) so the positioning statement lands as a page
break; 04, 05 and 06 return to dark. Faint vertical hairlines, 1px
`rgba(255,255,255,.05)` at 48px pitch, every fourth at `.08`, behind the copy
column only. One soft blue radial `rgba(12,104,255,.20)` behind the hero
animation's top-left corner. All decoration sits in an `aria-hidden` layer with
`pointer-events: none`.

**Tokens**, declared once (reuse the family's blue, invent nothing):

```css
--ax-bg:#070b18; --ax-bg-2:#0d1330; --ax-bg-light:#f3f7ff;
--ax-accent:#0c68ff; --ax-accent-ink:#0a58d6; --ax-accent-on-dark:#60a5fa;
--ax-accent-soft:rgba(12,104,255,.14);
--ax-heading:#ffffff; --ax-text:#aeb8d2; --ax-muted:#6f7da6;
--ax-border:rgba(120,150,255,.16);
--ax-ease:cubic-bezier(.22,1,.36,1); --ax-gutter:24px;
```

Blue means exactly one thing on this page: **ARTEX, or something ARTEX
validated.** Never use it for the "others" columns in section 06, never for the
problems in section 02. No amber, no green, no second accent — "Yes" in the
matrix is not green and "Varies" is not amber.

**Typography** — the family is fixed, so character comes from scale and weight:
eyebrow mono 12.5px / 600 / uppercase / `letter-spacing:.14em`, preceded by a 5px
accent dot on a 1px rule. Section headings `clamp(30px, 3.6vw, 48px)` / 700 /
`line-height:1.08` / `letter-spacing:-.02em`. Hero headline
`clamp(34px, 4.4vw, 58px)`, line two in the accent. Body
`clamp(16px, 1.2vw, 18px)` / `line-height:1.65` / `--ax-text`, max 60ch,
`text-wrap: pretty`. Step numerals mono, `clamp(28px, 3.2vw, 44px)`, weight 600,
tabular, at 22% opacity until the step is in view.

---

## 6. Section specs

**01 Hero** — asymmetric 5/7 at ≥1100px: copy left, product animation right in a
framed stage with `aspect-ratio: 16/9`, 1px `--ax-border`, 14px radius,
`box-shadow: 0 30px 80px -40px rgba(0,0,0,.9)`, and a 34px mono title bar reading
`artex / console`. The animation asset **does not exist yet** (§13.3): build the
stage so it renders correctly from a poster image alone, declare the aspect ratio
so it contributes zero CLS, and keep the source list in CONTENT so adding the
file later is one edit. Two CTAs: `Request a Demo` →
`https://cybrhawk.com/request-for-demo/`, `Explore ARTEX` → in-page anchor to
`#ax-s03`.

**02 The industry problem** — the six items on the **broken** path, as a vertical
rail at ≥768px and a stacked list below. Each item is a dashed segment, a small
open-circle node (not a cross, not a warning triangle) and one line of copy.
Nothing is a card. The gaps between segments are the point — size them so they
read as absence, ~18px.

**03 Introducing ARTEX** — the one light band, and the quietest section on the
page. A single centred statement at `clamp(24px, 2.6vw, 34px)`, max 24 words,
with "artificial intelligence", "penetration testing" and "actionable security
intelligence" each on their own line, joined by a hairline bracket drawn in the
accent that converges to one point. Copy is a DRAFT (§13.4).

**04 How ARTEX works** — the page's spine, and the only place the path runs
unbroken. Six steps: numeral, name, sentence. At ≥1100px lay them along a
horizontal path in two rows of three, the line turning at the row break; below
that, vertical. The node nearest the viewport centre takes the accent; the rest
stay `--ax-muted`. Carry the client's validation caveat in the code as a comment,
**not** on the page.

**05 Testing capabilities** — eight items, but only those flagged `supported`.
Not a card grid: a dense two-column (desktop: four-column) list where each item is
a mono label on a hairline rule, the rule filling to the accent on hover and
focus. If fewer than eight ship, the layout must not leave a hole — use
`auto-fit` so it reflows.

**06 Competitive differentiation** — a real `<table>` with `<caption>` (visually
hidden is fine), `<thead>`, and `scope="col"` / `scope="row"`. Not a cookie-cutter
comparison table: the two "others" columns are set in `--ax-muted` at normal
weight with no borders of their own, while the ARTEX column sits on a 2px accent
left rail over an `--ax-accent-soft` ground that bleeds to the table's top and
bottom edges — the "vs" reads at a glance without a single checkmark icon. No
green ticks, no red crosses, no "winner" badge. On phones the table becomes six
stacked blocks, one per capability, each repeating the three column labels — do
this with real markup (`data-label` + `::before`), not by hiding the header.
Render the disclaimer from §4.1 directly beneath it.

---

## 7. Markup contract

```html
<section class="ax-s04" id="ax-s04" aria-labelledby="ax-s04-title">
  <div class="ax-s04__bg" aria-hidden="true"></div>
  <div class="ax-wrap">
    <p class="ax-eyebrow">…</p>
    <h2 class="ax-h2" id="ax-s04-title">…</h2>
    <ol class="ax-steps">
      <li class="ax-step">
        <span class="ax-step__num" aria-hidden="true">01</span>
        <h3 class="ax-step__name">Discover</h3>
        <p class="ax-step__body">Identify assets and potential attack surfaces.</p>
      </li>
      …
    </ol>
  </div>
</section>
```

Every section follows that shape: `<section>` with `id` and `aria-labelledby`, one
`aria-hidden` background layer, one `.ax-wrap` (max-width 1200px, gutter
`--ax-gutter`). Section 04 is an `<ol>` because the steps are ordered; 02 and 05
are `<ul>`; 06 is a `<table>`. The numeral is `aria-hidden` because the `<ol>`
already conveys order to a screen reader — do not make it read "zero one".

---

## 8. Motion

One entrance per section, armed by a single shared `IntersectionObserver` that
adds `.is-in` to the section. **No-JS safe:** the resting style *is* the final
state, keyframes use `from` only, and `.is-armed` — added by JS before observing —
is what hides things. If JS never runs, nothing is ever hidden.

All rises 16px, 0.7 s, on `--ax-ease`, one curve for the whole page. Stagger
within a section: eyebrow 0 ms · heading 80 ms · body 180 ms · items cascade
70 ms apart from 260 ms. The path draws itself left-to-right (04) or top-to-bottom
(02) over 600 ms, via `stroke-dashoffset` on an inline SVG or `transform:
scaleX()` on a 1px div — either is fine, pick one and use it in both sections.

After entry the page is still. No idle animation, no parallax, no scroll-linked
scrubbing. `@media (prefers-reduced-motion: reduce)` → everything at final state
immediately, path drawn, no transitions on hover beyond colour.

---

## 9. Responsive — 320px to 1440px+

| Breakpoint | Layout |
|---|---|
| ≥1200px | Hero 5/7; steps 2 rows × 3; capabilities 4 columns; matrix full table |
| 1024–1199px | Hero 6/6; steps 2 × 3; capabilities 3 columns |
| 768–1023px | Hero stacked, animation first; steps vertical path; capabilities 2 columns; matrix scrolls inside its own container with a visible shadow hint |
| ≤767px | All stacked; problem rail vertical; matrix → stacked blocks (§6) |
| ≤420px | Gutter 16px; numerals clamp down; path rail drops to a 2px left edge |

Gutter 24px → 22px ≤980px → 18px ≤520px → 16px ≤420px. **No horizontal page
scroll at any width** — the matrix scrolls inside its own wrapper, never the page.
Test at **360, 768, 1024, 1440**.

---

## 10. Accessibility

- Contrast AA everywhere: `--ax-text` on `--ax-bg`; `--ax-muted` for mono labels
  only at ≥12.5px/600; `--ax-accent-on-dark` (`#60a5fa`) for any blue **text** on
  the dark ground — `#0c68ff` is **not** AA on `#070b18`, so use it for rules,
  nodes and fills only. On the light band in section 03, blue text is
  `--ax-accent-ink`.
- Focus-visible ring ≥2px in `--ax-accent-on-dark` with a 2px offset, visible on
  both grounds. Never remove outlines.
- Tap targets ≥44px, including the capability rows and both CTAs.
- The decorative path layer is `aria-hidden` and `pointer-events: none`.
- The matrix is a real table and survives a screen-reader read-through in row
  order; the disclaimer is in the DOM after it, not in a `title` attribute.
- Heading order unbroken: one `<h1>` per page (see §2), `<h2>` per section,
  `<h3>` per step. Don't skip a level for size — use a class.

---

## 11. Performance

No web fonts, no library, no icon font. Inline SVG only. The hero poster is
preloaded with `fetchpriority="high"`, following `home-page/preload-css-js.php`;
everything below the fold is `loading="lazy"` / `decoding="async"`. The observers
are one per page, not one per element. CSS and JS ship as two snippets registered
for the ARTEX page ID in `cybrhawk_ccj_rules()`.

---

## 12. Deliverables

1. `Artex/artex.html` — preview harness with the Elementor setup comment block.
2. `Artex/artex.css` — all six sections, scoped, tokens declared once.
3. `Artex/artex.js` — ES5 IIFE, CONTENT block, `esc()`, idempotent builders,
   `MutationObserver` mount, one shared `IntersectionObserver`.
4. A short note covering: the spine concept, where the path breaks and where it
   heals, how section 03's light band is seamed against the dark bands either
   side of it, and which strings are drafts.
5. The final unminified CSS and JS byte sizes, reported against the §3 budgets.
6. The §13 list, answered or still open — do not close an item by guessing.

---

## 13. Decisions and flags for the client — raise these, don't silently resolve them

1. **ARTEX overlaps HawkStrike.** The repo already sells HawkStrike as "Automated
   Pen Testing & Security Validation", and this brief describes ARTEX as
   AI-powered penetration testing with exploit validation and continuous testing.
   Section 06 compares ARTEX to "Traditional pentesting" but not to CybrHawk's own
   product — which is the comparison a visitor who has seen both pages will
   actually make. Is ARTEX the successor to HawkStrike, a tier above it, or the
   engine inside it? **This is the biggest open question on the page** and it
   rewrites section 03. Client's call.
2. **Two hero headlines were supplied.** The banner block gives "Think Like an
   Attacker. / Validate Like Never Before." while Section 01 is titled "Beyond
   Traditional Penetration Testing." I am reading the first as the headline and
   the second as the brief's label for the section, and building it that way — but
   if "Beyond Traditional Penetration Testing." is meant to appear as copy, say
   where. It has not been dropped; it sits in CONTENT, unused, with a comment.
3. **The product animation does not exist.** Section 01 calls for one and no asset
   was supplied. The stage is built to work from a poster alone. Needed: the file
   (WebM + MP4 + poster, 16:9), or a decision to ship a static frame. Until then
   the hero's brightest element is a placeholder.
4. **Sections 02, 03 and 05 have no headings, and 03 has no body copy.** The client
   supplied bullets and an instruction, not sentences. These are drafted, each
   marked `// DRAFT — client approval` in CONTENT, and must be approved before
   launch. Draft copy on a live product page is a liability.
5. **"Publish only the capabilities currently supported by ARTEX."** Eight are
   listed; the client has not said which are live. Everything ships behind a
   `supported: false` default, so **the section renders empty until someone sets
   the flags**. Who confirms, and by when?
6. **"The proposed workflow below should be validated with engineering."** The six
   steps are unvalidated. They live in one array for a cheap edit, but the page
   should not go live describing a workflow engineering has not signed off.
7. **The matrix is explicitly not verified** — the client's own words. It ships
   with the disclaimer visible and no competitor named, which is the defensible
   version. Two rows still read "Varies" in both non-ARTEX columns, which tells a
   reader very little; consider whether they earn their place. Also note that
   "Yes / Yes / Yes" on row one concedes parity in the first thing a reader sees —
   deliberate, or should the matrix lead with "AI-driven analysis"?
8. **No nav entry, no page ID, no URL slug.** ARTEX is absent from the mega-menu
   and from `cybrhawk_ccj_rules()`. Both are launch dependencies outside this
   build; the page ID is needed before the snippets can be registered.
