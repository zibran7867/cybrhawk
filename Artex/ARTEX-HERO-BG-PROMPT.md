# ARTEX hero background plate — image generation brief

A single wide, **text-free** background image for the ARTEX hero (`.ax-s01`).
No copy, no logo, no UI, no icons — the headline, CTAs and console stage are all
live DOM and sit on top of it.

---

## 1. The slot it has to fill — measured, not guessed

From the built `Artex/artex.css`:

- `.ax-s01` already paints `linear-gradient(180deg, #070b18 0%, #0d1330 170%)`.
  Because the stop sits at 170%, the hero's **bottom edge resolves to ≈ `#0b1026`**,
  not to `#0d1330`. Section 02 continues from there.
- `.ax-s01 .ax-sec__bg` is full-bleed (`max-width: none`) and already paints
  **one blue radial**: `radial-gradient(620px 440px at 58% 16%, rgba(12,104,255,.20), transparent 70%)`.
- `.ax-wrap` padding is `clamp(72px, 7.5vw, 116px)` — so ~108px of open band above
  and below the content at 1440px.
- The hero is the **only** dark section with no hairline grid. Sections 02/04/05/06
  get the 48px/192px repeating verticals; the hero deliberately does not.
- `.ax-stage` ground is `rgba(13,19,48,.6)` — **60% opaque, so the plate shows
  through the console at about 40%.**

Design width 1440 CSS px, hero ≈ 640px tall → **a 2.25 : 1 plate**.

## 2. Composition map — most of this image is covered

At 1440px the 1200px content box covers 83% of the screen. Mapped across the
image width:

```
 0%        10%                 43%  47%             90%        100%
 ├─────────┼────────────────────┼────┼───────────────┼───────────┤
 │ flank   │  COPY  (headline,  │gap │  CONSOLE      │  flank    │
 │ VISIBLE │  lede, CTAs)       │    │  60% opaque   │  VISIBLE  │
 │         │  must stay flat    │    │  shows ~40%   │           │
 └─────────┴────────────────────┴────┴───────────────┴───────────┘
      ▲ top band  (~17% of height) fully visible
      ▼ bottom band (~17% of height) fully visible
```

So: **this is atmosphere, not illustration.** The parts that actually read are
the top band, the bottom band, and the two flanks — and the flanks grow on large
monitors (18% each at 1920, 27% each at 2560). Anything intricate placed in the
centre is thrown away at desktop and cropped at mobile.

Three hard zones:

1. **10%–43% wide, 25%–80% tall — the copy column.** Near-flat, near-black,
   no feature brighter than ~8% luminance. White headings and `#aeb8d2` body
   text have to clear AA here.
2. **Centre generally.** On phones `cover` crops to the middle, so the centre
   must survive alone as a clean dark field.
3. **No hard blue hotspot at 58% / 16%.** CSS already puts one there. Bake a
   second one in and they stack into a blown-out blob. The plate's own light must
   be broader, cooler and placed elsewhere — upper-right flank, falling off to
   lower-left.

## 3. Technical approach — a screen plate, not a full background

Author the image as **light on pure black** and composite it with
`background-blend-mode: screen`. Screen against black is a no-op, so the CSS
gradient stays authoritative everywhere the plate is dark, and **the hero's
bottom edge still lands exactly on `#0b1026`** — zero seam risk against section
02. Do not bake the gradient into the file.

```css
/* artex.css — extend the existing rule, don't replace it */
.ax-s01 .ax-sec__bg {
  max-width: none;
  background-image:
    radial-gradient(620px 440px at 58% 16%, rgba(12, 104, 255, .20), transparent 70%),
    image-set(url("…/ARTEX-hero-bg.webp") 1x, url("…/ARTEX-hero-bg@2x.webp") 2x);
  background-repeat: no-repeat, no-repeat;
  background-position: center, center;
  background-size: auto, cover;
  background-blend-mode: normal, screen;
}
```

---

## 4. The prompt

Primary direction — **"bathymetric survey"**: a dark map being read, not a
cyber illustration. Layered translucent planes receding into haze, a sparse
constellation of nodes, one cold light source. It carries the page's attack-path
idea without a single literal security cliché.

```
Ultra-wide abstract background plate, 2.25:1, near-black deep navy field.
Layered translucent planes receding into atmospheric haze, like a bathymetric
survey chart or a long-exposure of a dark map room. A sparse scatter of small
luminous nodes connected by extremely faint thread-thin lines, clustered toward
the far left and far right edges and thinning to nothing through the centre.
Soft volumetric light entering from the upper right in cold electric blue,
falling off to deep black at lower left. Subtle depth-of-field: near layers
slightly soft, far layers softer. Fine film grain throughout. Matte, premium,
restrained, mostly empty negative space. Colour limited to deep navy #070b18,
#0d1330 and electric blue #0c68ff with pale blue #60a5fa highlights only.
Centre-left third nearly featureless flat black. No text, no symbols.
```

Append per tool:

- **Midjourney** — `--ar 9:4 --style raw --stylize 150 --no text,logo,ui,icons,people`
- **Firefly / Seedream / Imagen** — set aspect 2.3:1, add
  `Content type: Art. Visual intensity: low. Keep 60% of the frame empty.`
- **Nano Banana / editing models** — add
  `Output a tileable-at-the-edges plate; leave the left-centre region flat.`

**Negative prompt** — these are the failure modes that will actually show up:

```
text, letters, numbers, watermark, logo, UI, dashboard, charts, HUD, interface
elements, padlock, shield, keyhole, fingerprint, globe with arcs, hexagon grid,
circuit board traces, binary rain, matrix code, hooded figure, server racks,
lens flare, bokeh balls, purple, magenta, teal, orange, neon pink, high
saturation, busy composition, centred focal subject, vignette, 3D render
glossiness, stock-photo gradient mesh
```

Two alternates if the primary comes back flat — generate all three, pick on the
page, not in the preview:

- **"Drift"** — a single vast soft blue light bloom in the upper-right quadrant
  over an otherwise empty black field, with three or four barely-visible
  horizontal haze strata. Nothing else. The most restrained option and the
  safest for text contrast.
- **"Lattice at depth"** — an extremely faint, out-of-focus three-dimensional
  node lattice far behind the picture plane, as if seen through deep water, only
  resolving near the left and right edges. Heavier; only works if the blur is
  genuinely strong.

## 5. Export specs

| | |
|---|---|
| Master | 2880 × 1280 (2.25:1), sRGB |
| Ship | `ARTEX-hero-bg.webp` 1440×640, `ARTEX-hero-bg@2x.webp` 2880×1280 |
| Quality | webp q 72–80 |
| Budget | ≤ 60 KB @1x, ≤ 160 KB @2x |
| Upload | `https://cybrhawk.com/wp-content/uploads/2026/12/` — matches the existing `ARTEX-stage.webp` |
| Preload | `fetchpriority="high"` in `home-page/preload-css-js.php`; it is above the fold |

**Banding is the real risk.** Dark blue gradients posterise badly in webp — keep
the 1–2% film grain from the prompt in the exported file rather than smoothing it
out, and check the top band on an OLED or a well-calibrated panel before signing
off. If bands still appear, raise quality to 85 before adding more grain.

Because it composites with `screen`, flatten onto **pure black `#000000`**, not
onto the navy.

## 6. Acceptance checks

- [ ] White heading and `#aeb8d2` lede both clear **AA** over the copy column at
      1440, 1024 and 390.
- [ ] No visible seam where the hero meets section 02 — the plate must be black
      at its bottom edge so `#0b1026` comes through unchanged.
- [ ] The CSS blue radial at 58%/16% still reads as the brightest point; the
      plate has not swallowed it.
- [ ] The console stage's 1px border and mono bar label stay legible with the
      plate showing through at 40%.
- [ ] Centre crop at 390px wide is a clean dark field, no stray bright object.
- [ ] Zero text, glyphs or logo-like marks anywhere, including the flanks — AI
      generators smuggle these into corners. Zoom to 100% and check all four.
- [ ] Total hero image weight ≤ 160 KB.

## 7. Flags

1. **This is the second asset the hero wants.** `CONTENT.hero.media.poster` is
   still `""` — the console stage is empty and renders `.ax-stage__ph`. A
   background plate behind an empty console may draw the eye to the hole. Worth
   deciding whether the stage poster (`ARTEX-stage.webp` already exists in
   uploads) lands first.
2. **An AI-generated image on a page selling AI-driven security** is a judgement
   call, not a technical one. The abstract direction above is defensible; a
   photoreal "cyber" image would not be. Client's call if they want a
   commissioned plate instead.
3. **The hero has no hairline grid by design.** If the plate adds visible regular
   structure it will read as an inconsistent version of the grid used in 02/04/05/06.
   Keep the plate's forms irregular and organic, or add the real grid in CSS —
   not both.
