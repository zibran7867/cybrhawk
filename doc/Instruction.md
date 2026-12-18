# cybrHawk — Typography & Font Standard

> **Read this before writing or editing any HTML, CSS or JS in this repository.**
> Every line reference below was read out of the working tree, not inferred.
> If a task contradicts this file, say so before building it.

---

## 1. The weight scale

**Figtree is the font of this site.** The loaded range is **400–700**.

| Weight | Name | Used for | Seen at |
|---|---|---|---|
| 400 | Regular | Body copy, paragraphs, list items, table cells. Rarely written — text inherits it. | [artex.css:438](../Artex/artex.css#L438), [HawkStrike.css:353](../HawkStrike/HawkStrike.css#L353) |
| 500 | Medium | Labels, captions, secondary nav, muted meta text | [mega-menu.css:19](../components/mega-menu/mega-menu.css#L19), [hawk-int.css:3024](../HawkINT/hawk-int.css#L3024) |
| 600 | SemiBold | Card titles, buttons, link lists, chips, small headings | [HawkSight.css:227](../HawkSight/HawkSight.css#L227), [artex.css:176](../Artex/artex.css#L176) |
| 700 | Bold | H1 / H2 / H3, stat numbers, emphasis | [second-section.css:54](../enterprise-operations-intelligence/seconn-section/second-section.css#L54), [mega-menu.css:137](../components/mega-menu/mega-menu.css#L137) |

Repo-wide census of `font-weight` in `.css` / `.html` / `.js`:

```
  8 × 400     63 × 500    207 × 600    252 × 700
  1 × 650 ← off-scale     14 × 800 ← see §4 and §6     1 × 900 ← see §4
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
[HawkSight.css:121](../HawkSight/HawkSight.css#L121) · [HawkStrike.css:69](../HawkStrike/HawkStrike.css#L69) ·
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
[HawkStrike.html:170-176](../HawkStrike/HawkStrike.html#L170-L176) · [HawkSight.html:328-336](../HawkSight/HawkSight.html#L328-L336) ·
[artex.html:107-113](../Artex/artex.html#L107-L113) · [udc.html:63-69](../udc/udc.html#L63-L69)

The clearest version of the comment is at [HawkSight.html:332-335](../HawkSight/HawkSight.html#L332-L335) — copy that wording.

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
[HawkSight.css:1037](../HawkSight/HawkSight.css#L1037) is a good one-liner.

### Per-page token table

| Page / folder | Token | Declared at | Scoped under |
|---|---|---|---|
| `siem-cloud/` | `--sc-mono` | [siem-cloud.css:80](../siem-cloud/siem-cloud.css#L80) | `.sc-section` ([:39](../siem-cloud/siem-cloud.css#L39)) |
| `siem-ndr/` | `--nd-mono` | [siem-ndr.css:85](../siem-ndr/siem-ndr.css#L85) | `.nd-section` ([:41](../siem-ndr/siem-ndr.css#L41)) |
| `siem-xdr/` | `--xd-mono` | [siem-xdr.css:86](../siem-xdr/siem-xdr.css#L86) | `.xd-section` ([:42](../siem-xdr/siem-xdr.css#L42)) |
| `incident-response/` | `--ir-mono` | [incident-response.css:90](../incident-response/incident-response.css#L90) | `.ir-section, .ir-callbar` ([:41-42](../incident-response/incident-response.css#L41-L42)) |
| `HawkSight/` | `--hsg-mono` | [HawkSight.css:92](../HawkSight/HawkSight.css#L92) | `.hsg-s06…s10` ([:59](../HawkSight/HawkSight.css#L59)) |
| `HawkStrike/` | `--hs-mono` | [HawkStrike.css:56](../HawkStrike/HawkStrike.css#L56) | `.hs-hero` ([:35](../HawkStrike/HawkStrike.css#L35)) |
| `Artex/` | `--ax-mono` | [artex.css:68](../Artex/artex.css#L68) | `.ax-s02…s06` ([:52](../Artex/artex.css#L52)) |
| `HawkINT/` | `--hk-font`, `--hk-mono` | [hawk-int.css:82-83](../HawkINT/hawk-int.css#L82-L83) | `:root` ([:37](../HawkINT/hawk-int.css#L37)) — ⚠ **two defects, §6** |
| `home-page-popup/` | `--cybrhawk-mono` | [home-page-popup.css:32](../home-page-popup/home-page-popup.css#L32) | `.cybrhawk-pop-portal` ([:18](../home-page-popup/home-page-popup.css#L18)) — ⚠ **downloads a font, §6** |
| `services/`, `udc/` | *(none)* | — | These pages ship with no mono token at all. |
| `components/*` | *(none)* | — | Mega-menu, sticky-nav and footer-badges declare **no `font-family` at all** — pure inherit. Keep it that way. |

Three places inline a mono stack instead of using a token — see §6.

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

## 5. Hard rules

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
   shows the right way; most of that file does not (§6).
7. **Mono stays in its lane** (§3). Headings and paragraphs are always Figtree.
8. **Keep the preview-only font block out of the Elementor paste.**
9. **Layout must never depend on a font having loaded.** Figtree arriving late
   re-wraps copy, so any JS that measures text re-measures on resize and on
   `document.fonts.ready` — [siem-xdr.js:839-840](../siem-xdr/siem-xdr.js#L839-L840)
   is the only implementation in the repo and is the pattern to copy.

---

## 6. Known deviations — debt, do not copy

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

---

## 7. Pre-ship checklist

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

---

## 8. Self-audit commands

Run from the repo root. Each should return only the known deviations in §6.

```bash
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
```

---

## 9. Summary card

| Role | Family | Weights | Loaded by |
|---|---|---|---|
| **Everything a person reads** | **Figtree** | **400–700** | The live WordPress theme, inherited. Inside this repo, the preview harness only. |
| Machine / record voice | `ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace` | 400–700 | Nothing — system stack. (Except `home-page-popup`, which downloads JetBrains Mono — see D3.) |
| Form & report display | `"Barlow Condensed", "Oswald", "Arial Narrow", sans-serif` | 600/700/800 upright, 700/800/900 italic | JS `loadFont()`, forms and modals only |
