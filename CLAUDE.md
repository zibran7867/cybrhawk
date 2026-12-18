# cybrHawk — project instructions

## Read first, every time

Before writing or editing **any** HTML, CSS or JS in this repo, read
[doc/Instruction.md](doc/Instruction.md) — the typography and font standard.

The short version (the full rules, the deviations list and the checklist are in that file):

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

Each page folder also has its own `*-PAGE-PROMPT.md` spec; read the one for the page
you are working on before changing that page. Note that
[services/SERVICES-PAGE-PROMPT.md](services/SERVICES-PAGE-PROMPT.md) specifies display
and mono tokens that were never shipped — see deviation D14.
