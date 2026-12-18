# cybrHawk — Typography, Colour & Background Standard

> **Read this before writing or editing any HTML, CSS or JS in this repository.**
> Every line reference below was read out of the working tree, not inferred.
> If a task contradicts this file, say so before building it.

**Canonical reference:** the **SIEM XDR** page. [siem-xdr.css](../siem-xdr/siem-xdr.css) —
its file header ([:1-39](../siem-xdr/siem-xdr.css#L1-L39)), its token block
([:42-150](../siem-xdr/siem-xdr.css#L42-L150)) and the `.xd-section` /
`.xd-section--dark` rules that follow ([:125-177](../siem-xdr/siem-xdr.css#L125-L177))
are the implementation every new page copies. Read the header comment, not only
the values: it records *why* the palette is shaped the way it is.

**Map of this file.** §§1–4 typography · §§5–9 colour and backgrounds ·
§10 hard rules (type 1–9, colour 10–21) · §11 deviations · §12 checklist ·
§13 self-audit · §14 summary.

---

## 1. The weight scale

**Figtree is the font of this site.** The loaded range is **400–700**.

| Weight | Name | Used for | Seen at |
|---|---|---|---|
| 400 | Regular | Body copy, paragraphs, list items, table cells. Rarely written — text inherits it. | [artex.css:438](../Artex/artex.css#L438), [HawkStrike.css:353](../HawkStrike/HawkStrike.css#L353) |
| 500 | Medium | Labels, captions, secondary nav, muted meta text | [mega-menu.css:19](../components/mega-menu/mega-menu.css#L19), [hawk-int.css:3024](../HawkINT/hawk-int.css#L3024) |
| 600 | SemiBold | Card titles, buttons, link lists, chips, small headings | [HawkSight.css:198](../HawkSight/HawkSight.css#L198), [artex.css:176](../Artex/artex.css#L176) |
| 700 | Bold | H1 / H2 / H3, stat numbers, emphasis | [second-section.css:54](../enterprise-operations-intelligence/seconn-section/second-section.css#L54), [mega-menu.css:137](../components/mega-menu/mega-menu.css#L137) |

Repo-wide census of `font-weight` in `.css` / `.html` / `.js`:

```
  8 × 400     63 × 500    207 × 600    252 × 700
  1 × 650 ← off-scale     14 × 800 ← see §4 and §11     1 × 900 ← see §4
```

**Never `font-weight: 800` or `900` on Figtree**, and never a value off the
100-step scale. Figtree is loaded only to 700. Anything heavier does not exist in
the face, so the browser either synthesises a smeared fake-bold or drops to
Helvetica — the heading then renders in a different typeface than the rest of the
page. If a heading needs more presence use **700 with tighter tracking**
(`letter-spacing: -0.02em`), not 800. The only legitimate 800/900 in this repo is
on Barlow Condensed (§4).

---

## 2. The inherit mechanism — how Figtree actually reaches a page

These pages are **Elementor / WordPress sections**, not standalone documents. The
live theme already loads Figtree and sets it on `<body>`.

**Therefore page CSS declares no `font-family` for text. It inherits.** There are
two shapes of this in the repo; both are correct, pick the one that matches the page.

### Pattern A — scoped `:where()` element reset (the section/shell pages)

Used by `services`, `udc`, `siem-cloud`, `siem-ndr`, `siem-xdr`, `incident-response`.
Copy this, swapping the prefix:

```css
/* Reset the theme's element styles inside this section only. :where() adds no
   weight, so this sits at (0,2,0): above any element or kit rule, below every
   component rule that follows it. font-family: inherit is deliberate — the
   theme's Figtree reaches the page through it, and no web font is loaded here. */
.xx-section .xx-shell :where(h1, h2, h3, p, ul, ol, li, figure, strong, article) {
  margin: 0;
  padding: 0;
  font-family: inherit;
}
```

Reference implementations:
[service.css:184-187](../services/service.css#L184-L187) · [udc.css:104-108](../udc/udc.css#L104-L108) ·
[siem-cloud.css:180-183](../siem-cloud/siem-cloud.css#L180-L183) · [siem-ndr.css:174-177](../siem-ndr/siem-ndr.css#L174-L177) ·
[siem-xdr.css:183-186](../siem-xdr/siem-xdr.css#L183-L186) · [incident-response.css:181-184](../incident-response/incident-response.css#L181-L184)

### Pattern B — `inherit` on the section root (the product pages)

Used by `HawkSight`, `HawkStrike`, `Artex`. The section root carries it and
everything below inherits normally:

```css
.xx-sec {
  position: relative;
  display: block;
  background-color: var(--xx-bg);   /* Elementor blanks lazy backgrounds */
  color: var(--xx-text);
  font-family: inherit;             /* no web font is loaded by this page */
}
```

Reference implementations:
[HawkSight.css:118](../HawkSight/HawkSight.css#L118) · [HawkStrike.css:69](../HawkStrike/HawkStrike.css#L69) ·
[artex.css:80](../Artex/artex.css#L80)

`font-family: inherit` must stay. It is what makes a section match the rest of the
site, and it means a theme font swap carries these pages along automatically.

### The Google Fonts `<link>` is preview-harness only

The `<link>` to `fonts.googleapis.com` and the `body { font-family: "Figtree" }`
rule live **only in the standalone preview `.html`**, so the file looks right when
opened directly in a browser. They are **never** pasted into Elementor — the live
site already loads Figtree, and a second request is waste.

```html
<!-- Preview harness only. The live site already loads Figtree; this block and
     the body rule below are NOT pasted into Elementor. -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap">
<style>
  /* Preview only. None of the page's styles belong here. */
  body { margin: 0; font-family: "Figtree", sans-serif; }
</style>
```

[service.html:76-82](../services/service.html#L76-L82) · [siem-xdr.html:71-77](../siem-xdr/siem-xdr.html#L71-L77) ·
[siem-ndr.html:75-81](../siem-ndr/siem-ndr.html#L75-L81) · [siem-cloud.html:73-79](../siem-cloud/siem-cloud.html#L73-L79) ·
[incident-response.html:83-89](../incident-response/incident-response.html#L83-L89) ·
[HawkStrike.html:170-176](../HawkStrike/HawkStrike.html#L170-L176) · [HawkSight.html:315-323](../HawkSight/HawkSight.html#L315-L323) ·
[artex.html:107-113](../Artex/artex.html#L107-L113) · [udc.html:63-69](../udc/udc.html#L63-L69)

The clearest version of the comment is at [HawkSight.html:320-322](../HawkSight/HawkSight.html#L320-L322) — copy that wording.

**Nothing in the production WordPress snippets loads a font.** [preload-css-js.php](../home-page/preload-css-js.php)
enqueues Elementor header/footer CSS and preloads hero images only — confirmed, no font request.

---

## 3. The second voice: monospace

Mono is the "machine record" voice. On every page except one it is a **system
stack — nothing is fetched**:

```css
--xx-mono: ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;
```

**Allowed only for:** eyebrows, chips and tags, index numbers (`01`, `02`),
timestamps and durations (`00:00`, `24/7`), metric and KPI digits, status labels,
code and log-like strings, axis / dial labels.

**Never for:** headings, body paragraphs, buttons, link text.

For figures in a column add `font-variant-numeric: tabular-nums;`. Twelve files
already do this — [HawkStrike.css](../HawkStrike/HawkStrike.css) (9 uses) and
[HawkSight.css](../HawkSight/HawkSight.css) (8) are the models;
[HawkSight.css:200](../HawkSight/HawkSight.css#L200) is a good one-liner.

### Per-page token table

| Page / folder | Token | Declared at | Scoped under |
|---|---|---|---|
| `siem-cloud/` | `--sc-mono` | [siem-cloud.css:80](../siem-cloud/siem-cloud.css#L80) | `.sc-section` ([:39](../siem-cloud/siem-cloud.css#L39)) |
| `siem-ndr/` | `--nd-mono` | [siem-ndr.css:85](../siem-ndr/siem-ndr.css#L85) | `.nd-section` ([:41](../siem-ndr/siem-ndr.css#L41)) |
| `siem-xdr/` | `--xd-mono` | [siem-xdr.css:86](../siem-xdr/siem-xdr.css#L86) | `.xd-section` ([:42](../siem-xdr/siem-xdr.css#L42)) |
| `incident-response/` | `--ir-mono` | [incident-response.css:90](../incident-response/incident-response.css#L90) | `.ir-section, .ir-callbar` ([:41-42](../incident-response/incident-response.css#L41-L42)) |
| `HawkSight/` | `--hsg-mono` | [HawkSight.css:91](../HawkSight/HawkSight.css#L91) | `.hsg-s02…s10` ([:57-58](../HawkSight/HawkSight.css#L57-L58)) |
| `HawkStrike/` | `--hs-mono` | [HawkStrike.css:56](../HawkStrike/HawkStrike.css#L56) | `.hs-hero` ([:35](../HawkStrike/HawkStrike.css#L35)) |
| `Artex/` | `--ax-mono` | [artex.css:68](../Artex/artex.css#L68) | `.ax-s02…s06` ([:52](../Artex/artex.css#L52)) |
| `HawkINT/` | `--hk-font`, `--hk-mono` | [hawk-int.css:82-83](../HawkINT/hawk-int.css#L82-L83) | `:root` ([:37](../HawkINT/hawk-int.css#L37)) — ⚠ **two defects, §11** |
| `home-page-popup/` | `--cybrhawk-mono` | [home-page-popup.css:32](../home-page-popup/home-page-popup.css#L32) | `.cybrhawk-pop-portal` ([:18](../home-page-popup/home-page-popup.css#L18)) — ⚠ **downloads a font, §11** |
| `services/`, `udc/` | *(none)* | — | These pages ship with no mono token at all. |
| `components/*` | *(none)* | — | Mega-menu, sticky-nav and footer-badges declare **no `font-family` at all** — pure inherit. Keep it that way. |

Three places inline a mono stack instead of using a token — see §11.

A new page needing mono adds a token with its own prefix, scoped to its own root
class, using the exact stack above.

---

## 4. The third voice: Barlow Condensed (lead-capture surfaces only)

A condensed display face used **only** by the forms and report modals, and
**injected by JS at runtime**, never by a `<link>` in the page head:

| Surface | Token | Declared at | Loader |
|---|---|---|---|
| `home-page-popup/` | `--cybrhawk-display` | [home-page-popup.css:31](../home-page-popup/home-page-popup.css#L31) | [home-page-popup.js:82](../home-page-popup/home-page-popup.js#L82) |
| `home-page-download-report/` | `--rf-display` | [home-page-download-report.css:16](../home-page-download-report/home-page-download-report.css#L16) | [home-page-download-report.js:62](../home-page-download-report/home-page-download-report.js#L62) |
| `…/gigaom-brief-page/` | `--bf-display` | [gigaom-brief-page.css:28](../home-page-download-report/gigaom-brief-page/gigaom-brief-page.css#L28) | [gigaom-brief-page.js:68](../home-page-download-report/gigaom-brief-page/gigaom-brief-page.js#L68) |
| `…/gigaom-brief-model/` | `--gm-display` | [gigaom-brief-model.css:24](../home-page-download-report/gigaom-brief-model/gigaom-brief-model.css#L24) | [gigaom-brief-model.js:126](../home-page-download-report/gigaom-brief-model/gigaom-brief-model.js#L126) |

All four declare the identical stack:

```css
--xx-display: "Barlow Condensed", "Oswald", "Arial Narrow", sans-serif;
```

The loaded axis is exactly `ital,wght@0,600;0,700;0,800;1,700;1,800;1,900` —
upright 600/700/800, italic 700/800/900. So `font-weight: 800` and `900` are
legitimate **on this token only**, and italic exists only at 700 and up.

Every `loadFont()` guards against double injection by checking for an existing
`<link>` id — keep the guard. [gigaom-brief-model.js:126-129](../home-page-download-report/gigaom-brief-model/gigaom-brief-model.js#L126-L129)
is the strictest, checking all three sibling ids.

**Do not introduce Barlow Condensed on any other page.** Product and service pages
use Figtree plus mono, nothing else.

---

## 5. Colour-token architecture — two layers, one prefix

Colour on this site is **two layers deep**. Both live in one block on the page's
own root class; neither ever touches `:root`.

### Layer 1 — raw palette tokens: `--xx-<name>`

A fixed colour value with a measured contrast ratio written beside it. A raw
token answers *"what colour is this?"* and nothing else. It is never read directly
by a shared primitive.

[siem-xdr.css:44-94](../siem-xdr/siem-xdr.css#L44-L94) is the reference. It falls
into four groups:

**Brand** — [:46-51](../siem-xdr/siem-xdr.css#L46-L51)

```css
--xd-accent: #0c68ff;        /* fills, buttons: 4.7:1 on white; white on it 4.7:1 */
--xd-accent-hover: #0a58d6;  /* white on it 6.2:1 */
--xd-accent-ink: #0a58d6;    /* blue AS TEXT on light grounds: 6.2:1 on white, 5.8:1 on the tint, 5.5:1 on accent-soft */
--xd-accent-soft: #eaf2ff;
--xd-accent-wash: #f5f8ff;   /* accent-soft at 50% on white: the 04 cell hover; text on it 5.6:1 */
--xd-accent-line: #bcd4ff;   /* light blue hairlines, chip borders and the hub orbit; decoration only */
--xd-accent-on-dark: #6ea8ff;/* blue AS TEXT on dark: 8.1:1 on #070b18, 7.6:1 on #0d1330, 7.1:1 on the console */
```

**Semantic** — [:53-62](../siem-xdr/siem-xdr.css#L53-L62): `--xd-risk` / `-ink` /
`-on-dark`, and `--xd-event` / `--xd-event-on-dark`.

**Neutrals** — [:64-79](../siem-xdr/siem-xdr.css#L64-L79): headings, body, the
three night grounds, the on-dark ramp, the two light grounds, two borders, a rule.

**Ground decoration** — [:93-94](../siem-xdr/siem-xdr.css#L93-L94): the tick
gridlines (§6).

### Why `-ink` and `-on-dark` exist separately from the fill

One blue cannot do three jobs. `#0c68ff` is 4.7:1 on white — enough for a *fill*
you put white text on, and enough for a graphic (3:1), but it is the same 4.7:1 as
**text** and that is only barely over the 4.5:1 line, with nothing left once it
sits on the tint. So the file splits the hue by **where the colour is painted**:

| Suffix | Means | Example |
|---|---|---|
| *(none)* | the colour **as a fill, stroke or graphic** on a light ground | `--xd-accent: #0c68ff` on a button, the 2px rail |
| `-hover` | the fill's pressed/hover state | `--xd-accent-hover: #0a58d6` |
| `-ink` | the same hue **as text on a light ground**, darkened until it clears 4.5:1 with margin | `--xd-accent-ink: #0a58d6` (6.2:1 on white) |
| `-soft` / `-wash` | the hue as a **tinted fill** behind text | `--xd-accent-soft: #eaf2ff` |
| `-line` | the hue as a **hairline**; decoration only, exempt from 3:1 | `--xd-accent-line: #bcd4ff` |
| `-on-dark` | the same hue **as text or a graphic on a night ground**, lightened | `--xd-accent-on-dark: #6ea8ff` (8.1:1 on `#070b18`) |

The same split runs through the semantic ramp: `--xd-risk: #f2a516` is the fill
and ring, `--xd-risk-ink: #9a5b00` is the amber *as text on white* (5.4:1), and
`--xd-risk-on-dark: #ffc24d` is the amber *as text on night* (12.2:1). XDR declares
`--xd-risk-ink` even though nothing uses it — the comment at
[:55](../siem-xdr/siem-xdr.css#L55) says so explicitly ("declared for
completeness; no amber sits on a light ground"). Keep that habit: a hue that
exists gets all three variants, so the next person does not reach for the fill
when they need text.

### Layer 2 — role tokens: `--xx-c-<role>`

A role token answers *"what is this colour **for**?"* It points at a raw token and
is the **only** thing shared primitives read. Light values are the default;
`.xx-section--dark` re-points the same names.

[siem-xdr.css:114-123](../siem-xdr/siem-xdr.css#L114-L123):

```css
/* Roles: what the shared primitives actually paint with. Light by
   default; .xd-section--dark swaps them. */
--xd-c-heading: var(--xd-heading);
--xd-c-body: var(--xd-text);
--xd-c-eyebrow: var(--xd-heading);
--xd-c-border: var(--xd-border);
--xd-c-accent: var(--xd-accent-ink);       /* [[accent]] runs in titles */
--xd-c-blue: var(--xd-accent);             /* the eyebrow stitch's joined dot */
--xd-c-event: var(--xd-event);             /* the eyebrow stitch's open rings */
--xd-c-focus: rgba(12, 104, 255, 0.45);
```

This is what makes a dark section cost one rule instead of fifty overrides: the
eyebrow, the title, the lead, the card border and the focus ring all read
`--xd-c-*`, so flipping the ground flips all of them at once (§6).

### Naming convention

- **`--xx-<name>`** — raw palette. `xx` is the page prefix, two to three letters.
- **`--xx-c-<role>`** — role layer. The `c` is literal and is what makes a
  swappable token visible at a glance in a rule.
- One prefix per page, used by every token in that page's folder. Check §9 before
  choosing one — `--ir-*` and `--uc-*` are each already taken twice (D22).

### Starter block for a new page

Replace `xx` with the page prefix and `.xx-section` with the page's root class
everywhere. Every ratio is a *placeholder you must re-measure* if you change the
value next to it.

```css
.xx-section {
  /* Tweak to rebrand */
  /* Brand: buttons, links, title accents, every CTA */
  --xx-accent: #0c68ff;                      /* fills, buttons: 4.7:1 on white; white on it 4.7:1 */
  --xx-accent-hover: #0a58d6;                /* white on it 6.2:1 */
  --xx-accent-ink: #0a58d6;                  /* blue AS TEXT on light grounds: 6.2:1 on white, 5.8:1 on the tint */
  --xx-accent-soft: #eaf2ff;                 /* chip and badge fills */
  --xx-accent-line: #bcd4ff;                 /* hairlines; decoration only */
  --xx-accent-on-dark: #6ea8ff;              /* blue AS TEXT on dark: 8.1:1 on #070b18, 7.6:1 on #0d1330 */

  /* Neutrals — shared with SIEM Cloud, SIEM NDR and SIEM XDR. Do not drift. */
  --xx-heading: #0d1330;                     /* 18.2:1 on white, 17.1:1 on the tint */
  --xx-text: #5b6478;                        /* body grey: 5.9:1 on white, 5.6:1 on the tint */
  --xx-night: #070b18;
  --xx-night-2: #0d1330;
  --xx-on-dark: #ffffff;
  --xx-on-dark-body: #c3cadb;                /* 12.0:1 on #070b18, 11.1:1 on #0d1330 */
  --xx-on-dark-muted: #9aa3bd;               /* 7.8:1 on #070b18, 7.2:1 on #0d1330. Nothing dimmer for real copy on dark */
  --xx-bg: #ffffff;
  --xx-bg-tint: #f6f8fc;
  --xx-border: #e6eaf2;
  --xx-border-dark: rgba(255, 255, 255, 0.10);
  --xx-rule: #edf0f6;

  /* The dark grounds' tick gridlines: 1px every 48px, every fourth brighter. */
  --xx-tick: rgba(255, 255, 255, 0.05);
  --xx-tick-major: rgba(255, 255, 255, 0.08);

  /* Roles: what the shared primitives paint with. Light by default. */
  --xx-c-heading: var(--xx-heading);
  --xx-c-body: var(--xx-text);
  --xx-c-eyebrow: var(--xx-heading);
  --xx-c-border: var(--xx-border);
  --xx-c-accent: var(--xx-accent-ink);
  --xx-c-blue: var(--xx-accent);
  --xx-c-focus: rgba(12, 104, 255, 0.45);
}

.xx-section {
  position: relative;
  background-color: var(--xx-bg);
}

/* Dark grounds. Cards on them are translucent with a hairline and no
   drop shadow. */
.xx-section.xx-section--dark {
  --xx-c-heading: var(--xx-on-dark);
  --xx-c-body: var(--xx-on-dark-body);
  --xx-c-eyebrow: var(--xx-on-dark-body);
  --xx-c-border: var(--xx-border-dark);
  --xx-c-accent: var(--xx-accent-on-dark);
  --xx-c-blue: var(--xx-accent-on-dark);
  --xx-c-focus: rgba(110, 168, 255, 0.7);
  background-color: var(--xx-night);
}

/* The site's Additional CSS gives every .e-con-inner 0.5% side padding
   and no max-width; both are reset so the shell alone sets the measure. */
.xx-section.e-con > .e-con-inner {
  width: 100%;
  max-width: none;
  padding-left: 0;
  padding-right: 0;
}
```

A page that needs a second or third semantic hue adds it as a raw triple plus one
role token — SIEM Cloud does exactly this for posture / identity / threat
([siem-cloud.css:50-56](../siem-cloud/siem-cloud.css#L50-L56),
[:111-113](../siem-cloud/siem-cloud.css#L111-L113),
[:134-136](../siem-cloud/siem-cloud.css#L134-L136)).

---

## 6. Light and dark grounds

### How `.xx-section--dark` works

One rule, two jobs: **re-point the role tokens** and **set the ground**.
[siem-xdr.css:130-142](../siem-xdr/siem-xdr.css#L130-L142):

```css
/* Dark grounds (01, 03, 05, 08; the hero paints its own gradient). Cards on
   them are translucent with a hairline and no drop shadow. */
.xd-section.xd-section--dark {
  --xd-c-heading: var(--xd-on-dark);
  --xd-c-body: var(--xd-on-dark-body);
  --xd-c-eyebrow: var(--xd-on-dark-body);
  --xd-c-border: var(--xd-border-dark);
  --xd-c-accent: var(--xd-accent-on-dark);
  --xd-c-blue: var(--xd-accent-on-dark);
  --xd-c-event: var(--xd-event-on-dark);
  --xd-c-focus: rgba(110, 168, 255, 0.7);
  background-color: var(--xd-night);
}
```

No component rule below it mentions a ground. That is the whole point: a section
is flipped by adding one class in the script, not by writing a dark variant of
every card.

### Which XDR sections are dark

Four of nine, set by [siem-xdr.js](../siem-xdr/siem-xdr.js) and recorded in the
file header at [siem-xdr.css:6-9](../siem-xdr/siem-xdr.css#L6-L9):

| # | Section | Class | Ground |
|---|---|---|---|
| **01** | Hero | `.xd-hero` ([:405](../siem-xdr/siem-xdr.css#L405)) | night + its own gradient ([:433-434](../siem-xdr/siem-xdr.css#L433-L434)) |
| 02 | The challenge | `.xd-challenge` ([:1044](../siem-xdr/siem-xdr.css#L1044)) | tint ([:1053-1055](../siem-xdr/siem-xdr.css#L1053-L1055)) |
| **03** | Platform overview | `.xd-platform` ([:1307](../siem-xdr/siem-xdr.css#L1307)) | night |
| 04 | Key capabilities | `.xd-capabilities` ([:1775](../siem-xdr/siem-xdr.css#L1775)) | white |
| **05** | Detection deep dive | `.xd-detection` ([:1925](../siem-xdr/siem-xdr.css#L1925)) | night |
| 06 | Use cases | `.xd-usecases` ([:2403](../siem-xdr/siem-xdr.css#L2403)) | white |
| 07 | Business impact | `.xd-impact` ([:3068](../siem-xdr/siem-xdr.css#L3068)) | tint + a 6% accent wash ([:3077-3080](../siem-xdr/siem-xdr.css#L3077-L3080)) |
| **08** | Integrations | `.xd-integrations` ([:3283](../siem-xdr/siem-xdr.css#L3283)) | night |
| 09 | Why CybrHawk | `.xd-why` ([:3501](../siem-xdr/siem-xdr.css#L3501)) | white + a pale gradient ([:3514-3517](../siem-xdr/siem-xdr.css#L3514-L3517)) |

Dark sections alternate with light ones; two dark grounds never sit adjacent.
HawkSight follows the same shape with `.hsg-s05, .hsg-s09`
([HawkSight.css:129-142](../HawkSight/HawkSight.css#L129-L142)), incident-response
with 01, 02, 05, 07 ([incident-response.css:129-139](../incident-response/incident-response.css#L129-L139)).

### A card on a dark ground

**Translucent white fill, a hairline border, no drop shadow.** Never a solid
panel colour, never `--xx-shadow`.

```css
.xd-detection .xd-dt__pill {
  …
  border: 1px solid var(--xd-border-dark);   /* rgba(255, 255, 255, 0.10) */
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
}
```

[siem-xdr.css:2122-2131](../siem-xdr/siem-xdr.css#L2122-L2131). The fill sits
between **3% and 5%** white depending on how much the card has to carry:
[:743](../siem-xdr/siem-xdr.css#L743) (ghost button, 4%),
[:2717](../siem-xdr/siem-xdr.css#L2717) (console header, 3%),
[:3438](../siem-xdr/siem-xdr.css#L3438) (integration chip, 5%).

HawkSight tokenises the same thing, which is the tidier form if a page has many
such cards — [HawkSight.css:138-139](../HawkSight/HawkSight.css#L138-L139):

```css
--hsg-c-surface: rgba(255, 255, 255, .04);
--hsg-c-shadow: none;
```

A drop shadow on night is invisible at best and a grey halo at worst. Depth on
dark comes from the fill and the hairline, not from shadow.

### The tick gridlines

The dark grounds carry a vertical "time ruler": a 1px line every 48px, every
fourth a little brighter. Two tokens set the alphas; each section may dim them.
[siem-xdr.css:90-94](../siem-xdr/siem-xdr.css#L90-L94):

```css
/* The vertical "time gridlines" of the dark grounds: 1px every 48px,
   every fourth a little brighter, like a timeline ruler. Each section
   sets the alphas (--xd-tick, --xd-tick-major). */
--xd-tick: rgba(255, 255, 255, 0.05);
--xd-tick-major: rgba(255, 255, 255, 0.08);
```

Consumed as a pair of `repeating-linear-gradient`s on a decoration layer —
[:463-465](../siem-xdr/siem-xdr.css#L463-L465) (hero),
[:1336-1338](../siem-xdr/siem-xdr.css#L1336-L1338) (03),
[:3308-3310](../siem-xdr/siem-xdr.css#L3308-L3310) (08). Sections 03 and 08 dim
them to `0.04` / `0.065` at [:1325-1326](../siem-xdr/siem-xdr.css#L1325-L1326)
and [:3297-3298](../siem-xdr/siem-xdr.css#L3297-L3298), because those grounds
carry more content than the hero. Each field is masked so it fades out at the
edges rather than stopping dead.

HawkSight uses the same tokens and the same 48 / 192px pitch
([HawkSight.css:99-100](../HawkSight/HawkSight.css#L99-L100),
[:170-174](../HawkSight/HawkSight.css#L170-L174)), and notes the one rule that
matters: **the ruler runs on dark grounds only** — "on white it would read as a
printing fault rather than an instrument" ([:166-169](../HawkSight/HawkSight.css#L166-L169)).
Artex inverts it to ink at about a third of the alpha for its two light bands
([artex.css:134-139](../Artex/artex.css#L134-L139)), which is the exception that
proves the rule: it had to be re-derived, not reused.

---

## 7. Background rules

### 1. White is the default

Every section root declares the solid ground, even the white one:

```css
.xd-section {
  position: relative;
  background-color: var(--xd-bg);
}
```

[siem-xdr.css:125-128](../siem-xdr/siem-xdr.css#L125-L128). Pattern B pages put
it on the section root alongside `font-family: inherit` —
[HawkSight.css:118](../HawkSight/HawkSight.css#L118),
[artex.css:78](../Artex/artex.css#L78),
[HawkStrike.css:67](../HawkStrike/HawkStrike.css#L67).

### 2. The tint alternate

`--xx-bg-tint` (`#f6f8fc`) is the quiet light band that keeps two white sections
from running together. Used flat at
[siem-xdr.css:1053-1055](../siem-xdr/siem-xdr.css#L1053-L1055), and with a 6%
accent wash over it at [:3077-3080](../siem-xdr/siem-xdr.css#L3077-L3080).

Do not invent a third light ground. White, tint, night — that is the set.

### 3. The night grounds

Three values, each with a job:

| Token | Value | Used for |
|---|---|---|
| `--xd-night` | `#070b18` | the section ground itself ([:141](../siem-xdr/siem-xdr.css#L141)) |
| `--xd-night-2` | `#0d1330` | the gradient's far end, and raised chips on night ([:2054](../siem-xdr/siem-xdr.css#L2054)) |
| `--xd-console` | `#111a3a` | the storyline console's body ([:69](../siem-xdr/siem-xdr.css#L69)) |

### 4. A gradient always declares a solid colour first

This is an **Elementor constraint, not a preference.** The file header states it
at [siem-xdr.css:33-35](../siem-xdr/siem-xdr.css#L33-L35):

> Background images: Elementor's lazy-load blanks `background-image` on
> containers below the fold until they near the viewport, so anything
> drawn with a gradient also declares a solid `background-color` first.

A container below the fold therefore renders **transparent** for the moment before
the gradient is restored — white text on nothing. The fix is one extra line, in
the same rule, before the gradient:

```css
.xd-hero .xd-hr {
  …
  background-color: var(--xd-night);
  background-image: linear-gradient(180deg, var(--xd-night) 0%, #0a1129 100%);
}
```

[siem-xdr.css:433-434](../siem-xdr/siem-xdr.css#L433-L434). The same pairing at
[:3515-3516](../siem-xdr/siem-xdr.css#L3515-L3516) (light),
[service.css:557-560](../services/service.css#L557-L560),
[siem-cloud.css:612-613](../siem-cloud/siem-cloud.css#L612-L613),
[siem-ndr.css:420-421](../siem-ndr/siem-ndr.css#L420-L421),
[incident-response.css:2199-2200](../incident-response/incident-response.css#L2199-L2200).

Two corollaries:

- Use `background-image:`, not the `background:` shorthand, on a container.
  The shorthand resets `background-color` to transparent. If you do use it, the
  `background-color` line must come **after** it, as
  [HawkStrike.css:66-67](../HawkStrike/HawkStrike.css#L66-L67) does.
- Put both lines in the **same rule**. Artex is correct but splits them —
  `background-color: var(--ax-bg)` sits in the shared `.ax-s02…s06` block at
  [artex.css:78](../Artex/artex.css#L78) while the gradients are at
  [:99-100](../Artex/artex.css#L99-L100). It works, and it is why §13's audit
  flags those two lines as false positives. Prefer XDR's shape.

Decorative gradients on a **pseudo-element or an inert `__bg` / `__decor` layer**
need no fallback — they are overlays, and the container under them already has
its solid colour ([siem-xdr.css:457-467](../siem-xdr/siem-xdr.css#L457-L467),
[HawkSight.css:161-182](../HawkSight/HawkSight.css#L161-L182)).

### 5. Reset `.e-con-inner`

The live site's Additional CSS gives every Elementor inner wrapper side padding
and no max-width. Every page resets it so the shell alone sets the measure:

```css
/* The site's Additional CSS gives every .e-con-inner 0.5% side padding
   and no max-width; both are reset so the shell alone sets the measure. */
.xd-section.e-con > .e-con-inner {
  width: 100%;
  max-width: none;
  padding-left: 0;
  padding-right: 0;
}
```

[siem-xdr.css:171-177](../siem-xdr/siem-xdr.css#L171-L177). The extra class is
what wins against Elementor's own selector without `!important` — see the
specificity note at [:25-31](../siem-xdr/siem-xdr.css#L25-L31). Pages whose
grounds run full-bleed zero the padding entirely
([HawkSight.css:147-155](../HawkSight/HawkSight.css#L147-L155),
[artex.css:86-90](../Artex/artex.css#L86-L90)).

---

## 8. Contrast

### Thresholds

Stated once, at [siem-xdr.css:37-39](../siem-xdr/siem-xdr.css#L37-L39):

> Contrast: ratios noted beside the tokens were measured with the WCAG
> relative-luminance formula. Text needs 4.5:1 (3:1 at 24px and up),
> UI parts and graphics 3:1.

| What | Minimum |
|---|---|
| Body text, labels, links, anything under 24px | **4.5:1** |
| Large text — 24px+, or 19px+ at weight 700 | **3:1** |
| UI parts, icons, focus rings, meaningful graphics | **3:1** |
| Pure decoration that carries no meaning | exempt — and it must be *genuinely* exempt |

Measure against the ground the text actually sits on, which on these pages is
often not the section ground: a card over night at 4% white, a 12% chip, the
console body. XDR records all of them —
[:77](../siem-xdr/siem-xdr.css#L77) carries four grounds for one token.

### Every new token carries a measured ratio

Not "looks fine". A number, in a comment, beside the value, naming the ground:

```css
--xd-on-dark-body: #c3cadb;   /* 12.0:1 on #070b18, 11.1:1 on #0d1330, 10.4:1 on the console, 11.1:1 on a 4% card over night */
--xd-on-dark-muted: #9aa3bd;  /* 7.8:1 on #070b18, 7.2:1 on #0d1330, 6.8:1 on the console. Nothing dimmer for real copy on dark */
```

[siem-xdr.css:76-77](../siem-xdr/siem-xdr.css#L76-L77). Where a value was chosen
*because* a nearby one failed, record the rejected value too — incident-response
does this well: `--ir-green: #087a4a; /* 5.4:1 on white … Not #0b8f57: 4.1:1 */`
([incident-response.css:66](../incident-response/incident-response.css#L66)), and
HawkSight explains an entire one-step darkening in five lines
([HawkSight.css:78-85](../HawkSight/HawkSight.css#L78-L85)).

Rules that paint text also carry the ratio where the ground is non-obvious —
[siem-xdr.css:2060](../siem-xdr/siem-xdr.css#L2060),
[:1511](../siem-xdr/siem-xdr.css#L1511),
[:3132](../siem-xdr/siem-xdr.css#L3132).

If you change a value, **re-measure and rewrite the comment.** A stale ratio is
worse than none: it will be trusted. See D18, where a token's value was changed
and its comment left behind.

### Nothing dimmer than `--xx-on-dark-muted` for real copy on dark

`#9aa3bd` is the floor — 7.8:1 on `#070b18`, 7.2:1 on `#0d1330`. The phrase
"Nothing dimmer for real copy on dark" is written into the token comment on five
pages ([siem-xdr.css:77](../siem-xdr/siem-xdr.css#L77),
[siem-cloud.css:66](../siem-cloud/siem-cloud.css#L66),
[siem-ndr.css:71](../siem-ndr/siem-ndr.css#L71),
[service.css:74](../services/service.css#L74),
[incident-response.css:76](../incident-response/incident-response.css#L76)).
Keep writing it.

Dimmer values exist and are legitimate **for decoration only**, and they say so:
`--xd-event: #8a96b3` is "3.0:1 on white … Never the only carrier of meaning"
([:58-62](../siem-xdr/siem-xdr.css#L58-L62)). The moment such a token is used as
`color:` on text, it is a defect — see D15, D16, D25, D30.

The on-dark ramp, in order, with nothing allowed below the last row:

| Token | Value | Role |
|---|---|---|
| `--xx-on-dark` | `#ffffff` | headings on night |
| `--xx-on-dark-body` | `#c3cadb` | body copy on night |
| `--xx-on-dark-muted` | `#9aa3bd` | meta, captions, mono labels — **the floor** |

---

## 9. Semantic colour

### What the hues mean

From the XDR header at [siem-xdr.css:17-24](../siem-xdr/siem-xdr.css#L17-L24):

> The idea is the storyline: scattered events from different domains,
> in quiet blue-grey (`--xd-event`), stitched by one blue thread into a
> single incident, which is scored and resolved. Domains never get
> their own colours; the thread is what turns them blue. Amber
> (`--xd-risk`) means "this threat has been scored and prioritized" and
> appears in two places only — node 3 of the 03 rail and the 05 core's
> "Scored by risk" output — always as a written label or inside an
> aria-hidden layer. Resolution is blue with a check, never green.
> Everything else is brand blue.

| Meaning | Token | Where |
|---|---|---|
| **Brand / the thread / response / every CTA** | `--xd-accent` family | everywhere by default |
| **Risk — "scored and prioritized"** | `--xd-risk` family | **exactly two sites** |
| **Event — not yet joined** | `--xd-event`, `--xd-event-on-dark` | quiet blue-grey, decoration only |
| **Resolution** | *no token* — blue plus a check glyph | [:789](../siem-xdr/siem-xdr.css#L789), [:1413](../siem-xdr/siem-xdr.css#L1413), [:2797](../siem-xdr/siem-xdr.css#L2797) |

### Amber appears in exactly two places

Verified — `--xd-risk*` is read at three lines, covering two visual sites:

- **03, node 3** — "The page's one amber node: Detect & Prioritize scores the
  threat." [siem-xdr.css:1374-1377](../siem-xdr/siem-xdr.css#L1374-L1377) sets
  `--xd-pf-ring`, and [:1405-1409](../siem-xdr/siem-xdr.css#L1405-L1409) draws
  the 2px ring.
- **05, the core's output pill** — "Scored by risk", amber text on a 12% amber
  fill, [siem-xdr.css:2069-2076](../siem-xdr/siem-xdr.css#L2069-L2076). The copy
  comes from [siem-xdr.js:164](../siem-xdr/siem-xdr.js#L164).

A third amber site is a bug, not a decision.

### Resolution is blue with a check, never green

There is deliberately **no green token on this page.** Resolution reads as blue
plus a check glyph — [:789-796](../siem-xdr/siem-xdr.css#L789-L796) (hero),
[:1313](../siem-xdr/siem-xdr.css#L1313) ("node 4 ends the line blue with a
check"), [:2797](../siem-xdr/siem-xdr.css#L2797) ("A response: solid blue with a
check"). The check comes from the icon set in
[siem-xdr.js:351](../siem-xdr/siem-xdr.js#L351), injected per node at
[:1071](../siem-xdr/siem-xdr.js#L1071).

Green/red as success/failure is the one convention that is both the most reached
for and the most exclusionary: red–green is the common form of colour blindness,
and a green tick means "pass" to roughly nobody who has not been told so. Blue +
glyph says the same thing to everyone. (D26 records where this was broken.)

### Domains never get their own colours

The 03 rail and the 06 grid carry cloud, identity, endpoint, network and so on.
None of them has a hue. They are `--xd-event` grey until the thread joins them,
then blue. A per-domain palette would turn the page into a legend the reader has
to learn; the thread is the story, so the thread is what carries the colour.

(SIEM Cloud deliberately does the opposite with posture / identity / threat
— [siem-cloud.css:49-56](../siem-cloud/siem-cloud.css#L49-L56) — because on that
page the three domains *are* the subject. That is a considered exception with
full `-ink` / `-on-dark` triples, not licence to tint things.)

### Colour never carries meaning alone

Every coloured state on the XDR page is **also** a shape, a glyph or a word:

- the amber node is a **ring**, and the label reads "Scored by risk";
- a response is a **check**, a finding an **open ring**
  ([siem-xdr.js:187](../siem-xdr/siem-xdr.js#L187) — `end.kind: "act"` = check
  node, `"find"` = ring node);
- unjoined events are **open** rings, joined ones **filled** dots
  ([siem-xdr.css:265-270](../siem-xdr/siem-xdr.css#L265-L270)).

If removing the colour from a component would lose information, the component is
wrong. Test it by rendering the page in greyscale.

### Cross-page colour-token table

Prefixes, the brand hue, the neutrals and whether the page runs the role layer.
⚠ marks a deviation in §11.

| Page / folder | Prefix | Accent (raw) | Heading / body | Grounds | Role layer `--xx-c-*` | Declared at | Scoped under |
|---|---|---|---|---|---|---|---|
| `siem-xdr/` **(canonical)** | `--xd-` | `#0c68ff` / ink `#0a58d6` / on-dark `#6ea8ff` | `#0d1330` / `#5b6478` | `#ffffff`, `#f6f8fc`, `#070b18`, `#0d1330`, `#111a3a` | yes, 8 roles ([:114-123](../siem-xdr/siem-xdr.css#L114-L123)) | [siem-xdr.css:44-123](../siem-xdr/siem-xdr.css#L44-L123) | `.xd-section` ([:42](../siem-xdr/siem-xdr.css#L42)) |
| `siem-cloud/` | `--sc-` | `#0c68ff` / `#0a58d6` / `#6ea8ff` | `#0d1330` / `#5b6478` | `#ffffff`, `#f6f8fc`, `#070b18`, `#0d1330`, `#111a3a` | yes, 9 roles ([:105-117](../siem-cloud/siem-cloud.css#L105-L117)) | [siem-cloud.css:42-117](../siem-cloud/siem-cloud.css#L42-L117) | `.sc-section` ([:39](../siem-cloud/siem-cloud.css#L39)) |
| `siem-ndr/` | `--nd-` | `#0c68ff` / `#0a58d6` / `#6ea8ff` | `#0d1330` / `#5b6478` | `#ffffff`, `#f6f8fc`, `#070b18`, `#0d1330`, `#111a3a` | yes, 7 roles ([:107-114](../siem-ndr/siem-ndr.css#L107-L114)) | [siem-ndr.css:44-114](../siem-ndr/siem-ndr.css#L44-L114) | `.nd-section` ([:41](../siem-ndr/siem-ndr.css#L41)) |
| `services/` | `--cs-` | `#3b52f6` ⚠ / `#2b40e0` / `#60a5fa` | `#0d1330` / `#5b6478` | `#ffffff`, `#f8f9fd` ⚠, `#0d1330`, `#0b1736` | yes, 7 roles + `--cs-tone` ([:102-112](../services/service.css#L102-L112)) | [service.css:44-112](../services/service.css#L44-L112) | `.cs-section` ([:41](../services/service.css#L41)) |
| `incident-response/` | `--ir-` ⚠ | `#010920` ⚠ (D18) / `#0a58d6` / `#6ea8ff` | `#0d1330` / `#5b6478` | `#ffffff`, `#f8f9fd` ⚠, `#080b1a` ⚠, `#0d1330` | yes, 6 roles + `--ir-tone` ([:113-121](../incident-response/incident-response.css#L113-L121)) | [incident-response.css:45-121](../incident-response/incident-response.css#L45-L121) | `.ir-section, .ir-callbar` ([:41-42](../incident-response/incident-response.css#L41-L42)) |
| `HawkSight/` | `--hsg-` | `#0c68ff` / `#0a58d6` / `#6ea8ff` | `#0d1330` / `#5b6478` | `#ffffff`, `#f6f8fc`, `#070b18`, `#0d1330` | yes, 11 roles ([:103-113](../HawkSight/HawkSight.css#L103-L113)) | [HawkSight.css:60-113](../HawkSight/HawkSight.css#L60-L113) | `.hsg-s02…s10` ([:57-58](../HawkSight/HawkSight.css#L57-L58)) |
| `udc/` | `--ucd-` | `#0c68ff` / `#0a58d6` / — | `#0d1330` / `#5b6478` | `#ffffff`, `#f8f9fd` ⚠ | **no** — raw tokens only | [udc.css:28-46](../udc/udc.css#L28-L46) | `.ucd-section` ([:26](../udc/udc.css#L26)) |
| `Artex/` | `--ax-` | `#0c68ff` / `#0a58d6` / `#60a5fa` | `#ffffff` / `#aeb8d2` (dark-first) | `#070b18`, `#0d1330`, `#f3f7ff` | **no** — per-section overrides | [artex.css:53-67](../Artex/artex.css#L53-L67) | `.ax-s02…s06` ([:52](../Artex/artex.css#L52)) |
| `HawkStrike/` | `--hs-` | `#0c68ff` / `#0a58d6` / — | `#0b1020` ⚠ / `#4a5570` ⚠ | `#ffffff`, `#eef2fb`, `#f1f4fb`, `#e9edf7` | **no** — light-only hero | [HawkStrike.css:37-54](../HawkStrike/HawkStrike.css#L37-L54) | `.hs-hero` ([:35](../HawkStrike/HawkStrike.css#L35)) |
| `HawkINT/` | `--hk-` | `#0c68ff` / `-text` `#0a58d6` / — | `#0d1330` / `#5b6478` | `#ffffff`, `#f8f9fd` ⚠, `#f4f7fe`, `#f3f5fb` | **no** | [hawk-int.css:39-78](../HawkINT/hawk-int.css#L39-L78) | **`:root`** ⚠ (D7) |
| `home-page/five-solution-cards/` | `--uc-` ⚠ | `#3b52f6` ⚠ | `#0d1330` / `#5b6478` | `#f8f9fd` ⚠, `#ffffff` | **no** | [five-solution-cards.css:9-22](../home-page/five-solution-cards/five-solution-cards.css#L9-L22) | `.five-solution-cards` ([:7](../home-page/five-solution-cards/five-solution-cards.css#L7)) |
| `home-page/industry-recognition/` | `--ir-` ⚠ | `#3b52f6` ⚠ | `#0d1330` / `#5b6478` | `#f8f9fd` ⚠, `#ffffff` | **no** | [industry-recognition.css:12-29](../home-page/industry-recognition/industry-recognition.css#L12-L29) | `.industry-recognition` ([:10](../home-page/industry-recognition/industry-recognition.css#L10)) |
| `home-page/` (hero, badges) | *(none)* ⚠ | — | — | — | **no tokens at all** (D20) | — | `.modern-home-page-hero-section` ([:6](../home-page/home-page.css#L6)), `.modern-badges` ([:1020](../home-page/home-page.css#L1020)) |
| `…/how-it-works/` | `--hw-` | `#2f2bf5` ⚠ | `#0d1330` / `#5f6780` ⚠ | `#fcfcfe` ⚠, `#f4f5fc` ⚠ | **no** | [how-it-works.css:9-17](../enterprise-operations-intelligence/how-it-works/how-it-works.css#L9-L17) | `.how-it-works` ([:7](../enterprise-operations-intelligence/how-it-works/how-it-works.css#L7)) |
| `…/landscape/` | `--ls-` | `#4130e8` ⚠ | `#131a4a` ⚠ / `#5f6780` ⚠ | `#fdfdff` ⚠, `#fcfcff` ⚠ | **no** | [landscape.css:9-18](../enterprise-operations-intelligence/landscape/landscape.css#L9-L18) | `.landscape` ([:7](../enterprise-operations-intelligence/landscape/landscape.css#L7)) |
| `…/proof-points/` | `--pp-` | `#4f46e5` ⚠ | `#0d1330` / `#5b6478` | `#ffffff`, `#f6f8fc` ✓ | **no** | [proof-points.css:10-21](../enterprise-operations-intelligence/proof-points/proof-points.css#L10-L21) | `.proof-points` ([:8](../enterprise-operations-intelligence/proof-points/proof-points.css#L8)) |
| `…/use-cases/` | `--uc-` ⚠ | `#3b52f6` ⚠ | `#0d1330` / `#5b6478` | `#f8f9fd` ⚠, `#ffffff` | **no** | [use-cases.css:9-22](../enterprise-operations-intelligence/use-cases/use-cases.css#L9-L22) | `.use-cases` ([:7](../enterprise-operations-intelligence/use-cases/use-cases.css#L7)) |
| `…/walkthrough-cta/` | `--wt-` | `#4130f0` ⚠ | `#101638` ⚠ / `#656d8a` ⚠ | `#ffffff`, `#f1f2fb` ⚠ | **no** | [walkthrough-cta.css:12-20](../enterprise-operations-intelligence/walkthrough-cta/walkthrough-cta.css#L12-L20) | `.walkthrough-cta` ([:10](../enterprise-operations-intelligence/walkthrough-cta/walkthrough-cta.css#L10)) |
| `…/seconn-section/` | **unprefixed** ⚠ | `--violet #aaa6ff`, `--green #71d3cd`, `--amber #e8b04b` | `--ink #e6edf6` / `--muted #b5c4d6` | `--bg #080d22` ⚠, `--surface #121d37` | **no** (D19) | [second-section.css:15-22](../enterprise-operations-intelligence/seconn-section/second-section.css#L15-L22) | `#hawkops-arch` ([:14](../enterprise-operations-intelligence/seconn-section/second-section.css#L14)) |
| `home-page-popup/` | `--cybrhawk-` | `#2f6dff` ⚠ | `#ffffff` / `#aeb8d2` | `#0b1327`, `#060b1a` | **no** | [home-page-popup.css:20-30](../home-page-popup/home-page-popup.css#L20-L30) | `.cybrhawk-pop-portal` ([:18](../home-page-popup/home-page-popup.css#L18)) |
| `home-page-download-report/` | `--rf-` | `#2f6dff` ⚠ | `#ffffff` / `#aeb8d2` | `#070d1f` ⚠, `#0f1730` | **no** | [home-page-download-report.css:3-14](../home-page-download-report/home-page-download-report.css#L3-L14) | `.download-form-page` ([:1](../home-page-download-report/home-page-download-report.css#L1)) |
| `…/gigaom-brief-page/` | `--bf-` | `#2f6dff` ⚠ | `#ffffff` / `#aeb8d2` | `#070d1f` ⚠, `#0f1730` | **no** | [gigaom-brief-page.css:14-26](../home-page-download-report/gigaom-brief-page/gigaom-brief-page.css#L14-L26) | `.gigaom-brief-page` ([:12](../home-page-download-report/gigaom-brief-page/gigaom-brief-page.css#L12)) |
| `…/gigaom-brief-model/` | `--gm-` | `#2f6dff` ⚠ | `#ffffff` / `#aeb8d2` | `#0f1730` | **no** | [gigaom-brief-model.css:13-23](../home-page-download-report/gigaom-brief-model/gigaom-brief-model.css#L13-L23) | `.cybrhawk-gm-portal` ([:12](../home-page-download-report/gigaom-brief-model/gigaom-brief-model.css#L12)) |
| `components/mega-menu/` | *(none)* ⚠ | — | — | — | **no tokens at all** (D21) | — | `#mega-menu-wrap-main-menu` |
| `components/mega-menu/sticky-nav/` | *(none)* | — | — | — | no colour declared at all ✓ | — | — |
| `components/footer/` | *(none)* | — | — | — | no colour declared at all ✓ | — | — |

**Genuinely shared neutrals** — these are the site's spine; a new page uses them
unchanged:

| Role | Value | Pages agreeing |
|---|---|---|
| Heading navy | `#0d1330` | xd, sc, nd, cs, ir, hsg, ucd, hk, uc, pp, hw |
| Body grey | `#5b6478` | xd, sc, nd, cs, ir, hsg, ucd, hk, uc, pp |
| On-dark body | `#c3cadb` | xd, sc, nd, cs, ir, hsg |
| On-dark muted | `#9aa3bd` | xd, sc, nd, cs, ir, hsg |
| Night | `#070b18` | xd, sc, nd, hsg, ax |
| Night-2 | `#0d1330` | xd, sc, nd, hsg, ax, ir |
| Console | `#111a3a` | xd, sc, nd |
| Border (light) | `#e6eaf2` | xd, sc, nd, ir, ucd, hk, pp |
| Border (dark) | `rgba(255, 255, 255, 0.10)` | xd, sc, nd, cs, ir, hsg |
| Rule | `#edf0f6` | xd, sc, nd, ir, ucd, hk, uc |
| Brand blue | `#0c68ff` | xd, sc, nd, ucd, hsg, hs, ax, hk |
| Brand blue as ink | `#0a58d6` | xd, sc, nd, ucd, hsg, hs, ax, hk (`-text`), ir |
| Brand blue on dark | `#6ea8ff` | xd, sc, nd, hsg, ir |
| Shadow | `0 1px 2px rgba(13, 19, 48, 0.04), 0 8px 24px rgba(13, 19, 48, 0.05)` | xd, sc, nd, cs, ir, ucd, hsg, hk, pp |

**Where values drift by a shade** — all recorded in §11 (D23, D24), none of them
intentional:

- tint: `#f6f8fc` (xd, sc, nd, hsg, pp) vs `#f8f9fd` (cs, ucd, ir, uc, hk);
- border: `#e6eaf2` vs `#e8ebf3` (cs, uc, industry-recognition);
- night: `#070b18` vs `#080b1a` (ir) vs `#070d1f` (rf, bf) vs `#080d22` (hawkops);
- heading: `#0d1330` vs `#0b1020` (hs) vs `#131a4a` (ls) vs `#101638` (wt);
- body: `#5b6478` vs `#4a5570` (hs) vs `#5f6780` (hw, ls) vs `#656d8a` (wt);
- on-dark body: `#c3cadb` vs `#aeb8d2` (ax, popup, rf, bf, gm);
- on-dark muted: `#9aa3bd` vs `#6f7da6` (ax, bf, gm) vs `#8b96b5` (popup) vs `#3e4f7e` (rf — fails, D17);
- accent: `#0c68ff` vs `#3b52f6` (cs, uc, industry-recognition) vs `#2f6dff` (popup, rf, bf, gm) vs five separate indigos across the EOI page (D23).

---

## 10. Hard rules

### Typography

1. **Do not add a new web font.** Figtree, the system mono stack, and (forms only)
   Barlow Condensed are the complete list.
2. **Do not set `font-family` on text.** Use `font-family: inherit` (§2).
3. **Never `font-weight: 800` / `900`** on Figtree or anything inheriting it. Cap
   at 700. Barlow Condensed (§4) is the sole exception.
4. **Use only 400 / 500 / 600 / 700.** No off-scale values such as `650`.
5. **No global selectors.** Type rules and font tokens stay scoped under the
   page's own root class (`.cs-section`, `.ucd-section`, `.hsg-sec`, `.ax-sec`, …).
   Never style bare `body`, `h1`, `p`, `*` — or declare tokens on `:root` — outside
   that scope; it leaks into the whole WordPress site.
6. **No `!important` on type** without a one-line comment naming the Elementor or
   plugin rule it overrides. [mega-menu.css:13-19](../components/mega-menu/mega-menu.css#L13-L19)
   shows the right way; most of that file does not (§11).
7. **Mono stays in its lane** (§3). Headings and paragraphs are always Figtree.
8. **Keep the preview-only font block out of the Elementor paste.**
9. **Layout must never depend on a font having loaded.** Figtree arriving late
   re-wraps copy, so any JS that measures text re-measures on resize and on
   `document.fonts.ready` — [siem-xdr.js:839-840](../siem-xdr/siem-xdr.js#L839-L840)
   is the only implementation in the repo and is the pattern to copy.

### Colour and backgrounds

10. **Two layers, one prefix.** Raw palette tokens are `--xx-<name>`; role tokens
    are `--xx-c-<role>` and are the only thing shared primitives read (§5). A new
    page picks a prefix not already in the §9 table.
11. **Colour tokens are scoped to the page's root class. Never `:root`.** Same
    reason as rule 5 — `:root` leaks into the entire WordPress site. One file
    breaks this (D7).
12. **Every colour token carries a measured contrast ratio in a comment**, naming
    the ground it was measured against, exactly as
    [siem-xdr.css:44-94](../siem-xdr/siem-xdr.css#L44-L94) does. Change the value,
    re-measure and rewrite the comment (§8).
13. **Meet the thresholds:** 4.5:1 for text, 3:1 at 24px and up, 3:1 for UI parts
    and meaningful graphics. Measure against the ground the text actually sits on,
    not the section ground.
14. **Nothing dimmer than `--xx-on-dark-muted` (`#9aa3bd`) for real copy on dark.**
    A token documented as decoration-only must never appear as a `color:` on text.
15. **A dark ground is a token swap, not a set of overrides.** Add
    `.xx-section--dark`, re-point the `--xx-c-*` roles, set `background-color`,
    and write no per-component dark variants (§6).
16. **Cards on a dark ground are translucent (3–5% white) with a 1px
    `--xx-border-dark` hairline and no drop shadow.** Never a solid panel colour.
17. **Every gradient on a container declares a solid `background-color` first, in
    the same rule.** Elementor's lazy-load blanks `background-image` below the
    fold. Prefer `background-image:` to the `background:` shorthand (§7).
18. **Reset `.e-con-inner` on every Elementor container** the page styles, using
    the extra-class form that wins without `!important` (§7).
19. **No hardcoded hex for a ground, text colour, border or brand colour.** Use a
    token. Mask colours (`#000`, `#fff` inside `mask-image`) and one-off gradient
    stops may be literal — nothing else.
20. **Colour never carries meaning alone.** Every coloured state is also a shape,
    a glyph or a word. Check the page in greyscale (§9).
21. **Hold the semantics:** amber means "scored and prioritized" and appears
    twice; resolution is blue with a check, **never green**; domains get no hue of
    their own; everything else is brand blue. A page that needs a new semantic hue
    declares the full `-ink` / `-on-dark` triple and says in a comment what it
    means.

---

## 11. Known deviations — debt, do not copy

D1–D14 are typography; D15 onward are colour and backgrounds.
**IDs are stable — never renumber them.**

| # | Location | Issue | Severity |
|---|---|---|---|
| D1 | [hawk-int.css:83](../HawkINT/hawk-int.css#L83) | `--hk-mono` is set to `"Figtree", sans-serif` — **not mono at all**. Every one of the ~45 `font-family: var(--hk-mono)` uses in that file renders as Figtree. The backup at [hawk-int-backup.css:83](../HawkINT/backup/hawk-int-backup.css#L83) still has the correct system stack, so this was a regression. | High |
| D2 | [hawk-int.css:1247](../HawkINT/hawk-int.css#L1247) | `font-weight: 800` on `.hk-modules__index`, which resolves through `--hk-mono` → Figtree (D1). Breaks rule 3. Should be `700`. | High |
| D3 | [home-page-popup.js:88-90](../home-page-popup/home-page-popup.js#L88-L90) | The popup loader appends `&family=JetBrains+Mono:wght@400;500;600;700` to its Google Fonts request — **a second real web font download**, which is why [home-page-popup.css:32](../home-page-popup/home-page-popup.css#L32) lists `"JetBrains Mono"` first instead of system-first. This is the only page that downloads mono. Breaks rule 1. | High |
| D4 | [second-section.css:29](../enterprise-operations-intelligence/seconn-section/second-section.css#L29) | `font-family: Inter, "Segoe UI", Arial, sans-serif` on `#hawkops-arch` — the only place in the repo that overrides the site font outright. Breaks rule 2. The rest of the file resets correctly to `inherit` at [:51](../enterprise-operations-intelligence/seconn-section/second-section.css#L51). | High |
| D5 | [home-page.css:1129](../home-page/home-page.css#L1129) | `.modern-badges .bd-heading .bd-title` uses `font-weight: 800` on inherited Figtree → fake-bold or Helvetica. Should be `700`. Duplicated at [home-page-backup.css:1129](../home-page/home-page-backup/home-page-backup.css#L1129). | Medium |
| D6 | [hawk-int.css:82](../HawkINT/hawk-int.css#L82) | `--hk-font: "Figtree", sans-serif` declares the font instead of inheriting it, and is applied at 11 sites. Breaks rule 2. | Medium |
| D7 | [hawk-int.css:37](../HawkINT/hawk-int.css#L37) | HawkINT declares its whole token block on **`:root`** — a global selector. Every other page scopes tokens to its section class. Breaks rule 5. | Medium |
| D8 | [hawk-int.css:3186](../HawkINT/hawk-int.css#L3186) | `font-weight: 650` — the only off-scale weight in the repo. Figtree has no 650; it rounds or synthesises. Breaks rule 4. | Medium |
| D9 | [home-page.css:912](../home-page/home-page.css#L912), [five-solution-cards.css:535](../home-page/five-solution-cards/five-solution-cards.css#L535), [use-cases.css:536](../enterprise-operations-intelligence/use-cases/use-cases.css#L536) | Inline mono stack `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — unquoted and missing `"JetBrains Mono"`. Should be a page-prefixed token with the standard stack. | Low |
| D10 | [mega-menu.css](../components/mega-menu/mega-menu.css) | 13 `font-weight: … !important` declarations; only the block at [:13-19](../components/mega-menu/mega-menu.css#L13-L19) carries the explanatory comment rule 6 requires. | Low |
| D11 | [udc.html:65](../udc/udc.html#L65) | Preview loads Figtree as a variable range `wght@400..700` instead of the discrete `400;500;600;700` the other eight harnesses use. Preview-only, so cosmetic. | Low |
| D12 | [preview.html:28](../components/mega-menu/preview.html#L28) | Mega-menu preview uses `"Figtree", system-ui, sans-serif` and omits the `preconnect` pair, unlike the standard harness block in §2. Preview-only. | Low |
| D13 | [gigaom-brief-page.css:222](../home-page-download-report/gigaom-brief-page/gigaom-brief-page.css#L222) | `font-family: Georgia, "Times New Roman", serif` for a decorative `"` glyph. System serif, nothing downloaded — acceptable as an ornament. **Do not extend it to text.** | Accepted |
| D14 | [SERVICES-PAGE-PROMPT.md:163](../services/SERVICES-PAGE-PROMPT.md#L163) | Specifies a `--cs-display: "Big Shoulders Display"` token and a `--cs-mono` at [:164](../services/SERVICES-PAGE-PROMPT.md#L164). **Neither shipped** — [service.css](../services/service.css) has no display and no mono token. Spec is stale; ignore unless asked to implement. | Spec drift |
| D15 | [hawk-int.css:2682](../HawkINT/hawk-int.css#L2682) | `--hk-ink-faint: #aab2c8` ([:57](../HawkINT/hawk-int.css#L57)) is used as `color:` on a 12px mono index — **≈2.1:1 on white**, against the token's own comment, "decorative only — NOT real copy". Also at [:2124](../HawkINT/hawk-int.css#L2124) and [:2715](../HawkINT/hawk-int.css#L2715) on caret icons, which need 3:1 and do not reach it. Breaks rules 13, 14. | High |
| D16 | [hawk-int.css:656](../HawkINT/hawk-int.css#L656), [:933](../HawkINT/hawk-int.css#L933), [:2454](../HawkINT/hawk-int.css#L2454), [:3025](../HawkINT/hawk-int.css#L3025) | `--hk-live: #0b8f57` ([:65](../HawkINT/hawk-int.css#L65)) painted as 10–11px text. **≈4.1:1 on white**, below the 4.5:1 floor — and at [:3025](../HawkINT/hawk-int.css#L3025) it sits on its own 10% fill, lower still. [incident-response.css:66](../incident-response/incident-response.css#L66) records this exact value as rejected for this exact reason ("Not `#0b8f57`: 4.1:1"). Breaks rule 13. | High |
| D17 | [home-page-download-report.css:275](../home-page-download-report/home-page-download-report.css#L275) | `.report-form__consent` — 12px **consent copy** in `--rf-muted: #3e4f7e` ([:10](../home-page-download-report/home-page-download-report.css#L10)) on `--rf-card-bg: #0f1730` ([:11](../home-page-download-report/home-page-download-report.css#L11)): **≈2.2:1**. The dimmest "muted" token in the repo by a wide margin. Breaks rules 13, 14. | High |
| D18 | [incident-response.css:45](../incident-response/incident-response.css#L45) | `--ir-accent: #010920` with the comment "site blue: fills, buttons, large display. 4.7:1 on white; white on it 4.7:1". `#010920` is a near-black navy (≈19:1), not blue; the comment describes `#0c68ff`, which every sibling page uses. The token feeds `--ir-c-accent` at [:117](../incident-response/incident-response.css#L117), so `[[accent]]` runs in titles render near-black. A value was changed and its measured comment left behind — exactly what rule 12 exists to prevent. | High |
| D19 | [second-section.css:15-27](../enterprise-operations-intelligence/seconn-section/second-section.css#L15-L27) | `#hawkops-arch` declares **unprefixed** tokens — `--bg`, `--surface`, `--ink`, `--muted`, `--line`, `--violet`, `--green`, `--amber` — and paints the container with `background: radial-gradient(ellipse at 65% 25%, #172449, var(--bg) 72%)` at [:27](../enterprise-operations-intelligence/seconn-section/second-section.css#L27) and **no `background-color`**, so Elementor's lazy-load leaves it transparent below the fold. 102 hex literals in the file sit outside any token. Breaks rules 10, 17, 19. Same block as D4. | High |
| D20 | [home-page.css:6-370](../home-page/home-page.css#L6-L370), [:1020-1350](../home-page/home-page.css#L1020-L1350) | `.modern-home-page-hero-section` and `.modern-badges` declare **no colour tokens at all** — 54 hex literals outside any token declaration, in a palette (`#60a5fa`, `#818cf8` at [:104](../home-page/home-page.css#L104); `#0f172a`, `#4338ca`, `#0369a1` at [:1131](../home-page/home-page.css#L1131)) that belongs to no page token set. The file also carries verbatim copies of the `--uc-*` block ([:381](../home-page/home-page.css#L381)) and the `--ir-*` block ([:1998](../home-page/home-page.css#L1998)) from two component folders. Breaks rules 10, 19. | Medium |
| D21 | [mega-menu.css](../components/mega-menu/mega-menu.css) | Zero colour tokens; 36 hex literals, every one hardcoded. The palette is Tailwind sky/slate — `#7dd3fc` ([:29](../components/mega-menu/mega-menu.css#L29), and 7 more), `#0b1226` ([:44](../components/mega-menu/mega-menu.css#L44)), `#38bdf8` + `#818cf8` ([:154](../components/mega-menu/mega-menu.css#L154)), `#0f172a`, `#475569`, `#64748b` — and contains **no site blue at all**. The site-wide nav therefore matches no page. Breaks rules 10, 19. | Medium |
| D22 | [incident-response.css:45](../incident-response/incident-response.css#L45) vs [industry-recognition.css:12](../home-page/industry-recognition/industry-recognition.css#L12); [five-solution-cards.css:9](../home-page/five-solution-cards/five-solution-cards.css#L9) vs [use-cases.css:9](../enterprise-operations-intelligence/use-cases/use-cases.css#L9) vs [home-page.css:381](../home-page/home-page.css#L381) | **Prefix collisions.** `--ir-*` names two unrelated token sets (incident-response and industry-recognition); `--uc-*` names three. Each is scoped to a different class so nothing breaks today, but any nesting or copy-paste between them silently repaints. Breaks rule 10. | Medium |
| D23 | [how-it-works.css:9](../enterprise-operations-intelligence/how-it-works/how-it-works.css#L9), [landscape.css:9](../enterprise-operations-intelligence/landscape/landscape.css#L9), [proof-points.css:10](../enterprise-operations-intelligence/proof-points/proof-points.css#L10), [use-cases.css:9](../enterprise-operations-intelligence/use-cases/use-cases.css#L9), [walkthrough-cta.css:12](../enterprise-operations-intelligence/walkthrough-cta/walkthrough-cta.css#L12) | **Five accents on one page.** The EOI sections declare `#2f2bf5`, `#4130e8`, `#4f46e5`, `#3b52f6` and `#4130f0` as their brand hue — five indigos, none of them the site blue `#0c68ff`, stacked vertically in one scroll. None carries an `-ink` or `-on-dark` variant. Breaks rules 10, 12. | Medium |
| D24 | see the drift list in §9 | **Neutral drift.** Heading `#0b1020` ([HawkStrike.css:45](../HawkStrike/HawkStrike.css#L45)), `#131a4a` ([landscape.css:12](../enterprise-operations-intelligence/landscape/landscape.css#L12)), `#101638` ([walkthrough-cta.css:15](../enterprise-operations-intelligence/walkthrough-cta/walkthrough-cta.css#L15)) against the shared `#0d1330`. Body `#4a5570` ([HawkStrike.css:46](../HawkStrike/HawkStrike.css#L46)), `#5f6780` ([how-it-works.css:11](../enterprise-operations-intelligence/how-it-works/how-it-works.css#L11)), `#656d8a` ([walkthrough-cta.css:16](../enterprise-operations-intelligence/walkthrough-cta/walkthrough-cta.css#L16)) against `#5b6478`. Tint `#f8f9fd` ([service.css:68](../services/service.css#L68), [udc.css:37](../udc/udc.css#L37), [incident-response.css:78](../incident-response/incident-response.css#L78)) against `#f6f8fc`. Border `#e8ebf3` ([service.css:75](../services/service.css#L75)) against `#e6eaf2`. Night `#080b1a` ([incident-response.css:72](../incident-response/incident-response.css#L72)), `#070d1f` ([home-page-download-report.css:7](../home-page-download-report/home-page-download-report.css#L7)), `#080d22` ([second-section.css:15](../enterprise-operations-intelligence/seconn-section/second-section.css#L15)) against `#070b18`. Each is one shade off and reads as a seam where two sections meet. | Low |
| D25 | [walkthrough-cta.css:156](../enterprise-operations-intelligence/walkthrough-cta/walkthrough-cta.css#L156) | `.wei-wt__closer` is 13–14.5px copy in `--wt-muted: #7b8298` ([:17](../enterprise-operations-intelligence/walkthrough-cta/walkthrough-cta.css#L17)) on `--wt-bg: #ffffff` — **≈3.8:1**, under the 4.5:1 floor. No ratio is recorded on the token. Breaks rules 12, 13. | Medium |
| D26 | [incident-response.css:1441](../incident-response/incident-response.css#L1441), [:1447](../incident-response/incident-response.css#L1447) | `--ir-green-on-dark: #34d399` ends the process ramp and names a `.ir-pr__step--green`: **resolution rendered green.** The standard is blue with a check ([siem-xdr.css:24](../siem-xdr/siem-xdr.css#L24)). Red–green is the common form of colour blindness, and the step carries no distinguishing glyph. Breaks rules 20, 21. | Medium |
| D27 | [incident-response.css:60](../incident-response/incident-response.css#L60) | `--ir-alert-hover: #3672ffce` — an 8-digit hex with an alpha channel, carrying the comment "white on it 6.4:1". A translucent colour has no fixed ratio; it depends on what is behind it, so the number cannot be true as written. The only `#rrggbbaa` value in the repo. Breaks rule 12. | Medium |
| D28 | [siem-xdr.css:335](../siem-xdr/siem-xdr.css#L335), [:343](../siem-xdr/siem-xdr.css#L343), [:359](../siem-xdr/siem-xdr.css#L359), [:1441](../siem-xdr/siem-xdr.css#L1441), [:2314](../siem-xdr/siem-xdr.css#L2314), [:2546](../siem-xdr/siem-xdr.css#L2546), [:2653](../siem-xdr/siem-xdr.css#L2653), [:2800](../siem-xdr/siem-xdr.css#L2800), [:3347](../siem-xdr/siem-xdr.css#L3347), [:3687](../siem-xdr/siem-xdr.css#L3687), [:3836](../siem-xdr/siem-xdr.css#L3836), [:3869](../siem-xdr/siem-xdr.css#L3869) | Literal `color: #ffffff` where `var(--xd-on-dark)` exists. **On the canonical page itself** — worth fixing precisely because this file is the one others copy. Breaks rule 19. The same literal appears on the sibling pages. | Low |
| D29 | [incident-response.css:2199-2200](../incident-response/incident-response.css#L2199-L2200) | `.ir-readiness` hardcodes `#eef5ff`, `#f3f8ff` and `#eaf2ff` as its ground with no token, on a page that otherwise tokenises everything. The solid fallback is present, so rule 17 holds; rule 19 does not. | Low |
| D30 | [HawkSight.css:674](../HawkSight/HawkSight.css#L674), [:713](../HawkSight/HawkSight.css#L713) | `--hsg-c-dim` painted as `color:` on a table cell and a mono metric. Its own comment at [:78-83](../HawkSight/HawkSight.css#L78-L83) says "UI only, never text", and gives the figures: `--hsg-dim: #7d89a6` is **3.50:1 on white**, and `--hsg-dim-on-dark: #6f7da6` is **4.48:1 on night-2** — both under 4.5:1 for text. The file did the measurement and then used the token against it. Breaks rules 13, 14. | Medium |

---

## 12. Pre-ship checklist

### Type

- [ ] No `font-family` on text; the page uses Pattern A or Pattern B from §2.
- [ ] No `font-weight` above `700` anywhere Figtree applies.
- [ ] Weights used are only 400 / 500 / 600 / 700 — no `650`, no `800`, no `900`.
- [ ] Mono, if present, is one page-prefixed token used only per §3.
- [ ] Font tokens are scoped to the page's root class, never `:root`.
- [ ] No new web font; no second Figtree `<link>` in production markup.
- [ ] The Google Fonts `<link>` and `body { font-family: "Figtree" }` exist **only**
      in the preview harness, with the comment saying so.
- [ ] Every type rule is scoped under the page root class.
- [ ] Numeric columns and metrics use `font-variant-numeric: tabular-nums`.
- [ ] Any `!important` on a type property carries a comment naming what it overrides.
- [ ] Any JS that measures text re-runs on `document.fonts.ready` and on resize.
- [ ] With the font blocked (DevTools → block `fonts.gstatic.com`) the page still
      lays out cleanly: no overflow, no clipped headings.

### Colour

- [ ] The page has one prefix, not already used by another page (§9 table).
- [ ] Tokens are in two layers: raw `--xx-*`, roles `--xx-c-*`.
- [ ] The whole token block is on the page's root class — **no `:root`**.
- [ ] Shared neutrals match the §9 table exactly — no shade drift.
- [ ] Every colour token carries a measured ratio and the ground it was measured on.
- [ ] Any ratio comment next to a value you changed has been re-measured.
- [ ] No hardcoded hex for a ground, text colour, border or brand colour; masks and
      one-off gradient stops are the only literals.
- [ ] Shared primitives read `--xx-c-*`, never a raw token directly.

### Contrast

- [ ] Body text clears **4.5:1** against the ground it actually sits on — card,
      chip or console, not the section.
- [ ] Headings at 24px+ clear **3:1**; UI parts, icons and focus rings clear **3:1**.
- [ ] No real copy dimmer than `--xx-on-dark-muted` on a dark ground.
- [ ] No token documented as decoration-only is used as a `color:` on text.
- [ ] Focus rings are visible on **both** grounds (`--xx-c-focus` is swapped by
      `.xx-section--dark`).

### Backgrounds

- [ ] Every section root declares a solid `background-color`, white included.
- [ ] Every gradient on a container has a solid `background-color` in the same rule,
      before it.
- [ ] `background-image:` is used rather than the `background:` shorthand on
      containers — or the `background-color` line follows the shorthand.
- [ ] `.e-con-inner` is reset with the extra-class form, no `!important`.
- [ ] Light grounds are only white, `--xx-bg-tint` or `--xx-night*` — no fourth ground.
- [ ] Cards on dark are 3–5% white with a `--xx-border-dark` hairline and no shadow.
- [ ] Tick gridlines run on dark grounds only, via `--xx-tick` / `--xx-tick-major`.
- [ ] With Elementor lazy-load simulated (block the container's background-image),
      no section goes transparent.

### Semantics

- [ ] Rendered in greyscale, nothing becomes ambiguous — every coloured state also
      has a shape, a glyph or a word.
- [ ] Amber means "scored and prioritized" and appears at most twice.
- [ ] Resolution is blue with a check. No green.
- [ ] No domain, product or category has been given its own hue.

---

## 13. Self-audit commands

Run from the repo root. Each should return only the known deviations in §11.

```bash
# --- Type ------------------------------------------------------------------

# 1. Weights that would fake-bold or fall back to Helvetica (expect: only §4 Barlow files)
grep -rn "font-weight: *\(800\|900\)" --include="*.css" --include="*.html" --include="*.js" .

# 2. Full weight census — anything outside 400/500/600/700 is a defect
grep -rhon "font-weight: *[0-9]*" --include="*.css" --include="*.html" --include="*.js" . \
  | sed 's/.*font-weight: *//' | sort -n | uniq -c

# 3. Anything declaring a font instead of inheriting (ignores token definitions)
grep -rn "font-family" --include="*.css" --include="*.html" . | grep -v inherit | grep -v -- "--"

# 4. Any web font fetched or declared
grep -rn "fonts.googleapis.com\|fonts.gstatic.com\|@font-face" \
  --include="*.css" --include="*.html" --include="*.js" --include="*.php" .

# 5. Font tokens leaking to a global selector
grep -rn -B30 -- "--[a-z-]*mono:" --include="*.css" . | grep ":root"

# 6. !important on a type property (each needs a comment above it)
grep -rn "font-\(family\|weight\|size\): *[^;]*!important" --include="*.css" .

# --- Colour ----------------------------------------------------------------

# 7. ANY token block on :root — rule 11. Expect exactly one hit: D7.
grep -rn "^\s*:root\s*{" --include="*.css" . | grep -v backup

# 8. Hardcoded hex outside a token declaration, per file: "loose / total".
#    Masks (#000 / #fff inside mask-image) and one-off gradient stops are
#    allowed; grounds, text, borders and brand colours are not. Worst
#    offenders are D19, D20, D21.
for f in $(find . -name "*.css" -not -path "*backup*"); do
  loose=$(grep -E "#[0-9a-fA-F]{3,8}\b" "$f" | grep -vE "^\s*--[a-z]" | grep -c .)
  total=$(grep -cE "#[0-9a-fA-F]{3,8}\b" "$f")
  echo "$loose / $total  $f"
done | sort -rn

# 9. Every distinct hex in the repo, most-used first. Values appearing once or
#    twice next to a near-identical neighbour are the drift candidates (D23, D24).
grep -rhoE "#[0-9a-fA-F]{6}\b" --include="*.css" . | tr 'A-F' 'a-f' | sort | uniq -c | sort -rn

# 10. Gradients with no solid background-color in the same rule — rule 17.
#     Decorative pseudo-elements and inert __bg / __decor layers are expected
#     in this output and are fine; what matters is any Elementor CONTAINER
#     root. Known: #hawkops-arch (D19) is a real hit. .ax-s02 / .ax-s04 are
#     false positives — their background-color is on the same element, in the
#     shared .ax-s02…s06 rule at artex.css:78.
awk 'BEGIN{RS="}"}
     /background[^;]*gradient/ && !/background-color/ {
       n=split($0,L,"\n");
       for(i=1;i<=n;i++) if (L[i] ~ /\{/) { gsub(/^[ \t]+/,"",L[i]);
         print FILENAME": "substr(L[i],1,90); break } }' \
  $(find . -name "*.css" -not -path "*backup*" -not -name currentBackup.css)

# 11. Colour tokens with no measured ratio in a trailing comment — rule 12.
grep -rnE "^\s*--[a-z-]+: *(#[0-9a-fA-F]{3,8}|rgba?\()" --include="*.css" . \
  | grep -v backup | grep -v ":1" | grep -v shadow

# 12. 8-digit hex — alpha baked into the value, so a ratio comment cannot hold. D27.
grep -rnE "#[0-9a-fA-F]{8}\b" --include="*.css" . | grep -v backup

# 13. Green used where the standard says blue-plus-check — rule 21. D26.
grep -rniE -- "--[a-z-]*(green|success|resolved)" --include="*.css" . | grep -v backup

# 14. The .e-con-inner reset — rule 18. Every page that styles an Elementor
#     container should appear here at least once.
grep -rn "e-con-inner" --include="*.css" . | grep -v backup
```

---

## 14. Summary card

### Type

| Role | Family | Weights | Loaded by |
|---|---|---|---|
| **Everything a person reads** | **Figtree** | **400–700** | The live WordPress theme, inherited. Inside this repo, the preview harness only. |
| Machine / record voice | `ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace` | 400–700 | Nothing — system stack. (Except `home-page-popup`, which downloads JetBrains Mono — see D3.) |
| Form & report display | `"Barlow Condensed", "Oswald", "Arial Narrow", sans-serif` | 600/700/800 upright, 700/800/900 italic | JS `loadFont()`, forms and modals only |

### Colour

| Role | Token | Value | Notes |
|---|---|---|---|
| **Brand — fills, buttons, graphics** | `--xx-accent` | `#0c68ff` | 4.7:1 on white. A fill, not text. |
| **Brand — as text on light** | `--xx-accent-ink` | `#0a58d6` | 6.2:1 on white. |
| **Brand — as text on dark** | `--xx-accent-on-dark` | `#6ea8ff` | 8.1:1 on `#070b18`. |
| Headings | `--xx-heading` | `#0d1330` | 18.2:1 on white. |
| Body copy | `--xx-text` | `#5b6478` | 5.9:1 on white. |
| Headings on dark | `--xx-on-dark` | `#ffffff` | |
| Body on dark | `--xx-on-dark-body` | `#c3cadb` | 12.0:1 on `#070b18`. |
| Meta on dark — **the floor** | `--xx-on-dark-muted` | `#9aa3bd` | 7.8:1 on `#070b18`. Nothing dimmer for real copy. |
| Risk — "scored and prioritized" | `--xx-risk` / `-ink` / `-on-dark` | `#f2a516` / `#9a5b00` / `#ffc24d` | Two sites per page, always with a word or a shape. |
| Unjoined event | `--xx-event` / `-on-dark` | `#8a96b3` / `rgba(160, 176, 214, 0.45)` | 3.0:1 — decoration only, never the sole carrier. |
| Resolution | *(none)* | blue + a check glyph | **Never green.** |
| Borders | `--xx-border` / `--xx-border-dark` | `#e6eaf2` / `rgba(255, 255, 255, 0.10)` | |

### Backgrounds

| Ground | Token | Value | Rule |
|---|---|---|---|
| Default | `--xx-bg` | `#ffffff` | Declared on every section root, white included. |
| Tint alternate | `--xx-bg-tint` | `#f6f8fc` | Keeps two white sections from merging. No fourth ground. |
| Night | `--xx-night` | `#070b18` | The section ground on a `--dark` section. |
| Night-2 | `--xx-night-2` | `#0d1330` | Gradient far end; raised chips on night. |
| Console | `--xx-console` | `#111a3a` | Console bodies only. |
| Card on dark | — | `rgba(255, 255, 255, 0.03–0.05)` | Hairline border, **no drop shadow**. |
| Tick gridlines | `--xx-tick` / `--xx-tick-major` | `rgba(255,255,255,0.05)` / `0.08` | Dark grounds only, 48 / 192px pitch. |
| Any gradient | — | — | **Solid `background-color` first, same rule.** Elementor blanks lazy backgrounds. |
