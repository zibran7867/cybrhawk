# Build the CybrHawk Cybersecurity Services page: `services/service.{js,css,html}`

## 1. The job

Build the **Cybersecurity Services** page for cybrhawk.com (slug: TODO confirm, suggested `/cybersecurity-services/`). It expands the fifth homepage solution card ("Cybersecurity Services · Expertise. Readiness. Resilience.") into a full page covering its nine services:

1. 24/7 Managed SOC
2. Incident Response & Digital Forensics
3. Cyber Command Center
4. Risk Assessments
5. Penetration Testing
6. Security Assessments
7. Compliance Readiness
8. Website Accessibility Assessment
9. Professional Services

It covers sections 01–11 below. The copy is in **Appendix A**, already shaped for the CONTENT block. **It is a draft.** It reuses approved wording from the homepage card and the IR page wherever possible, and every line that still needs business sign-off has a `TODO` beside it.

**Penetration Testing gets one slim strip (section 07) and nothing more.** It has a full presentation in HawkStrike (Offensive Security). Here it appears in the service index (02), in the lifecycle map (03) and in a single-row strip that hands the reader off to HawkStrike. Don't give it a deep-dive section, a feature list or a visual.

**Out of scope: the FAQ and the final call to action.** The site already has a closing CTA component, which sits directly after section 11. Its copy is in **Appendix B** for the editor to paste. Section 11 must end on white with its normal bottom padding, so whatever follows joins without a seam.

| File | Status | What goes in it |
|---|---|---|
| `services/service.js` | exists, empty | Builds all 11 sections, each into its own Elementor container |
| `services/service.css` | exists, empty | Every style for the page, scoped to those containers |
| `services/service.html` | **create** | Local preview harness (not deployed) plus the Elementor setup notes (§9) |

Don't edit anything outside `services/`.

---

## 2. Read these before writing anything

The site runs on WordPress and Elementor. **The Elementor container markup is fixed, so we ship only JS and CSS.** The script finds an empty container by its CSS class, injects the section's markup, and the CSS styles that markup.

| Read | For |
|---|---|
| `incident-response/incident-response.{js,css}` + `IR-PAGE-PROMPT.md` | **The closest reference. Copy its architecture exactly:** the `SECTIONS` map, the `DARK` map, the CONTENT block, `ICONS` + `icon()`, `esc` / `nl2br` / `markup` / `pad`, `head()`, `button()`, `mount()`, per-builder try/catch in `buildAll()`, `reveal()`, `init()` with the 10s MutationObserver, and the shared visibility helper that pauses loops off screen or on a hidden tab. Section 05 here reuses its emergency `tel:` button and its "red means active incident only" rule. |
| `udc/udc.js` + `udc/udc.css` | The original reference build. Its `ICONS` map already has: `shield globe crosshair dashboard headset bank factory derrick network pylon droplet bolt truck medical city coins graduation endpoint cloud identity award file-check lock hourglass alerts timer layers cloud-shield bot plug radar link decide eye pulse shield-refresh clock check plus`. **Reuse those glyphs.** |
| `udc/UCD-PAGE-PROMPT.md` §2 "House conventions" | The JS and CSS rules. **They all apply here unchanged.** The summary in §3 is a reminder, not a replacement. |
| `home-page/five-solution-cards/five-solution-cards.js` | The source of the services card copy (title, tagline, line, capability list). Sections 01 and 02 must agree with it word for word where they overlap. |
| `HawkINT/hawk-int.css` | The dark-surface idiom: the console frame, the live dot, the mono stack and the `aria-hidden` decoration layer with `overflow: clip`. Sections 01, 04 and 07 are dark. |
| `enterprise-operations-intelligence/how-it-works/how-it-works.{js,css}` | Pipeline connectors drawn in CSS, which turn vertical on mobile. **Section 09 builds on this.** |

`enterprise-operations-intelligence/seconn-section/` is the exception: static HTML and ES6. **Don't copy its style.**

---

## 3. House conventions (summary; `udc/UCD-PAGE-PROMPT.md` §2 is the authority)

- **JS:** one IIFE, `"use strict"`, **ES5 only**: `var`, `function` and string concatenation. No arrow functions, template literals, `let`/`const`, classes or modules. Open the file with a comment block, then the `SECTIONS` map, then a **"Content (edit freely)"** block holding every visible string, URL and toggle. Every CONTENT string goes through `esc()` (or `markup()`/`nl2br()`) before it reaches HTML. In titles, `"\n"` becomes a line break and `[[double brackets]]` set that run in the accent. Builders are idempotent. A missing container or a throwing builder skips only that section.
- **CSS:** scope every rule under a section container class, with no bare element selectors and no global rules. Declare tokens once on `.cs-section`. Use `box-sizing: border-box` and `font-family: inherit`. The gutter is 24px, 22px at ≤980px and 18px at ≤520px. Reset `.e-con-inner` padding and max-width inside CS containers, the way udc.css does. Don't use `!important` without a comment saying why.
- **Figtree loads only up to weight 700.** Never use 800 or 900 on Figtree, because they fall back to Helvetica.
- **Icons:** inline SVG, `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.7"`, round caps and joins, `aria-hidden="true"`. New glyphs this page needs, drawn in the same style: `forensics` (magnifier over a document), `clipboard-check` (compliance), `scale` (risk), `toolbox` (professional services), `command` (command center: three stacked panes with a focus ring), `route` (engagement loop arrow).
- Comments explain *why*. Match the comment density of incident-response.js.

---

## 4. Design direction: "The Watch Floor"

Most security-services pages are the same thing: a blue hero, a padlock, and a 4×2 grid of identical icon cards with three bullet points each. **Don't build that.** This page should feel like walking onto a **security operations watch floor**: a place staffed every hour of the day, with a duty board on the wall showing who covers what and when.

The organising idea is **time**. Every service belongs to a **mode**, which says *when* it works for you:

| Mode | When | Services | Tone |
|---|---|---|---|
| **Prepare** | Before an attack | Risk Assessments, Security Assessments, Penetration Testing, Compliance Readiness, Website Accessibility Assessment (TODO: confirm its mode) | blue |
| **Defend** | Every hour of every day | 24/7 Managed SOC, Cyber Command Center | amber ("on watch") |
| **Respond** | When something gets through | Incident Response & Digital Forensics | red (active incident only, same as the IR page) |
| **Support** | Across every stage | Professional Services | slate |

The mode is the page's information architecture *and* its colour system. Every service root sets `--cs-tone` from its mode, and its eyebrow light, mode chip, number and small markers read from that. **A mode is never shown by colour alone.** It always has its mono label (`PREPARE`, `DEFEND`, `RESPOND`, `SUPPORT`) too.

### 4.1 Typography: three voices, each with one job

- **Display voice: "Big Shoulders Display"** (Google Fonts, weights 600 and 800). It's a condensed, upright face drawn from Chicago street and transit signage, so it reads like control-room wall signage without looking like a sci-fi "cyber" font. Use it **only** for the H1, the H2s, the service names on the index board (02) and big numerals. Never use it for body text or anything under 22px.
  - Declare it once as `--cs-display: "Big Shoulders Display", "Figtree", sans-serif;`. If the business rejects the extra font, deleting the font load must leave a clean page that falls back to Figtree 700 (add `letter-spacing: -0.02em` in that fallback). Write the CSS so this works: no layout may depend on the condensed width, and nothing may overflow.
  - Display headings use weight 800, `text-transform: none` (title case from the copy), line-height 0.95–1.0 and letter-spacing −0.005em. Its condensed width lets the H1 run large.
- **Reading voice: Figtree** (the site font, 400–700) for body, card titles (H3), buttons and lists.
- **Record voice: mono** (`--cs-mono: ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace`, no download) **only** for eyebrows, mode chips, service numbers ("01"), time labels ("00:00", "24/7") and the hero dial labels.
- Scale:
  - **H1:** `clamp(48px, 7vw, 104px)`, display 800, line-height 0.95
  - **H2:** `clamp(36px, 4.8vw, 64px)`, display 800, line-height 1.0, `text-wrap: balance`
  - **H3:** Figtree 700, `clamp(19px, 1.6vw, 22px)`, line-height 1.25
  - **Eyebrow (mono):** 12.5px, weight 600, uppercase, letter-spacing 0.14em, preceded by an 8×8px square in `--cs-tone`
  - **Body:** `clamp(16px, 1.3vw, 18px)`, line-height 1.65, `text-wrap: pretty`

### 4.2 Colour and grounds

The palette is **ink, paper and signal lights**. A deep watch-floor ink and a warm "duty log" paper do most of the work; the mode colours are small, sharp signal lights, never large fills. The site blue `#0c68ff` stays the action colour for every button and link.

The warm paper ground (`#f4f1ea`) is deliberate. Every other page uses the cool `#f8f9fd` tint, and this page should feel like a printed operations manual. It's a single token, so it can be swapped back if the business objects.

| # | Section | Ground |
|---|---|---|
| 01 | Hero | Dark ink `#070d1c` → `#0b1530`, a 24-hour radial tick pattern ghosted behind the dial at 4% opacity, and one amber glow (`rgba(232,163,23,.14)`) behind the dial. **No blue-purple gradient.** |
| 02 | Service board | Paper `#f4f1ea` with faint horizontal rules every 56px (`repeating-linear-gradient`), like a duty log |
| 03 | Lifecycle | White |
| 04 | Defend | Dark ink `#070d1c` plus a fine 1px dot grid at 6%, masked to fade at the edges |
| 05 | Respond | White, with a 3px top rule in `--cs-respond` across the full width (the only red ground detail) |
| 06 | Prepare | Paper `#f4f1ea` |
| 07 | Penetration Testing strip | Ink `#0b1530` with a diagonal hatch at 4%. A slim band, not a full section. |
| 08 | Website Accessibility Assessment | Tint `#f8f9fd` (the paper token in the code) |
| 09 | Professional Services | White |
| 10 | How we work | Paper `#f4f1ea` with a single soft blue radial off the right edge |
| 11 | Why CybrHawk | **White.** It is the last section built here. |

No two neighbouring sections share a ground. All decoration sits in an `aria-hidden` layer with `pointer-events: none`. Any section whose decoration bleeds past its edges gets `overflow: clip`.

### 4.3 Motion: one orchestrated moment, one flourish, then quiet

- **Page load (hero): the watch comes on.** The 24 ticks around the hero dial light up clockwise, 28ms apart. Alongside that, a staggered copy reveal plays with `animation-delay`: eyebrow at 0ms, H1 line 1 at 80ms, H1 line 2 at 180ms, subheadline at 280ms, the three-word tagline at 340ms (each word +60ms), buttons at 460ms. Then the "now" hand eases from 00:00 to the viewer's local time (from `new Date()`, computed once, never ticking) and the amber "On watch" dot starts its slow pulse. Each copy item fades up 16px over 0.7s on `cubic-bezier(.22,1,.36,1)`.
- **Section 02: the board flips in.** When the board scrolls into view, each row turns in like a split-flap panel: `rotateX(-90deg) → 0` with `transform-origin: top`, staggered `i × 70ms`, once. Only `transform` and `opacity` animate.
- **Section 03:** the feedback loop arrow draws once (`stroke-dashoffset`, about 1.4s) when it enters the viewport.
- **Everything else:** the standard reveal (`opacity 0 → 1`, `translateY(20px) → none`, staggered by an inline `--i`).
- **Micro-interactions:** buttons lift 2px. Board rows slide their arrow 4px right and darken their rule on hover/focus. Linked cards lift 4px. Nothing else moves on its own.
- **Animate only `transform`, `opacity` and `stroke-dashoffset`.** Don't use scroll listeners. Under `prefers-reduced-motion: reduce`, everything is visible at once, the hand sits at the current hour, all ticks are lit, nothing pulses or loops, and nothing translates on hover.

### 4.4 Avoid

- Padlocks, hooded hackers, glowing globes, binary rain, circuit-board traces, shields with checkmarks, and purple or violet gradients
- **An eight-card icon grid.** The eight services appear as a duty board (02), a time map (03) and then mode-specific layouts. Each section's layout must differ from the section above it.
- Fake telemetry: invented hostnames, IPs, alert counts, "threats blocked" counters or live-looking numbers. The hero dial shows the viewer's real local time and words from the copy, nothing else.
- Invented statistics, SLAs or response-time promises ("15-minute response"), analyst head counts, "follow-the-sun" or global-office claims, customer logos, certifications, testimonials, or "most popular" badges
- Neon "cyber" fonts (Orbitron, Audiowide, Chakra Petch), and Inter, Roboto, Space Grotesk or Arial anywhere

---

## 5. Design tokens: declare them once, on `.cs-section`

These are starting values. **Verify every text pair**: 4.5:1 for text, 3:1 for UI parts and graphics, including on the paper ground. Note each measured ratio in a comment, as udc.css does.

```css
/* Brand / action */
--cs-accent:         #0c68ff;   /* buttons, links, large display accents */
--cs-accent-hover:   #0a58d6;
--cs-accent-ink:     #0a58d6;   /* blue AS TEXT on white/paper */
--cs-accent-on-dark: #6ea8ff;

/* Modes: each has a signal (fill/graphics), an ink (small text on light) and an on-dark ink */
--cs-prepare:         #0c68ff;  --cs-prepare-ink:  #0a58d6;  --cs-prepare-on-dark: #6ea8ff;
--cs-defend:          #e8a317;  --cs-defend-ink:   #8a5a00;  --cs-defend-on-dark:  #f5b941;
                                /* #e8a317 fails as text on white; never use it for text on light */
--cs-respond:         #d92d2d;  --cs-respond-ink:  #c42525;  --cs-respond-on-dark: #ff7a7a;
--cs-support:         #5b6478;  --cs-support-ink:  #4a5266;  --cs-support-on-dark: #9aa3bd;

/* Grounds and neutrals */
--cs-ink:            #070d1c;   /* darkest ground */
--cs-ink-2:          #0b1530;
--cs-paper:          #f4f1ea;   /* warm duty-log ground: verify --cs-text on it (target ≥5:1) */
--cs-paper-rule:     #e6e0d3;
--cs-bg:             #ffffff;
--cs-heading:        #0d1330;
--cs-text:           #5b6478;
--cs-on-dark:        #ffffff;
--cs-on-dark-body:   #c3cadb;
--cs-on-dark-muted:  #9aa3bd;   /* nothing dimmer for real copy on dark */
--cs-border:         #e6eaf2;
--cs-border-dark:    rgba(255,255,255,.10);

/* Type */
--cs-display: "Big Shoulders Display", "Figtree", sans-serif;
--cs-mono:    ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;

/* Shape and space */
--cs-shadow:        0 1px 2px rgba(13,19,48,.04), 0 8px 24px rgba(13,19,48,.05);
--cs-shadow-hover:  0 2px 4px rgba(13,19,48,.05), 0 16px 38px rgba(13,19,48,.10);
--cs-radius:        14px;
--cs-radius-sm:     8px;
--cs-measure:       1320px;
--cs-gutter:        24px;       /* 22px ≤980px, 18px ≤520px */
--cs-pad-y:         clamp(56px, 7vw, 104px);
--cs-gap:           clamp(16px, 1.6vw, 24px);

/* Per-section / per-item, set on each root */
--cs-tone:          var(--cs-accent);
```

Dark sections (01, 04, 07) get a `.cs-section--dark` modifier that swaps headings to `--cs-on-dark`, body to `--cs-on-dark-body`, borders to `--cs-border-dark` and every ink to its `*-on-dark` version. Cards on dark are `rgba(255,255,255,.04)` with a `--cs-border-dark` border and no drop shadow.

Use **sharp corners on the board and spec sheets** (02, 06: `--cs-radius-sm`, more document than app) and the softer `--cs-radius` only on cards (04, 08).

---

## 6. Architecture and section specs

Each section has its **own empty Elementor container**: Full Width, padding 0, no background, with its class in CSS Classes. On build, the JS also adds `cs-section` (and `cs-section--dark` where relevant), so editors only ever type one class.

| # | Section | Container class | Root block | Ground | Layout |
|---|---|---|---|---|---|
| 01 | Hero | `cs-hero` | `.cs-hr` | dark | split + 24h dial |
| 02 | Service board | `cs-board` | `.cs-bd` | paper | full-width duty board (rows) |
| 03 | Lifecycle | `cs-lifecycle` | `.cs-lc` | white | three uneven columns + support band + loop |
| 04 | Defend: SOC + Command Center | `cs-defend` | `.cs-df` | dark | asymmetric 7/5 panels |
| 05 | Respond: IR & Digital Forensics | `cs-respond` | `.cs-rs` | white | sticky copy left, two case-file lists right |
| 06 | Prepare: Risk, Security, Compliance | `cs-prepare` | `.cs-pp` | paper | stacked spec sheets |
| 07 | Penetration Testing strip | `cs-pentest` | `.cs-pt` | dark | single-row band |
| 08 | Website Accessibility Assessment | `cs-access` | `.cs-ac` | tint | audit report: head + stat, ruled ledger, process + deliverables sheet, closing band |
| 09 | Professional Services | `cs-pro` | `.cs-ps` | white | bento (2 large + 3 small) |
| 10 | How we work | `cs-engage` | `.cs-en` | paper | 4-step stepper with return loop |
| 11 | Why CybrHawk | `cs-trust` | `.cs-tr` | white | editorial columns + platform links |

Element classes take the form `cs-xx__name` and modifiers `cs-xx__name--mod`. Every `id` is prefixed `cs-`.

**Service anchors.** Each service's detail block carries a stable id, which the board (02) and the lifecycle map (03) link to: `cs-soc`, `cs-ir`, `cs-ccc`, `cs-risk`, `cs-pentest`, `cs-assess`, `cs-compliance`, `cs-access`, `cs-pro`. Anchor targets get `scroll-margin-top: 96px` so the heading clears the sticky site header.

Every CTA and `tel:` link carries `data-cs-cta="<placement>"` (`hero-primary`, `hero-secondary`, `board-<id>`, `respond-call`, `respond-ir`, `pentest`, `access`, `pro`, `trust-<product>`) so marketing can track clicks in GTM without code changes.

**Copy rules.** All copy comes from Appendix A. "Eyebrow" is the section label; "title" is the H2. **Don't invent copy.** A CONTENT string left empty (`""`) isn't rendered, and neither is its wrapper. A link with an empty `href` isn't rendered at all.

### 6.1 · 01 Hero (`.cs-hero` → `.cs-hr`)

- This is the only `<h1>` on the page. If the template prints the WordPress page title as a second H1, hide it in Elementor's page settings (put this in the §9 notes).
- **Desktop (≥1025px):** two columns, copy about 1.1fr (620px cap) and dial about 0.9fr. Copy is vertically centred. Minimum height `min(88vh, 860px)` and never a fixed height.
- **Copy column, in order:** the mono eyebrow, the H1 (two lines, line 2 in `[[accent]]` rendered in `--cs-defend-on-dark`, amber "on watch"), the subheadline, the **three-word tagline** "Expertise. Readiness. Resilience." as a mono row separated by thin vertical rules, then two buttons: primary (solid blue) and secondary (ghost, white 1px border) jumping to `#cs-board`.
- **The dial (signature visual)**, inline SVG in an `aria-hidden` wrapper, square, max 520px:
  - An outer ring of **24 hour ticks**, every sixth one longer and labelled in mono (`00`, `06`, `12`, `18`), drawn in `--cs-on-dark-muted`. Lit ticks are `--cs-defend-on-dark`.
  - **Three arc segments** just inside the ring for the three modes, labelled along the arc: `PREPARE` (blue), `DEFEND` (amber, a full 360° thin track, because it never stops), `RESPOND` (red, a short arc). Mode is also carried by the label, not just the colour.
  - A **"now" hand** pointing to the viewer's current local hour, with a small mono readout in the centre: the current time as `HH:MM` and below it `ON WATCH` beside a pulsing amber dot. Compute it once on build and don't tick.
  - On ≤1024px the dial moves **below** the copy at 360px max and centred. On ≤520px it drops to 280px and the tick labels hide.
- **Don't** put fake data in the dial: no alert counts, no "threats blocked", no IP addresses.

### 6.2 · 02 Service board (`.cs-board` → `.cs-bd`)

The page's table of contents, styled like a watch-floor duty board. **This is the only place all nine services appear as equals.**

- Section head: eyebrow, H2 and intro, left-aligned, 720px max.
- Below it, a **board**: a `<ol>` of nine rows, full measure, each row a single link to its service anchor. Each row is a CSS grid:
  `number (mono, 56px) | service name (display 800, clamp(24px, 2.6vw, 36px)) | one-line summary (Figtree) | mode chip (mono, bordered, tone-coloured ink) | arrow`
- Rows are separated by 1px `--cs-paper-rule` rules. There are **no card boxes**. On hover/focus the row's rule turns `--cs-tone`, the background tints to `rgba(255,255,255,.55)` and the arrow slides 4px.
- Rows with `status` set (SOC and Command Center: `"24/7"`) show a small amber **live dot + "24/7"** in mono beside the name.
- The Penetration Testing row links to `#cs-pentest` like all the others. It isn't treated differently here.
- A board header row above the list (mono, uppercase, `--cs-text` at 11.5px): `No. · Service · What it does · Mode`. It's `aria-hidden` because each row's content is self-describing.
- **≤980px:** summary moves under the name, and the mode chip moves to the top right of the row. **≤520px:** number and chip share the first line, then name, then summary, and the arrow hides (the whole row stays the link).
- Flip-in motion is described in §4.3.

### 6.3 · 03 Lifecycle: "Before, during and after" (`.cs-lifecycle` → `.cs-lc`)

- Section head centred, 760px max.
- **Three columns with uneven widths** (≈ 1.35fr / 1fr / 0.85fr, because Prepare holds four services and Respond holds one). Each column has:
  - a mono time label at the top (`BEFORE`, `ALWAYS ON`, `WHEN IT HAPPENS`) with a tone square
  - the mode name as H3, then one sentence
  - the services in that mode as a `<ul>` of anchor links (Figtree 600, with an arrow on hover)
  - a 3px top border in the mode's tone
- **Support band** under all three columns, spanning the full width: a paper-coloured bar holding the Support mode label, the line about Professional Services and its link. It shows that Professional Services cuts across every stage.
- **Feedback loop:** a thin SVG arrow curves from the Respond column back over the top to the Prepare column, with the mono caption from CONTENT ("Every incident sharpens the next assessment"). It draws once on enter (§4.3). It's decorative (`aria-hidden`), and the caption is repeated as visible text under the band for screen readers and mobile.
- **≤980px:** the columns stack in order Prepare → Defend → Respond. The loop arrow hides and the caption stays visible as text.

### 6.4 · 04 Defend: SOC + Command Center (`.cs-defend` → `.cs-df`), dark

- Section head left: eyebrow (amber tone), H2, intro.
- **Two panels, asymmetric 7/5.** The left panel is `id="cs-soc"`, the right is `id="cs-ccc"`. Each panel has the mono mode chip `DEFEND`, a `24/7` live tag, an H3 (service name), a paragraph, a `<ul>` of capabilities with small amber check glyphs, and an optional text link (rendered only if its `href` is set).
- **SOC panel visual: "the shift strip."** At the top of the panel, a horizontal strip of **24 equal segments** (one per hour), all lit in amber, with mono labels `00:00` at the left end and `24:00` at the right, and the caption `NO GAPS IN COVERAGE` (from CONTENT). Mark the viewer's current hour with a small caret. It is `aria-hidden`; the caption appears in the visible copy. On ≤520px it shows 12 segments, two hours each.
- **Command Center panel visual: "one picture."** Three slightly offset stacked panes (CSS only, `--cs-border-dark` outlines) labelled in mono from CONTENT: `THREATS`, `INCIDENTS`, `EXPOSURE`. They converge on a front pane labelled `ONE VIEW`. It's decorative and `aria-hidden`.
- **≤1024px:** the panels stack, SOC first.

### 6.5 · 05 Respond: Incident Response & Digital Forensics (`.cs-respond` → `.cs-rs`, `id="cs-ir"`)

Red appears here because this is active-incident territory. **Use it only for the eyebrow light, the section's top rule, the mode chip and the emergency button.** Nowhere else.

- **Desktop:** two columns. **Left (sticky at `top: 120px` on ≥1025px):** eyebrow, H2, paragraph, then two CTAs: the **emergency call button** (solid `--cs-respond`, white text, phone icon, number in mono, `tel:+19543244750`, the same treatment as the IR page banner button), and a ghost link to the full IR page.
- **Right:** two "case-file" blocks stacked, each a white panel with a folder-tab label on its top left in mono (`IR` and `DFIR`), an H3 and a `<ol>` of four phases. Each item has a mono step number and a short line.
- **≤1024px:** single column. Sticky turns off. CTAs sit under the paragraph.
- This section is deliberately shorter than the IR page. It summarises and links out.

### 6.6 · 06 Prepare: Risk, Security and Compliance (`.cs-prepare` → `.cs-pp`)

- Section head left: eyebrow (blue tone), H2, intro.
- Three **spec sheets**, stacked vertically, each one a full-width block that reads like a page in an assessment report. They carry the ids `cs-risk`, `cs-assess` and `cs-compliance`. Each sheet is a 3-column grid:
  - **Column 1 (≈ 0.9fr):** mono number + `PREPARE` chip, H3 (service name), paragraph
  - **Column 2:** mono label "What we look at" (an `h4`), then a `<ul>`
  - **Column 3:** mono label "What you get" (an `h4`), then a `<ul>` whose markers are small `file-check` glyphs, because these are the deliverables
- Sheets have a white fill, a 1px `--cs-paper-rule` border, `--cs-radius-sm` corners and a thin blue left rule, and look like stacked paper with a 6px offset shadow line (no blur).
- **Compliance sheet only:** an optional row of framework chips under its paragraph (`CONTENT.prepare.items[2].frameworks`). **It defaults to an empty array and renders nothing until the business confirms the list** (see the TODO in Appendix A).
- **≤980px:** each sheet turns into a single column, with the two lists side by side down to 640px and then stacked.

### 6.7 · 07 Penetration Testing strip (`.cs-pentest` → `.cs-pt`, `id="cs-pentest"`), dark

**Keep this small. It's a hand-off, not a feature.**

- A single horizontal band, vertical padding `clamp(28px, 3.5vw, 44px)` (about a third of a normal section). One row: crosshair icon in a 44px tone-bordered square, the `PREPARE` chip, the H2 "Penetration Testing" set at **H3 visual size** (Figtree 700, ~24px, using a `.cs-pt__title` class; it stays an `h2` for the outline), one sentence, then a ghost button "Explore HawkStrike" on the right.
- No list, no visual, no second paragraph.
- **≤760px:** stacks left-aligned, and the button goes full width.
- If `CONTENT.pentest.href` is empty, the button isn't rendered (the URL is a TODO).

### 6.8 · 08 Website Accessibility Assessment (`.cs-access` → `.cs-ac`, `id="cs-access"`)

**The copy is verbatim from the approved PDF ("CybrHawk Website Accessibility Assessment") and is an exception to the house style:** no Oxford comma, "does not", title-case H3s, "CybrHawk’s" with a curly apostrophe. Don't reword, re-punctuate, shorten or re-case it (no `text-transform` on its strings). Splitting a sentence across elements, `\n`, `[[…]]` and the page's system labels (mode chip, service number) are allowed.

- **Ground:** tint, between the dark pentest strip and white Professional Services. **Mode:** Prepare (TODO: confirm). No red.
- The root is a `<section aria-labelledby="cs-access-title">`. It has one H2 and five H3s: What We Assess, Our Process, What You Get, Why CybrHawk, Make Your Website Accessible to Everyone.
- **Head row (≥1025px):** the head on the left (720px max: service tag with no icon, eyebrow, H2, intro). On the right is the **stat block**: "About" / "1 in 6" (larger than the H2, in the accent) / the label, as three spans of one `<p>`, then an `aria-hidden` pictogram of six people with the first filled, inside a white block with a 2px dashed accent ring 6px outside it (decoration, not focusable). The stat precedes the intro in the DOM at every width, because the intro's "them" refers to it. Below 1025px it sits above the intro.
- Every `<strong>` lead-in (with its colon) is set on its own line as its row's title. Only the layout splits it; the text is unchanged.
- **What We Assess:** a ruled two-column `<ul>` ledger (not cards) with a hairline between the columns. Each row has a 44px soft-blue icon tile, then the lead-in and text. The first row (standards) spans both columns as a white scope line with a blue left rule. One column at ≤760px.
- **Process + deliverables, 5fr / 7fr:** "Our Process" is a compact vertical `<ol>` with numbers 01–04 on a thin line. "What You Get" is a white report sheet like the Prepare sheets, with a turned-down top corner and its four items two by two (one column at ≤640px), each with a `file-check` marker. They stack at ≤980px.
- **Closing band:** white, with a 3px accent top rule, 7fr / 5fr. "Why CybrHawk" on the left; on the right, on `--cs-accent-soft`, the CTA H3, its line and one primary button (`data-cs-cta="access"`, label TODO). It stacks at ≤760px, and the button goes full width at ≤520px.
- Focus ring in this section is the solid `--cs-accent-ink` (7.2:1), not the shared 45% ring.

### 6.9 · 09 Professional Services (`.cs-pro` → `.cs-ps`, `id="cs-pro"`)

- Section head left with the `SUPPORT` chip: eyebrow, H2, intro.
- **Bento grid, 5 items:** a 6-column grid with the first two items spanning 3 columns each (large: icon, H3, two-line text) and the next three spanning 2 columns each (small: icon, H3, one line). Cards are white with `--cs-border`, `--cs-radius` and `--cs-shadow`, and lift 4px on hover only if they have a link.
- The large cards get a faint oversized display numeral (`01`, `02`) in the bottom-right corner at 6% opacity (`aria-hidden`).
- A CTA row under the grid: one primary button from CONTENT.
- **≤980px:** 2 columns (large cards full width). **≤520px:** 1 column.
- The item list is **draft** (see Appendix A). Every item must be removable from CONTENT without breaking the grid. With 3 or 4 items the grid must still look intentional: below 5 items, use equal spans.

### 6.10 · 10 How we work (`.cs-engage` → `.cs-en`)

- Section head centred.
- **A four-step horizontal stepper** (`<ol>`): Scope → Assess → Operate → Improve. Each step has a mono number in a 48px circle on the connector line, an H3 and one line. Connectors are CSS lines between the circles, as in `how-it-works`.
- **The return loop:** from step 4 a thin dashed arrow curves under the stepper back to step 2, with a mono caption from CONTENT ("Continuous, not one-and-done"). It's decorative (`aria-hidden`); the caption is visible text.
- **≤980px:** a vertical stepper with the line on the left. The loop turns into a short dashed return arrow beside steps 4 → 2, or hides with the caption kept as text.

### 6.11 · 11 Why CybrHawk (`.cs-trust` → `.cs-tr`)

- **Editorial two-column:** left (≈ 0.9fr, sticky on ≥1025px) eyebrow + H2 + paragraph. Right: a `<ol>` of four commitments, each with a large display numeral in `--cs-accent`, an H3 and a line, separated by `--cs-border` rules.
- Under the commitments, a **"Powered by"** row: mono label, then four small linked chips for the platforms (`Unified Cyber Defense`, `HawkINT`, `HawkStrike`, `HawkOps`), each with its homepage icon (`shield`, `globe`, `crosshair`, `dashboard`). A chip with an empty `href` renders as plain text, not a link.
- **Ends on white with the normal bottom padding.**

---

## 7. Accessibility (required)

- **Headings:** exactly one `h1` (hero). Sections 02–11 each get an `h2` (ten in all, including the pentest strip's visually small one). Section 08 has five `h3`s and no `h4`. Services, columns, steps and commitments get `h3`. The "What we look at" / "What you get" labels in 06 are `h4`. Never skip a level. Everything inside `aria-hidden` visuals doesn't count.
- **Lists:** every list is a `<ul>`/`<ol>`: tagline, board rows, lifecycle services, capabilities, phases, sheet lists, bento items, steps, commitments, platform chips.
- **Board rows:** each row's accessible name reads naturally, e.g. "01, 24/7 Managed SOC, Continuous monitoring…, Defend, available 24/7". Build it from visible text, not a separate `aria-label` that could drift.
- **Phone link:** the visible text includes the number. `href="tel:+19543244750"`.
- **Contrast:** 4.5:1 for text and 3:1 for UI parts and graphics, on white, paper **and** dark grounds. Use only the `*-ink` and `*-on-dark` tokens for small coloured text, **never `--cs-defend` (#e8a317) as text on light**. Modes are never shown by colour alone.
- **Keyboard:** every interactive element has `:focus-visible { outline: 3px solid rgba(12,104,255,.45); outline-offset: 3px; }`, or `rgba(110,168,255,.7)` on dark grounds. Board rows show the full hover state on focus.
- **Reduced motion:** no load stagger, no tick sweep, no hand ease, no flip-in, no line draw, no pulse, no hover translate, no smooth scroll.
- **Links:** descriptive text, and no `href="#"` or `href=""`.

## 8. Robustness and performance

- No libraries, no jQuery, no CDNs and no icon fonts. The only extra request is the Big Shoulders Display font (§9 step 2).
- No scroll listeners. IntersectionObserver handles reveals, the board flip, the loop draws and pausing the hero pulse.
- `font-display: swap`. Reserve the H1 and H2 line boxes with line-height so the font swap doesn't shift the layout noticeably, and test with the font blocked.
- The "now" hand and the shift-strip caret use the viewer's local time, computed once. If `Date` throws, fall back to 00:00 silently.
- No fixed heights on anything that holds text.
- **No horizontal scroll at any width down to 320px.** Long names ("Incident Response & Digital Forensics", "Website Accessibility Assessment") must wrap cleanly on the board and in the lifecycle map at 320px.
- Running the script twice must not duplicate anything.
- If one container is missing or one builder throws, every other section still builds. Links to a missing section's anchor simply don't scroll (no error).

## 9. `service.html`: local preview harness

A full document, not deployed:
- `<!doctype html>`, `lang="en"`, the charset and viewport metas
- Figtree 400–700 **and** Big Shoulders Display 600 and 800 from Google Fonts (`display=swap`)
- `<link rel="stylesheet" href="service.css">`
- a tiny inline `<style>` for the preview only: `body { margin: 0; font-family: "Figtree", sans-serif; }`
- a fake 72px sticky site header bar, so anchor offsets can be checked
- eleven mock containers in page order (`<div class="e-con e-con-full cs-hero"></div>` and so on). Give two of them an inner `<div class="e-con-inner"></div>` so both host paths get exercised.
- a 400px grey block after section 11 labelled "Closing CTA component (not built here)"
- `<script src="service.js"></script>`

At the top, an HTML comment with the **Elementor setup steps**:
1. Create the 11 containers in the order of the §6 table: Full Width, padding 0, no background, class in CSS Classes.
2. Load Big Shoulders Display (600, 800) on this page only: Elementor → Custom Fonts, or the same snippet mechanism the homepage uses, scoped to this page. If it isn't loaded, the page falls back to Figtree.
3. Load `service.css` and `service.js` the same way the other pages' files are loaded.
4. Hide the page title if the template prints a second H1.
5. Paste Appendix B into the closing CTA component and Appendix C into the SEO plugin.
6. Point the homepage "Cybersecurity Services" card at this page's URL once it is live (outside this task).
7. Resolve every `TODO` in CONTENT before launch.

## 10. Don'ts

- Don't change the copy beyond Appendix A, and don't add claims it doesn't make.
- **Don't expand Penetration Testing** beyond the board row, the lifecycle link and the slim strip.
- Don't build the FAQ or the final CTA.
- Don't invent statistics, SLAs, response times, team sizes, locations, certifications, customer names, logos, testimonials or "popular" tags.
- Don't use red for anything except the Respond mode.
- Don't use font weights above 700 on Figtree, any font besides Figtree, Big Shoulders Display and the system mono stack, `!important` without a comment, global selectors, or any change outside `services/`.
- Don't put an unescaped CONTENT string into `innerHTML` or `insertAdjacentHTML`.
- Don't build an eight-card icon grid.

## 11. Acceptance checklist

Open `services/service.html` and confirm each point:

- [ ] Every section renders at **1440, 1280, 1024, 820, 768, 390, 360 and 320px**, and at each width `document.documentElement.scrollWidth === window.innerWidth`.
- [ ] Each section's layout differs from the one above it: split + dial, duty board, uneven columns + band, asymmetric panels, sticky split + case files, spec sheets, slim strip, audit report, bento, stepper, editorial columns.
- [ ] On load, the dial ticks light clockwise, the copy staggers in, and the hand settles on the viewer's current hour. It plays once.
- [ ] The board flips in once. All nine rows (01–09) link to their anchors, and each target heading lands visible below the fake header. Professional Services shows 09 on the board and in its own section.
- [ ] Every visible string in section 08 matches the PDF character for character, except the TODO-marked button label.
- [ ] Section 08 has zero axe violations, and a screen reader reads "About 1 in 6 people worldwide live with a disability." in order, before the intro.
- [ ] Penetration Testing appears as a board row, a lifecycle link and a single-row strip linking to HawkStrike, **and nowhere else**.
- [ ] With **reduced motion** on, everything is visible immediately and nothing moves.
- [ ] With the **Big Shoulders font blocked**, the page still looks finished in Figtree, with no overflow.
- [ ] Using only the **keyboard**, every board row, CTA and chip is reachable with visible focus on white, paper and dark grounds.
- [ ] Deleting any one mock container still builds the other ten with no console errors. Re-running the script adds no duplicates.
- [ ] The heading outline is one H1, ten H2s, then H3s (and H4s in 06).
- [ ] Contrast spot checks pass: `--cs-text` on paper, amber ink on white, mode chips on dark, muted text on dark.
- [ ] Every string matches Appendix A, curly apostrophes included.

Leave a `// TODO:` in CONTENT for every open item marked in Appendix A.

---

## Appendix A: copy (draft for approval), shaped for CONTENT

US spelling. Curly apostrophes (’) in all visible copy. `[[…]]` = accent run. `\n` = line break. Items marked **TODO** need business confirmation before launch; build them as given and leave the TODO comment in CONTENT.

### 01 Hero
- eyebrow: `Cybersecurity Services`
- title: `Expertise when and where\n[[your organization needs it.]]` *(from the homepage card)*
- text (**TODO:** approve the count change from "Eight"): `Nine services, one accountable team. CybrHawk analysts, responders, and assessors work alongside your staff — watching your environment around the clock, preparing you before an attack, and standing with you when one gets through.`
- tagline: `Expertise.` · `Readiness.` · `Resilience.` *(from the homepage card)*
- primary: `Talk to a Security Expert` → `https://cybrhawk.com/contact/`
- secondary: `Explore the Services` → `#cs-board`
- dial labels: `PREPARE`, `DEFEND`, `RESPOND`, `ON WATCH`

### 02 Service board (`id="cs-board"` on the section root)
- eyebrow: `The Service Board`
- title (**TODO:** approve the count change from "Eight"): `Nine services.\n[[One team on watch.]]`
- text: `Start with a single engagement or combine services into a full program. Every service is delivered by the same CybrHawk team, on the same platform, with one point of accountability.`
- header row: `No.` · `Service` · `What it does` · `Mode`
- rows:

| # | Service | Summary | Mode | Status | Anchor |
|---|---|---|---|---|---|
| 01 | 24/7 Managed SOC | Continuous monitoring, triage, and response — around the clock. | Defend | 24/7 | `#cs-soc` |
| 02 | Incident Response & Digital Forensics | Contain, investigate, and recover — with evidence that holds up. | Respond | | `#cs-ir` |
| 03 | Cyber Command Center | One operational picture for your leadership and security teams. | Defend | 24/7 | `#cs-ccc` |
| 04 | Risk Assessments | Know which risks matter most to your business — and why. | Prepare | | `#cs-risk` |
| 05 | Penetration Testing | Find the paths an attacker would take, before they do. | Prepare | | `#cs-pentest` |
| 06 | Security Assessments | An honest measure of your controls, architecture, and posture. | Prepare | | `#cs-assess` |
| 07 | Compliance Readiness | Get audit-ready, and stay that way. | Prepare | | `#cs-compliance` |
| 08 | Website Accessibility Assessment | Make your website usable for everyone and reduce your compliance risk. | Prepare (**TODO:** confirm) | | `#cs-access` |
| 09 | Professional Services | Experts to plan, deploy, and run your security program. | Support | | `#cs-pro` |

### 03 Lifecycle
- eyebrow: `How It Fits Together`
- title: `Before, during, and after\n[[every incident.]]`
- text: `Each service covers a different moment in your security. Together, they leave no gap between preparing for an attack and recovering from one.`
- columns:
  - Prepare: time `BEFORE` · H3 `Prepare` · `Find and fix weaknesses while there’s still time.` · links: Risk Assessments, Security Assessments, Penetration Testing, Compliance Readiness, Website Accessibility Assessment
  - Defend: time `ALWAYS ON` · H3 `Defend` · `Spot threats early and stop them before they spread.` · links: 24/7 Managed SOC, Cyber Command Center
  - Respond: time `WHEN IT HAPPENS` · H3 `Respond` · `Contain the damage, find the cause, and recover.` · links: Incident Response & Digital Forensics
- support band: label `SUPPORT · ACROSS EVERY STAGE` · `Professional Services — the specialists behind every stage, from planning and deployment to day-to-day operations.` · link `Explore Professional Services` → `#cs-pro`
- loop caption: `Every incident sharpens the next assessment.`

### 04 Defend
- eyebrow: `Defend · Around the Clock`
- title: `Eyes on your environment,\n[[every hour of every day.]]`
- text: `Attackers don’t keep office hours, and neither do we. Our analysts watch, investigate, and act — and our command center keeps everyone working from the same picture.`
- **SOC** (`id="cs-soc"`):
  - H3: `24/7 Managed SOC` · status `24/7`
  - text: `Our analysts monitor your environment continuously, separate real threats from noise, and act on them — so your team isn’t left sorting alerts at 3 a.m.`
  - list: `Continuous monitoring across endpoints, network, cloud, and identity` · `Alert triage and investigation by experienced analysts` · `Threat hunting informed by HawkINT threat intelligence` · `Containment actions agreed with you in advance` · `Clear escalation paths and regular reporting`
  - visual caption: `NO GAPS IN COVERAGE` · strip labels `00:00`, `24:00`
  - link: `See how our SOC works` → **TODO** URL (empty = hidden)
- **Command Center** (`id="cs-ccc"`):
  - H3: `Cyber Command Center` · status `24/7`
  - text: `A single operational view of your security — threats, incidents, exposure, and response — shared by your leadership and ours, so decisions are made on the same facts.`
  - list: `Live view of active threats and open incidents` · `Coordinated escalation and decision-making during major events` · `Executive briefings in business terms` · `One point of coordination across your teams, vendors, and CybrHawk`
  - visual labels: `THREATS`, `INCIDENTS`, `EXPOSURE`, `ONE VIEW`
  - link: **TODO** (empty = hidden)

### 05 Respond (`id="cs-ir"`)
- eyebrow: `Respond · When It Matters`
- title: `When something gets through,\n[[call in the responders.]]`
- text: `Our incident responders contain the threat, uncover how it happened, and help you recover. Our forensic investigators preserve the evidence your legal, insurance, and regulatory teams will ask for.`
- emergency button: `Get Emergency Help: 954-324-4750` → `tel:+19543244750` *(same number as the IR page; TODO swap if a dedicated hotline exists)*
- secondary: `Explore Incident Response` → `https://cybrhawk.com/incident-response/`
- case file `IR` · H3 `Incident Response` · phases: `Triage and scope the incident` · `Contain and eradicate the threat` · `Restore systems and operations` · `Review lessons and harden defenses`
- case file `DFIR` · H3 `Digital Forensics` · phases: `Collect and preserve evidence` · `Reconstruct the attack timeline` · `Identify root cause and impact` · `Document findings for legal and insurance`

### 06 Prepare
- eyebrow: `Prepare · Before an Attack`
- title: `Know where you stand\n[[before an attacker does.]]`
- text: `Clear, prioritized findings — not a stack of reports. Each assessment ends with what to fix first and how.`
- labels: `What we look at` · `What you get`
- **Risk Assessments** (`id="cs-risk"`):
  - text: `We identify the risks that matter most to your business, weigh their likelihood and impact, and help you spend where it counts.`
  - look at: `Critical assets and business processes` · `Threats relevant to your industry` · `Existing controls and gaps`
  - get: `A prioritized risk register` · `A practical remediation roadmap` · `An executive summary for leadership and the board`
- **Security Assessments** (`id="cs-assess"`):
  - text: `An independent review of how your security is designed, configured, and run, measured against recognized frameworks.`
  - look at: `Architecture and network design` · `Cloud and identity configuration` · `Policies, processes, and security operations`
  - get: `Findings ranked by severity` · `Specific, actionable fixes` · `A baseline to measure progress against`
- **Compliance Readiness** (`id="cs-compliance"`):
  - text: `We map your controls to the frameworks you’re held to, close the gaps, and help you prepare evidence before the auditor arrives.`
  - look at: `Applicable frameworks and regulations` · `Current controls and documentation` · `Evidence and audit trails`
  - get: `A gap analysis for each framework` · `A remediation plan with clear owners` · `Audit-ready documentation`
  - frameworks: `[]`. **TODO:** confirm which frameworks CybrHawk supports before adding any (candidates to ask about: NIST CSF, ISO 27001, SOC 2, HIPAA, PCI DSS, CMMC).

### 07 Penetration Testing strip (`id="cs-pentest"`)
- chip: `PREPARE`
- title: `Penetration Testing`
- text: `HawkStrike combines autonomous testing with expert-led engagements to find the paths an attacker would take — and shows you how to close them.`
- button: `Explore HawkStrike` → **TODO** HawkStrike page URL

### 08 Website Accessibility Assessment (`id="cs-access"`)
**Verbatim from the approved PDF. Do not reword, re-punctuate or shorten.** This copy is the exception to the US-spelling, Oxford-comma and curly-apostrophe notes above only in that it follows the PDF exactly (it has no Oxford comma; "CybrHawk’s" is curly).
- chip: `PREPARE` (**TODO:** confirm the mode; Prepare reads "Before an attack")
- eyebrow: `Website Accessibility Assessment`
- title: `Make your website usable for everyone\n[[and reduce your compliance risk.]]`
- stat (the PDF's first sentence, in three parts): `About` · `1 in 6` · `people worldwide live with a disability.`
- text: `When your website does not work for them, you lose customers, damage trust and increase your legal exposure. CybrHawk’s Website Accessibility Assessment finds the barriers that stop people from using your site and gives you a clear, prioritized plan to fix them.`
- H3 `What We Assess`:
  - `Standards compliance:` `We review your website against WCAG 2.1 and 2.2 (Levels A and AA), ADA, Section 508, EN 301 549 and the European Accessibility Act.`
  - `Automated and manual testing:` `Scanning tools catch common issues quickly. Our specialists then manually review your site to find the problems tools miss.`
  - `Assistive technology testing:` `We test key user journeys with screen readers such as NVDA, JAWS and VoiceOver, along with keyboard-only navigation and screen magnification.`
  - `Design and content:` `We check color contrast, image alt text, heading structure, link text, form labels, error messages, captions and readability.`
  - `Interactive elements:` `We test menus, pop-ups, sliders, forms, login pages, checkout flows and third-party widgets.`
- H3 `Our Process`:
  1. `Scope:` `We agree on the pages, user journeys and standards that matter most to your business.`
  2. `Test:` `We combine automated scans, expert manual review and assistive technology testing.`
  3. `Report:` `You receive clear findings, ranked by severity, with practical steps to fix each one.`
  4. `Verify:` `After your team makes fixes, we can re-test to confirm each issue is resolved.`
- H3 `What You Get`:
  - `Detailed findings report:` `Every issue is ranked by severity and mapped to the WCAG success criterion it fails.`
  - `Developer-ready guidance:` `Screenshots, affected code locations and clear steps to fix each issue.`
  - `Executive summary:` `A plain-language overview of your risk and priorities for leadership and compliance teams.`
  - `Re-testing (optional):` `Confirmation that fixes work as intended before you sign off.`
- H3 `Why CybrHawk`: `Accessibility and security have a lot in common. Both need careful testing, clear reporting and steady improvement. CybrHawk brings the same rigor we apply to protecting your systems to making your website accessible. The result is lower legal risk, a wider audience and a better experience for every visitor.`
- H3 `Make Your Website Accessible to Everyone`: `Talk to our team about your website and get a clear picture of where you stand.`
- button: `Talk to our team` → `https://cybrhawk.com/contact/` (**TODO:** the PDF gives no button label; this one is taken from its last sentence. Confirm with the business.)

### 09 Professional Services (`id="cs-pro"`)
- eyebrow: `Support · Across Every Stage`
- title: `Specialists who work like\n[[part of your team.]]`
- text: `From first deployment to day-to-day operations, CybrHawk specialists fill the gaps your team doesn’t have the time or headcount to cover.`
- items (**TODO: confirm the list with the services team**):
  1. (large) `Deployment & Onboarding`: `Stand up the CybrHawk platform, connect your data sources, and tune it to your environment.`
  2. (large) `Security Architecture`: `Design or redesign networks, cloud, and identity with security built in from the start.`
  3. `Program Advisory`: `Guidance on priorities, budgets, and roadmaps.`
  4. `Integration & Automation`: `Connect your tools and automate repetitive work.`
  5. `Training & Enablement`: `Prepare your team to use the platform with confidence.`
- button: `Talk to Our Services Team` → `https://cybrhawk.com/contact/`

### 10 How we work
- eyebrow: `How We Work`
- title: `From first call to\n[[ongoing protection.]]`
- steps:
  1. `Scope`: `We learn your environment, priorities, and constraints, and agree on what success looks like.`
  2. `Assess`: `We establish a baseline — where you’re exposed and what to fix first.`
  3. `Operate`: `We deliver the service with clear owners, regular reporting, and no surprises.`
  4. `Improve`: `We review results with you and adjust as your business and the threats change.`
- loop caption: `Continuous, not one-and-done.`

### 11 Why CybrHawk
- eyebrow: `Why CybrHawk`
- title: `Services backed by\n[[our own platform.]]`
- text: `Our services run on the technology we build, so what our analysts see, test, and learn flows straight back into your defenses.`
- commitments:
  1. `One platform underneath`: `Our teams work from the same unified platform from day one, with full visibility across your environment.`
  2. `One accountable team`: `One point of contact across every service you use, with no hand-offs between vendors.`
  3. `Built around you`: `Start with one service and add more as you grow. Every engagement is scoped to your environment.`
  4. `Reporting that makes sense`: `Plain-language summaries for leadership, technical detail for your team.`
- powered-by label: `POWERED BY`
- chips: `Unified Cyber Defense` → **TODO** URL · `HawkINT` → `https://cybrhawk.com/ai-powered-threat-intelligence-platform/` · `HawkStrike` → **TODO** URL · `HawkOps` → `https://cybrhawk.com/enterprise-operations-intelligence/`

---

## Appendix B: closing CTA component (paste, don't build)

- title: `Not sure where to start?`
- text: `Tell us what you’re facing. We’ll match you with the right service — or the right combination.`
- primary: `Talk to a Security Expert` → `https://cybrhawk.com/contact/`
- secondary: `Request a Demo` → `https://cybrhawk.com/request-for-demo/`

## Appendix C: SEO fields (for the SEO plugin, not code)

- SEO title: `Cybersecurity Services: Managed SOC, IR & Assessments | CybrHawk`
- Meta description: `24/7 managed SOC, incident response and forensics, risk and security assessments, compliance readiness, and professional services from one accountable team.`
  - **TODO:** mention the new Website Accessibility Assessment service in the meta description. The business to supply the wording (it must stay within the plugin's length limit).
- Focus keyphrase: `cybersecurity services`
- Slug: **TODO** confirm (suggested `/cybersecurity-services/`)
