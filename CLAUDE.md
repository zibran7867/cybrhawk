# cybrHawk — project instructions

## Read first, every time

Before writing or editing **any** HTML, CSS or JS in this repo, read
[doc/Instruction.md](doc/Instruction.md) — the typography, colour and background standard.

**The canonical page is SIEM XDR.** [siem-xdr/siem-xdr.css](siem-xdr/siem-xdr.css) —
its file header, its token block (lines 42–150) and the `.xd-section` /
`.xd-section--dark` rules after it are what a new page copies. Read the header
comment too; it records the intent, not just the values.

The short version (the full rules, the deviations list and the checklist are in that file):

### Type

- **Figtree, weights 400 / 500 / 600 / 700 only.** Never `font-weight: 800` or `900`
  on Figtree — the site does not load those weights and they fake-bold or fall back
  to Helvetica. No off-scale values either (`650` exists in one file; it is debt).
- **Page CSS inherits the font; it does not declare one.** Use `font-family: inherit`.
  Two correct shapes exist — a scoped `:where()` element reset under
  `.xx-section .xx-shell`, or `inherit` on the section root. Both are in §2 of the doc.
  These are Elementor sections and the live theme already sets Figtree on `<body>`.
- **The Google Fonts `<link>` is preview-harness only** — it is never pasted into
  Elementor, and nothing in the production PHP loads a font.
- **Mono** (`ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace`)
  is for eyebrows, chips, index numbers, timestamps and metrics only — never for
  headings, body copy or buttons. It is a system stack, downloaded nowhere except
  `home-page-popup`, which is a known defect.
- **Barlow Condensed** is JS-injected and belongs to the forms and report modals only.
  It is the only place 800/900 is legitimate.
- **No new web fonts. No global selectors** — scope every type rule *and every font
  token* under the page root class, never `:root`.
- **No `!important` on a type property** without a comment naming the rule it overrides.

### Colour and backgrounds

- **Two token layers, one page prefix.** Raw palette is `--xx-<name>`; roles are
  `--xx-c-<role>` and are the only thing shared primitives read. §5 of the doc has a
  copy-paste starter block. Check §9's table before picking a prefix — `--ir-*` and
  `--uc-*` are each already taken twice.
- **A hue needs three variants:** the fill (`--xx-accent`), the same hue as text on
  light (`--xx-accent-ink`, darkened), and as text on dark (`--xx-accent-on-dark`,
  lightened). One blue cannot do all three and clear contrast.
- **Every colour token carries a measured WCAG ratio in a comment**, naming the ground
  it was measured against. Thresholds: **4.5:1** text, **3:1** at 24px+, **3:1** for UI
  and graphics. Change a value → re-measure and rewrite the comment.
- **Nothing dimmer than `--xx-on-dark-muted` (`#9aa3bd`) for real copy on dark.** A
  token documented as decoration-only must never be a `color:` on text.
- **Shared neutrals do not drift:** heading `#0d1330`, body `#5b6478`, night `#070b18`,
  night-2 `#0d1330`, tint `#f6f8fc`, border `#e6eaf2`, border-on-dark
  `rgba(255, 255, 255, 0.10)`, brand `#0c68ff` / ink `#0a58d6` / on-dark `#6ea8ff`.
- **A dark ground is a token swap, not overrides.** `.xx-section--dark` re-points the
  `--xx-c-*` roles and sets `background-color` — no per-component dark variants. Cards
  on dark are translucent (3–5% white) with a hairline and **no drop shadow**.
- **Every gradient on a container declares a solid `background-color` first, in the
  same rule.** Elementor's lazy-load blanks `background-image` below the fold, so a
  gradient-only section renders transparent. Prefer `background-image:` to the
  `background:` shorthand. Reset `.e-con-inner` on every container you style.
- **No hardcoded hex** for a ground, text colour, border or brand colour — mask colours
  and one-off gradient stops are the only literals. **No colour tokens on `:root`.**
- **Semantics:** amber means "scored and prioritized" and appears twice per page;
  resolution is **blue with a check, never green**; domains get no hue of their own;
  colour never carries meaning alone — always a shape, a glyph or a word as well.

Each page folder also has its own `*-PAGE-PROMPT.md` spec; read the one for the page
you are working on before changing that page. Note that
[services/SERVICES-PAGE-PROMPT.md](services/SERVICES-PAGE-PROMPT.md) specifies display
and mono tokens that were never shipped — see deviation D14.
