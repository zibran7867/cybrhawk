# Build the HawkStrike hero: the product walkthrough player

Target page: `https://cybrhawk.com/hawkstrike-automated-pen-testing-security-validation/` (WordPress page ID **15935**).
Files to write: `HawkStrike/HawkStrike.css`, `HawkStrike/HawkStrike.js`, `HawkStrike/HawkStrike.html` (all three exist and are empty).
Scope: **one section only — the new hero at the top of the page.** Do not touch any existing section, widget or global stylesheet.

---

## 1. The job

The page currently opens with the theme's breadcrumb band (dark image strip, holds the page `<h1>`) and then drops straight into a `vl-about` widget: *"AI-Powered Continuous Security Validation for Modern Enterprises"* + two paragraphs + a static `hawkstrike-1.webp` image.

Insert a **hero section between the breadcrumb band and that intro widget** whose centrepiece is the recorded HawkStrike dashboard walkthrough, presented in a purpose-built player with real media controls — not a lightbox, not an Elementor video widget, not Plyr/Video.js/YouTube.

The video is the product. The hero's job is: *show the console, let the visitor drive it, and let them jump straight to the screen they care about.*

| File | What goes in it |
|---|---|
| `HawkStrike/HawkStrike.js` | One ES5 IIFE: content block, markup builder, player controller. Mounts into an empty Elementor container. |
| `HawkStrike/HawkStrike.css` | Every style, scoped under `.hs-hero`. |
| `HawkStrike/HawkStrike.html` | Local preview harness (not deployed) + the Elementor / snippet install notes. |

**Deployment** follows the house pattern: an Elementor container with CSS class `hs-hero` (Content Width: Full, padding 0, no background), left empty; the CSS and JS ship as *Simple Custom CSS and JS* snippets registered for page 15935 in `home-page/home-page-snippet.php`. Say so in the harness header, as `siem-xdr/siem-xdr.html` does.

---

## 2. Verified facts about the asset — read before designing

I pulled and probed `https://cybrhawk.com/wp-content/uploads/2026/12/HawkStrike-US.webm`:

| Property | Value | Consequence for the build |
|---|---|---|
| Container / codecs | WebM, **VP9** video + **Vorbis** stereo 48 kHz | No MP4 sibling exists (`…-US.mp4` → 404). Safari's WebM/VP9 support is version-dependent; **an H.264/AAC MP4 must ship as the first `<source>`.** |
| Resolution / fps | **1920×1080, 30 fps** | Frame the player at exactly `aspect-ratio: 16 / 9`. Never letterbox, never `object-fit: cover` on the video. |
| Length | **28 min 06 s** (50 587 frames) | **This is a full narrated walkthrough, not a hero loop.** Autoplaying it muted in a loop behind text would be wrong and expensive. It needs chapters, a scrub bar and an explicit play. |
| File size / bitrate | **36.8 MB**, ≈175 kbit/s | Fine on click, unacceptable on load. `preload="none"` until the visitor acts. |
| Duration metadata | **MISSING from the container** (`ffprobe` reports `duration=N/A` on the complete local file) | **Browsers will report `video.duration` as `Infinity`/`NaN`.** A custom seek bar, a `00:00 / 28:06` readout and chapter offsets all break. Fix the file (§3) *and* code defensively (§8.1). |
| Range requests | `Accept-Ranges: bytes` on LiteSpeed | Seeking works once duration is known. |
| Captions | None | Ship a WebVTT track (§3, §12). |
| Audio | Present (US voiceover) | Start muted, give a prominent unmute. |

Content of the recording: a light-themed screen capture of the HawkStrike console — left nav *Dashboard, Targets, Assets, Scans, Scheduled Scans, Findings, Agents, Reports, Compliance, Integrations, Subscription, Settings* — walked top to bottom. The chapter map in §13 comes from sampling that recording.

---

## 3. Asset prep — do this first, it is part of the deliverable

Run these against a local copy, upload the results next to the original, then point the player at them.

```bash
# 1. Remux so the container carries a Duration element (fixes Infinity duration). Stream copy: no re-encode, seconds to run.
ffmpeg -i HawkStrike-US.webm -c copy -fflags +genpts HawkStrike-US-fixed.webm

# 2. MP4 fallback for Safari/iOS. faststart puts the moov atom first so it starts playing before it finishes downloading.
ffmpeg -i HawkStrike-US.webm -c:v libx264 -preset slow -crf 28 -profile:v high -pix_fmt yuv420p \
       -c:a aac -b:a 96k -movflags +faststart HawkStrike-US.mp4

# 3. Poster frame. Pick a frame that shows the Security Dashboard with the risk gauge, e.g. 00:03.
ffmpeg -ss 3 -i HawkStrike-US.webm -frames:v 1 -q:v 2 HawkStrike-poster.jpg
ffmpeg -ss 3 -i HawkStrike-US.webm -frames:v 1 -c:v libwebp -quality 80 HawkStrike-poster.webp   # ≤120 KB
```

Also produce `HawkStrike-US.en.vtt` (captions) and `HawkStrike-US.chapters.vtt` (chapter cues matching §13). If captions can't be produced in this pass, ship without the `<track>` element and **say so in the handover** — do not ship an empty or auto-generated-garbage track.

If any of the three derived files is missing at build time, the player must still work (§8.4).

---

## 4. House conventions (non-negotiable)

- **JS:** one IIFE, `"use strict"`, **ES5 only** — `var`, `function`, string concatenation. No arrow functions, template literals, `let`/`const`, classes, optional chaining or `Object.assign`. Open the file with a comment block, then a **"Content (edit freely)"** object holding every visible string, URL, timestamp and toggle. Everything that reaches HTML goes through `esc()`. The builder is **idempotent** (re-running must not double-mount) and wrapped in `try/catch`. Mount via a `MutationObserver` that gives up after 10 s, exactly like `services/service.js` / `siem-ndr/siem-ndr.js`.
- **CSS:** every rule scoped under `.hs-hero`. No bare element selectors, no global rules, no `!important` without a comment saying why. Declare tokens once on `.hs-hero`. `box-sizing: border-box`, `font-family: inherit`. Reset `.e-con-inner` padding/max-width inside the container the way the other pages do. Gutter 24px → 22px ≤980px → 18px ≤520px.
- **Prefix:** `hs-`. I checked the rendered page: **`hs-` is unused**, `cs-`, `ci-`, `st-`, `bf-` are taken. Block names: `.hs-hero`, `.hs-hero__copy`, `.hs-player`, `.hs-ctl`, `.hs-rail`.
- **Fonts:** load nothing. `font-family: inherit` from the theme. Timecodes and chapter numbers use the house mono stack `ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums` — the same second voice the SIEM pages use. Never `Barlow Condensed` (that's the firewall-analyzer form's `--bf-display`).
- **Icons:** inline SVG, `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.7"`, round caps/joins, `aria-hidden="true"`. Play/pause/replay/mute/volume/fullscreen/exit/PiP/CC/skip-10 — draw them in one `ICONS` map.
- **No library.** Budget: **JS ≤ 10 KB, CSS ≤ 8 KB** unminified. If you reach for Video.js you've misread the brief.

---

## 5. Design direction: "the console, opened"

The page family (SIEM Cloud / NDR / XDR / Services) speaks in dark engineering consoles with hairline grids, mono eyebrows and one blue. The hero continues that, with one difference: **everything on this page is chrome around a real screen recording, so the chrome must stay quiet and let a light-UI 16:9 rectangle be the brightest thing in the band.**

Layout, ≥1100px — asymmetric, 5 / 7:

```
┌───────────────────────────────────────────────────────────────────────────┐
│  ▪ PRODUCT WALKTHROUGH · 28:06        ┌─────────────────────────────────┐ │
│                                       │ ·· hawkstrike / console   ● LIVE│ │
│  See HawkStrike                       ├─────────────────────────────────┤ │
│  run a full assessment.               │                                 │ │
│                                       │      [ 16:9 recording ]         │ │
│  Twenty-eight minutes inside the      │                                 │ │
│  console: deploy an agent, scope …    │   ▶  ⟲10 ⟳10 ──────●────  12:30 │ │
│                                       └─────────────────────────────────┘ │
│  [ Book a live demo ]  [ Skip to …↓]  01 Dashboard  02 Agents  03 Targets │
│                                       04 Assets     05 New scan   …       │
│  ── 11 screens · no signup · 1080p    ───────────────────────────────────  │
└───────────────────────────────────────────────────────────────────────────┘
```

- **Ground:** dark band `#070b18 → #0d1330` (180deg), full-bleed, `overflow: clip`. Faint vertical hairlines (1px, `rgba(255,255,255,.05)`, 48px pitch, every 4th at .08) behind the copy column only — the family's time-ruler motif. One soft blue radial `rgba(12,104,255,.20)` behind the player's top-left corner so the frame feels lit. All decoration in an `aria-hidden` layer, `pointer-events: none`.
- **The frame:** 1px `rgba(120,150,255,.16)` border, 14px radius, `box-shadow: 0 30px 80px -40px rgba(0,0,0,.9)`, and a 34px title bar carrying a mono label (`hawkstrike / console`) and a small blue dot + `RECORDED SESSION`. The bar is decoration, not a control surface — no fake traffic lights.
- **Typography:** eyebrow mono 12.5px / 600 / uppercase / `letter-spacing:.14em` preceded by the hero's mark (a 5px blue dot on a 1px rule). Heading `clamp(32px, 4.2vw, 56px)`, weight 700, `line-height:1.06`, `letter-spacing:-.02em`, the second line in `--hs-accent`. Lede `clamp(16px,1.3vw,18px)`, `line-height:1.65`, `--hs-text`, max 56ch, `text-wrap: pretty`. Timecodes 13px mono tabular.
- **Colour tokens**, declared on `.hs-hero` (reuse the page's existing blue, invent nothing):
  `--hs-bg:#070b18; --hs-bg-2:#0d1330; --hs-accent:#0c68ff; --hs-accent-soft:rgba(12,104,255,.14); --hs-heading:#ffffff; --hs-text:#aeb8d2; --hs-muted:#6f7da6; --hs-border:rgba(120,150,255,.16); --hs-ctl-bg:rgba(7,13,31,.82);`
  Blue means exactly one thing here: **played / active / primary action.** Buffered range is `--hs-muted` at 30%. Nothing else is coloured — no amber, no green, no second accent.
- **The signature detail (keep it to this one): the chapter rail doubles as the scrub bar.** The progress track is split into 11 segments proportional to the chapter lengths in §13, with a 1px gap between them. The played portion fills blue across segment boundaries; the segment under the cursor lifts 2px and reveals its name. Below the frame, the same 11 chapters are listed as a mono numbered rail (`01 Dashboard · 04:45`), each a seek button, the current one marked with a blue left bar and `aria-current="true"`. One idea, executed properly — no ticker, no typewriter, no animated grid.

**Avoid:** a muted looping background video behind the headline; a play button over a blurred stock screenshot; glassmorphism cards; glowing shields or radar sweeps; purple gradients; a second CTA row duplicating the page's existing buttons.

---

## 6. Copy

Headline/lede below are **drafts, marked as such in the CONTENT block** — client approves before launch. Everything quoted from the live page must stay word for word.

- Eyebrow: `PRODUCT WALKTHROUGH · 28:06`
- Heading (two lines, second line accented): `See HawkStrike` / `run a full assessment.`
- Lede (draft): `Twenty-eight minutes inside the console — deploy an agent, define scope, run the scan, triage the findings, and map them to ISO 27001. No signup, no edited highlight reel.`
- Primary CTA: `Book a live demo` → `https://cybrhawk.com/request-for-demo/`
- Secondary CTA: `Read the platform overview` → `#` anchor onto the existing "Why Choose HawkStrike?" section (give that container an `id`; it is the only edit allowed outside the hero, and it is additive).
- Meta strip under the CTAs: `11 screens · 1080p · recorded on a live tenant`
- Chapter names: §13, taken verbatim from the screens in the recording.

**Do not** restate the page `<h1>`. The theme already prints *"HawkStrike Automated Pen Testing & Security Validation"* as the `<h1>` inside `.vl_default_breadcrumb`, so **the hero heading is an `<h2>`** and the section is `<section class="hs-hero" aria-labelledby="hs-hero-title">`. One `<h1>` per page.

---

## 7. Markup contract

Build exactly this shape (abridged; mount it inside the Elementor container):

```html
<section class="hs-hero" aria-labelledby="hs-hero-title">
  <div class="hs-hero__bg" aria-hidden="true"></div>
  <div class="hs-hero__inner">
    <div class="hs-hero__copy">…eyebrow, h2#hs-hero-title, lede, actions, meta…</div>

    <figure class="hs-player" data-state="idle">
      <figcaption class="hs-player__bar">…mono label…</figcaption>

      <div class="hs-player__stage">
        <video class="hs-video" id="hs-video"
               poster="…HawkStrike-poster.webp" preload="none" playsinline
               controls                       <!-- removed by JS once custom UI mounts -->
               crossorigin="anonymous">
          <source src="…HawkStrike-US.mp4"  type="video/mp4">
          <source src="…HawkStrike-US-fixed.webm" type="video/webm">
          <track kind="captions" srclang="en" label="English" src="…en.vtt" default>
          <p class="hs-video__fallback">…link to the file…</p>
        </video>

        <button type="button" class="hs-bigplay" aria-label="Play the HawkStrike walkthrough, 28 minutes 6 seconds">…</button>
        <div class="hs-player__spinner" role="status" aria-live="polite" hidden>…</div>
      </div>

      <div class="hs-ctl" role="group" aria-label="Video player controls">
        <div class="hs-ctl__seek">
          <div class="hs-seek__buffered" aria-hidden="true"></div>
          <div class="hs-seek__segments" aria-hidden="true">…11 segments…</div>
          <input class="hs-seek__input" type="range" min="0" max="1686" step="1" value="0"
                 aria-label="Seek" aria-valuetext="0 seconds of 28 minutes 6 seconds, chapter 1, Security Dashboard">
          <div class="hs-seek__tip" aria-hidden="true">12:30 · Assets</div>
        </div>
        <div class="hs-ctl__row">
          <button class="hs-btn hs-btn--play"  aria-label="Play">…</button>
          <button class="hs-btn hs-btn--back"  aria-label="Back 10 seconds">…</button>
          <button class="hs-btn hs-btn--fwd"   aria-label="Forward 10 seconds">…</button>
          <p class="hs-time"><span class="hs-time__now">00:00</span><span aria-hidden="true"> / </span><span class="hs-time__dur">28:06</span></p>
          <div class="hs-vol">
            <button class="hs-btn hs-btn--mute" aria-label="Unmute" aria-pressed="true">…</button>
            <input class="hs-vol__input" type="range" min="0" max="100" value="100" aria-label="Volume">
          </div>
          <button class="hs-btn hs-btn--cc"    aria-label="Captions"  aria-pressed="false">…</button>
          <button class="hs-btn hs-btn--rate"  aria-haspopup="true" aria-expanded="false">1×</button>
          <button class="hs-btn hs-btn--pip"   aria-label="Picture in picture">…</button>
          <button class="hs-btn hs-btn--full"  aria-label="Full screen">…</button>
        </div>
      </div>
    </figure>

    <ol class="hs-rail" aria-label="Chapters">
      <li><button type="button" class="hs-rail__item" data-t="0" aria-current="true">
            <span class="hs-rail__n">01</span><span class="hs-rail__name">Security Dashboard</span><span class="hs-rail__t">00:00</span>
          </button></li>
      …
    </ol>
  </div>
</section>
```

Rules: the `<video>` element ships **with** `controls` in the markup and JS removes the attribute only after the custom UI is successfully built (progressive enhancement — no JS, or a thrown builder, still leaves a usable native player). Every control is a real `<button type="button">`; no handlers on `<i>`, `<div>` or `<span>`. The two sliders are real `<input type="range">` so keyboard, screen readers and touch work for free — style them, don't reimplement them.

---

## 8. Behaviour spec

### 8.1 Duration (the one that will bite you)
The published WebM has no duration. Handle it in this order:
1. `CONTENT.duration = 1686` (seconds) is authoritative for the seek `max`, the `28:06` readout, segment widths and chapter maths. Render the full UI from it **before any metadata arrives**.
2. On `loadedmetadata`, adopt `video.duration` **only if** `isFinite(video.duration) && video.duration > 0`; otherwise keep the constant.
3. Never render `NaN:NaN` or `Infinity`. A `fmt()` helper returns `'--:--'` for anything non-finite.
4. Format `mm:ss` under an hour; `h:mm:ss` only if the constant ever exceeds 3600.

### 8.2 States — drive everything off one `data-state` on `.hs-player`
`idle` (poster + big play, controls hidden) → `loading` (spinner, big play hidden) → `playing` → `paused` → `ended` (replay affordance, chapter rail scrolled back to 01) → `error`.
Controls fade in on `playing`/`paused`, auto-hide after **2.5 s** of no pointer movement **while playing only**, and are forced visible on `:hover`, `:focus-within`, when paused, and whenever a menu is open. Never hide them on touch devices while paused. The cursor hides with the bar over the stage.

### 8.3 Controls
- **Play/pause:** click the button, click the stage, or press Space/K. The big play button exists only in `idle`/`ended`.
- **Skip:** ±10 s buttons, clamped to `[0, duration]`.
- **Seek:** drag or arrow the range input; update the fill on `input`, seek on `input` (live scrubbing is fine at this bitrate), and show the hover tooltip with `mm:ss · Chapter name` positioned under the cursor, clamped inside the track.
- **Buffered:** paint `video.buffered` as a dim bar behind the fill, refreshed on `progress`.
- **Volume:** mute toggle + slider; remember the pre-mute level; `aria-pressed` tracks muted state and the label flips Mute/Unmute. Hide the slider below 768px (mute button stays).
- **Speed:** a small menu — 0.75, 1, 1.25, 1.5, 2 — as a real listbox-ish popover (`aria-haspopup`, `aria-expanded`, Esc closes, focus returns to the trigger). The button label shows the current rate (`1×`, tabular).
- **Captions:** toggle `textTracks[0].mode` between `showing`/`hidden`. If no track element is present, **remove the button entirely** rather than shipping a dead control. Style cues with `::cue { background: rgba(7,13,31,.82); color:#fff; }`.
- **PiP:** feature-detect `document.pictureInPictureEnabled`; remove the button if absent.
- **Fullscreen:** `requestFullscreen` on `.hs-player` (not the `<video>`, so the custom bar comes along), with the `webkit*` prefixes for older Safari; on iPhone, Safari only does native fullscreen on the element, so fall back to `video.webkitEnterFullscreen()`. Swap the icon on `fullscreenchange`.
- **Chapter rail:** click seeks and plays; the active chapter updates on `timeupdate` (compare against the chapter table, not a timer); on mobile the rail is a horizontally scrollable strip with `scroll-snap-type: x mandatory` and the active item scrolled into view with `scrollIntoView({block:'nearest', inline:'center'})` — guarded for reduced motion.

### 8.4 Robustness
- **Autoplay:** never. No `autoplay` attribute, no programmatic `play()` before a user gesture.
- **Muted start:** start muted *only* if a gesture-free play ever becomes necessary; otherwise start unmuted since playback is user-initiated — but set `video.volume = 1` explicitly and show the state honestly.
- **Pause when it leaves:** an `IntersectionObserver` at `threshold: 0` pauses playback when the player scrolls out of view, and the `visibilitychange` event pauses on tab switch. Never auto-resume.
- **`error` event / unsupported codec:** switch to `data-state="error"`, replace the stage with the poster plus a plain link to the file (`Open the walkthrough (36 MB, WebM)`); log nothing to the console in production.
- **Missing derived assets:** if only the original WebM exists, the `<source>` list simply has one entry — the player must not assume the MP4 or the VTT exists.
- **Data saver:** if `navigator.connection && navigator.connection.saveData`, keep `preload="none"` and add a `36 MB` note on the big play button's sub-label.
- **Elementor editor:** if `document.body.classList.contains('elementor-editor-active')`, mount the markup but skip the observers so the editor stays responsive.
- **LiteSpeed:** the snippet may run before or after DOMContentLoaded — the init must handle both, like the other pages.
- **Sticky header:** the hero is the first scroll target; add `scroll-margin-top: 120px` on the section so anchor jumps from the menu don't hide it under the sticky nav.
- One instance only: if `.hs-hero .hs-player` already exists, return early.

### 8.5 Keyboard (only when focus is inside `.hs-player`, so the page never loses Space-to-scroll)
`Space` / `K` play-pause · `←` / `→` ∓5 s · `J` / `L` ∓10 s · `↑` / `↓` volume ±10 % · `M` mute · `F` fullscreen · `C` captions · `0`–`9` seek to 0–90 % · `Home` / `End` · `Esc` closes the speed menu, then fullscreen. Call `preventDefault()` on every one you handle. Every control reachable by Tab in visual order; focus ring `2px solid var(--hs-accent)` with a 2px offset, visible against the dark ground; tap targets ≥ 44×44px.

### 8.6 Accessibility
`aria-labelledby` on the section; `role="group"` + label on the control bar; `aria-valuetext` on the seek slider updated to a spoken form (`"12 minutes 30 seconds of 28 minutes 6 seconds, chapter 4, Assets"`) and throttled to ~1/s so it doesn't flood a screen reader; `aria-pressed` on the toggles; `aria-current` on the active chapter; the spinner in a polite live region; decorative layers `aria-hidden`. Contrast: body text on `#070b18` must hit AA — `#aeb8d2` passes, `#6f7da6` is for 13px+ mono labels only, check it and darken the ground rather than lightening the text if it fails.

---

## 9. Motion

One entrance, armed by an `IntersectionObserver` that adds `.is-in` to `.hs-hero` (SSR/no-JS safe: the resting style **is** the final state, keyframes use `from` only, and `.is-armed` is what hides things — if JS never runs, nothing is ever hidden).

Stagger, all on `cubic-bezier(.22,1,.36,1)`, 0.7 s, 16px rise: eyebrow 0 ms · heading line 1 80 ms · line 2 160 ms · lede 260 ms · actions 360 ms · meta 440 ms · the player frame scales `0.98 → 1` with opacity at 220 ms · the chapter rail items cascade 70 ms apart from 520 ms. The seek track draws its hairline left-to-right over 600 ms at 520 ms.

After that the hero is still: no idle animation except the player's own state changes. `@media (prefers-reduced-motion: reduce)` → everything at final state immediately, no control fade (controls become always-on), no smooth scroll on the rail.

---

## 10. Responsive — 320px to 1440px+

| Breakpoint | Layout |
|---|---|
| ≥1200px | 5/7 split, copy left, player right, rail under the player (3 columns of chapters) |
| 1024–1199px | same split, 6/6, rail 2 columns |
| 768–1023px | stacked: copy, then player, then rail as a scroll-snap strip |
| ≤767px | stacked; control bar drops the volume slider, PiP and speed menu (keep play, ±10 s, seek, time, mute, CC, fullscreen); chapter segments in the seek bar stay, the tooltip is suppressed on touch |
| ≤420px | side gutters 16px; time readout drops to `12:30` current only (duration moves onto the big play sub-label); rail items shrink to `01 Dashboard` |

No horizontal scroll at any width (the chapter strip scrolls inside its own container, not the page). The player keeps `aspect-ratio: 16/9` everywhere, `width: 100%`, `max-height: 78vh` on short landscape phones. Test at **360, 768, 1024, 1440**.

---

## 11. Performance

- Nothing but the poster (≤120 KB WebP, with a JPG `<img>`-less fallback via the `poster` attribute pointing at the JPG if WebP support matters to the analytics) loads before interaction. `preload="none"` is mandatory.
- The hero is above the fold: the poster is the **LCP element**. Preload it in `wp_head` with `fetchpriority="high"` following the pattern already in `home-page/preload-css-js.php`, and give the stage an explicit aspect ratio so it contributes **zero CLS**.
- No web font, no icon font (Font Awesome is already on the page but the player uses inline SVG), no third-party request.
- Keep the CSS under 8 KB and JS under 10 KB unminified; report both sizes in the handover.

---

## 12. Deliverables

1. The three files, complete and runnable from `HawkStrike/HawkStrike.html` with no build step.
2. The install notes in the harness header: the Elementor container class, where it sits (immediately after `.vl_default_breadcrumb`, before the `vl-about` container `36a5ae3`), and the snippet-mapping line to add for page 15935.
3. The exact `ffmpeg` commands you ran and the resulting file names/sizes.
4. A short note covering: the concept, how the missing-duration problem is handled, what happens with JS off, and anything you cut.
5. A QA pass, reported honestly — Chrome, Firefox, **Safari (macOS + iOS)**, Edge; 360/768/1024/1440; keyboard-only run through every control; VoiceOver or NVDA pass over the control group; JS disabled; `prefers-reduced-motion: reduce`; slow 3G throttle (poster only, no video bytes until click).

---

## 13. Chapter map

Derived by sampling the recording frame by frame — **timestamps are ±15 s, verify them against the narration before shipping** and correct the `CHAPTERS` array. Names are taken from the on-screen page titles.

| # | Start | Chapter | What's on screen |
|---|---|---|---|
| 01 | 00:00 | Security Dashboard | Risk score 94, asset risk overview, vulnerability breakdown (51 findings · 12 critical), remediation status, compliance posture, risky software |
| 02 | 04:45 | Agents — deploy and enroll | Agent fleet, one-command install, enrollment key, elevated PowerShell deploy |
| 03 | 11:00 | Targets — define scope | IPv4 addresses, CIDR ranges, address ranges in scope |
| 04 | 11:20 | Assets — inventory and detail | Asset list, per-asset tabs (Overview, Software, Processes, Extensions, Accounts, Security, Vulnerabilities), risk score 46/100, a critical CVSS 9.6 finding and its remediation status |
| 05 | 19:15 | New scan — scope and framework | Scan & target wizard, scan type, NIST SP 800-53 / HIPAA / ISO 27001 / SOX, plan allowance |
| 06 | 21:00 | Scans — run and track | Running assessments against targets, live progress |
| 07 | 22:30 | Vulnerability findings | 54 findings from the completed scan |
| 08 | 22:45 | Scheduled scans | Recurring scans, IP quota and exclusions |
| 09 | 24:00 | Findings | Every vulnerability and misconfiguration, tracked detection → remediation |
| 10 | 25:00 | Reports | PDF and Excel reports, kept for 30 days |
| 11 | 26:00 | Compliance — ISO/IEC 27001:2022 | Control pass/fail mapped from findings |
| 12 | 27:00 | Integrations | Where HawkStrike sends alerts and vulnerability data |

(That's 12 — if you want the rail to read as a tidy grid, merge 07 into 06, which is where it belongs narratively, and label the merged chapter *"Scans — run and track"*. Then the eyebrow's "11 screens" is correct.)

---

## 14. Decisions and flags for the client — raise these, don't silently resolve them

1. **The recording shows a different brand.** The install commands on screen point at `blackvault.cloud` (`$env:BLACKVAULT_SERVER`, `https://blackvault.cloud/install.ps1`) while the sidebar logo says CybrHawk. On a public marketing hero this reads as a white-label slip. Options: re-record, blur those frames, or accept it. **Client's call.**
2. **A live enrollment key is visible on screen** around 07:00–08:30 (`bvk_…` plus a device token in the PowerShell line). Even if it is a throwaway tenant, publishing it is a decision, not an oversight. Recommend re-recording or masking that segment before the hero goes live.
3. **28 minutes is a long hero.** The player answers that with chapters, but consider also cutting a 60–90 s highlight for the poster state later. Not in this scope.
4. **No captions exist.** A 28-minute narrated demo with no transcript is an accessibility and SEO gap. Budget a VTT pass.
5. **Only a US voiceover exists** (`HawkStrike-US.webm`). If other locales are coming, keep the source URL in the CONTENT block so swapping is a one-line change.
6. **The intro widget below the hero now repeats the pitch.** Once the hero lands, the `vl-about` paragraph may want trimming. Out of scope here — flag it, don't edit it.
