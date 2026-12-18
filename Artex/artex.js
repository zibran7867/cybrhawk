/* =====================================================================
   CybrHawk — ARTEX product page: six sections, one spine
   ---------------------------------------------------------------------
   Builds sections 01–06 into six empty Elementor containers classed
   ax-s01 … ax-s06. Pairs with artex.css. Nothing else on the page is
   touched, and `ax-` is unused anywhere else in the repo.

   The hero (01) was removed once at the client's request and is back:
   the client supplied the headline, the second CTA's destination and a
   background render, which were the three things it was missing. The
   numbering never moved while it was gone, so nothing had to be renamed
   to bring it back — the page simply starts at 01 again.

   The page's one device: a 1px path. MUTED and BROKEN through section 02
   (six dashed segments, one per problem), ACCENT and WHOLE through 04,
   where it threads all six steps. Strip the text and the argument still
   reads. The crossings between bands are off — see SEAMS below — and the
   hero neither emits a seam nor starts the path: ARTEX-PAGE-PROMPT.md §5
   has it "entering at the bottom of the hero", and the client's seam
   decision supersedes that. The hero carries no blue mark of its own at
   all now: .ax-hero__rule, the 104px accent line that sat under the CTAs,
   is off at the client's request — see CONTENT.hero.rule.

   Headings: the hero is the page <h1>; 02–06 are <h2> and 04's steps are
   <h3>. The brief had the hero as an <h2> on the premise that the theme
   prints the page title as an <h1> inside .vl_default_breadcrumb. The
   live page (ID 19019) was fetched and checked: it HAS NO SUCH BAND, and
   its only <h1> sits in a container hidden on desktop, tablet and mobile,
   so display:none kept it out of the accessibility tree and the page had
   no <h1> at all. CONTENT.hero.titleTag carries the level and the note
   beside it carries the reasoning.

   ES5 only, no dependencies. Builders are idempotent, each wrapped in
   try/catch; every visible string lives in CONTENT; everything reaching
   HTML goes through esc().
   ===================================================================== */
(function () {
  "use strict";

  /* ---- Content (edit freely) -------------------------------------------
     Every visible string, URL and toggle lives here. Two rules:
       · strings marked DRAFT are ours, not the client's, and need
         approval before launch;
       · the client's build-time notes are COMMENTS here and are never
         rendered onto the page.
     ---------------------------------------------------------------------- */
  /* Every section eyebrow is blank and the seams are off, both at the
     client’s request. Neither was deleted: an empty eyebrow renders no
     eyebrow and SEAMS false renders no seam, so bringing either back is
     one edit, and the CSS for both is still in artex.css. */
  var SEAMS = false;

  var CONTENT = {

    /* Client note: the hero was cut and then restored, and the strings
       below arrived in two batches. Everything the client has actually
       said is here; the two DRAFT marks are the only words that are ours.
       `titleWas` and `ghostWas` are the copy this build DISPLACES. They
       are kept, unrendered, because retiring a line and forgetting one
       look identical six months later — flags 1 and 2 in the handover. */
    hero: {
      // A label, not a sentence: mono, uppercase, no full stop. It renders
      // through the .ax-eyebrow + .ax-eyebrow__dot rule that 02–06 have
      // left unused since their own eyebrows were blanked.
      eyebrow: "THE EVOLUTION OF PENETRATION TESTING",
      // The full stop is the client's. Kept.
      title: "Beyond Traditional Penetration Testing.",
      lede: "AI-powered penetration testing built for the modern enterprise.",

      /* h1, not h2. The brief specified h2 because the theme prints the
         page title as an <h1> inside .vl_default_breadcrumb — but the
         live page (ID 19019) HAS NO BREADCRUMB BAND, and its only <h1>
         sits in an Elementor container hidden on desktop, tablet and
         mobile, so display:none keeps it out of the accessibility tree.
         The page therefore had no <h1> at all and opened at level 2.
         This is the case ARTEX-HERO-PROMPT.md §8 anticipated: “if the
         page ever ships standalone with the breadcrumb suppressed, this
         becomes the <h1>”. Set it back to "h2" the day a breadcrumb band
         is added — and delete the hidden widget either way, or
         un-hiding it would give the page two. */
      titleTag: "h1",

      // The §4.1 headline this one displaces — verbatim client copy from
      // the original brief, superseded by the newer line above. NOT
      // rendered. Flag 1: confirm it is retired, not forgotten.
      titleWas: ["Think Like an Attacker.", "Validate Like Never Before."],

      cta: {
        label: "Request a Demo",            // the client's word and the client's URL
        href: "/request-for-demo/"
      },
      cta2: {
        /* The client asked for this label on 2026-12-18, replacing our
           draft "Download the Whitepaper". ARTEX in caps to match every
           other mention of the product on the page and in CONTENT.

           MISMATCH, AND IT IS DELIBERATE, NOT AN OVERSIGHT: the label now
           says Explore, the href is still the whitepaper PDF, and the
           anchor still carries `download`. A visitor clicking "Explore
           ARTEX" gets a 150 KB file saved to their machine, which is not
           what the words promise. Three ways out, all one edit, none of
           them mine to pick:
             1. point href at "#ax-s03" and drop `download`/`target` — the
                in-page anchor this label originally had (see ghostWas);
             2. keep the PDF but drop `download`/`target` so it opens in
                the browser rather than downloading;
             3. keep both and put the word Download back in the label.
           Flag 3 is still open either way: the "-1" suffix on the filename
           is WordPress's collision marker, so something was uploaded
           twice. Confirm this is the current document. */
        label: "Explore ARTEX",
        href: "https://cybrhawk.com/wp-content/uploads/2026/12/ARTEX_Enterprise_Whitepaper-1.pdf",
        // Empty renders no meta chip at all — same convention as the blank
        // eyebrows in 02–06. Removed at the client's request on 2026-12-18;
        // the .ax-cta__meta rule stays in artex.css so a string here brings
        // it straight back.
        meta: "",
        /* Kept, and NOT the visible chip: this is the only thing left that
           tells anyone the link hands them a file. It is announced, never
           shown, so removing the chip did not remove it. If the href stops
           being a download (options 1 and 2 above) empty this too — an
           announcement of a PDF that no longer downloads is worse than
           none. */
        vh: "(PDF, 150 KB, opens in a new tab)"
      },

      // The secondary CTA before the whitepaper replaced it. Its LABEL is
      // now back in use above; its destination is not. Kept so the pairing
      // the label was written for is still on the record — see the
      // mismatch note in cta2. NOT rendered.
      ghostWas: { label: "Explore ARTEX", href: "#ax-s03" },

      /* The 104px accent rule that sat under the CTAs. OFF at the client's
         request, 2026-12-18. false emits no element at all rather than
         hiding one, so it costs nothing while it is off — same convention
         as SEAMS, the blank eyebrows and cta2.meta. The CSS for it is
         still in artex.css, entrance and reduced-motion entries included,
         so true brings the whole thing back in one edit. */
      rule: false,

      // The page's one permitted loop: a breathing glow over the render's
      // bright mass, 8s, ≤8% opacity delta, nothing moving. false removes
      // the element outright rather than hiding it; prefers-reduced-motion
      // stops it in CSS. See .ax-hero__glow in artex.css.
      idle: true
    },

    /* Client note: "Explain why traditional penetration testing needs to
       evolve." The six items are the client's, word for word. No heading
       was supplied, so the one below is ours. */
    problem: {
      eyebrow: "",                                 // was "THE INDUSTRY PROBLEM"
      title: "Point-in-time testing no longer keeps pace.",   // DRAFT — client approval
      items: [
        "Point-in-time security assessments",
        "Lengthy testing and reporting cycles",
        "Rapidly evolving attack surfaces",
        "Limited real-world exploit validation",
        "Increasing sophistication of AI-enabled adversaries",
        "Gap between vulnerability identification and actual business risk"
      ]
    },

    /* Client note: "Position ARTEX as a new approach to offensive security
       that brings together artificial intelligence, penetration testing and
       actionable security intelligence." No sentence was supplied; the
       statement below is ours, and reads as one sentence across the three
       terms the client named. 16 words. */
    intro: {
      eyebrow: "",                                 // was "INTRODUCING ARTEX"
      title: "A new approach to offensive security.",   // DRAFT — client approval
      lead: "ARTEX brings together",                    // DRAFT — client approval
      terms: [
        "artificial intelligence,",
        "penetration testing and",
        "actionable security intelligence"
      ],
      tail: "in one offensive security platform."       // DRAFT — client approval
    },

    /* Client note: "The proposed workflow below should be validated with
       engineering." UNVALIDATED. The six live in this one array so a
       wording change from engineering is a one-line edit. Numeral and name
       arrive as one string in the source; they are split for layout and
       both words are kept exactly. */
    works: {
      eyebrow: "",                                 // was "HOW ARTEX WORKS"
      title: "How ARTEX works",          // the brief's own section title
      steps: [
        { n: "01", name: "Discover",   body: "Identify assets and potential attack surfaces." },
        { n: "02", name: "Analyze",    body: "Evaluate weaknesses and potential attack paths." },
        { n: "03", name: "Validate",   body: "Perform controlled, authorized security testing." },
        { n: "04", name: "Prioritize", body: "Determine exploitability and business impact." },
        { n: "05", name: "Remediate",  body: "Deliver actionable findings and remediation guidance." },
        { n: "06", name: "Retest",     body: "Verify the effectiveness of remediation." }
      ]
    },

    /* Client note: "Publish only the capabilities currently supported by
       ARTEX." That is a GATE, not decoration. `supported` defaults to
       false and an unsupported item is not rendered at all — no pill, no
       greyed-out card. With none set, the whole section is skipped rather
       than leaving a heading over an empty list. Flag 5. */
    caps: {
      eyebrow: "",                                 // was "TESTING CAPABILITIES"
      title: "What ARTEX tests.",        // DRAFT — client approval
      items: [
        { label: "External Infrastructure",   supported: false },
        { label: "Internal Networks",         supported: false },
        { label: "Web Applications",          supported: false },
        { label: "API Security",              supported: false },
        { label: "Cloud Infrastructure",      supported: false },
        { label: "Active Directory",          supported: false },
        { label: "Attack Path Validation",    supported: false },
        { label: "Continuous Security Testing", supported: false }
      ]
    },

    /* Client note: "We should clearly explain where ARTEX fits in the
       market." The table is the client's own, reproduced exactly. */
    matrix: {
      eyebrow: "",                                 // was "COMPETITIVE DIFFERENTIATION"
      title: "Competitive differentiation",   // the brief's own section title
      caption: "How ARTEX is positioned against vulnerability scanning and traditional penetration testing.",
      cols: ["Capability", "Vulnerability scanning", "Traditional pentesting", "ARTEX target positioning"],
      rows: [
        ["Vulnerability discovery",  "Yes",               "Yes",                     "Yes"],
        ["AI-driven analysis",       "Varies",            "Varies",                  "Core capability"],
        ["Exploit validation",       "Limited or varies", "Yes",                     "Core capability"],
        ["Testing frequency",        "Recurring",         "Typically periodic",      "On-demand or continuous"],
        ["Attack-path intelligence", "Varies",            "Manual or tool-assisted", "AI-assisted"],
        ["Remediation validation",   "Varies",            "Separate retesting",      "Integrated workflow"]
      ]
    }
  };

  /* ---- Helpers ---------------------------------------------------------- */

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }

  function reduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function editing() {
    return !!(document.body && document.body.classList.contains("elementor-editor-active"));
  }

  function log(msg, err) {
    if (window.console) console.error("AX: " + msg, err || "");
  }

  /* Three lines gathering to one point — section 03's only ornament, and
     the light band's answer to the path running through the dark ones.
     It reads DOWNWARD: the three terms enter from the top and converge on
     the single platform line beneath. Transposed from the earlier
     left-to-right version (every x and y swapped, viewBox with it) so it
     can sit on the centre axis of a centred block. Beside the terms its x
     was set by whichever term happened to be longest, which left it
     hanging in the margin and tipped the whole composition right. */
  var BRACE = '<svg class="ax-brace" viewBox="0 0 96 56" fill="none" stroke="currentColor" ' +
    'stroke-width="1" stroke-linecap="round" aria-hidden="true" focusable="false">' +
    '<path d="M12 0v10c0 16 36 18 36 34"/>' +
    '<path d="M48 0v44"/>' +
    '<path d="M84 0v10c0 16-36 18-36 34"/>' +
    '<circle cx="48" cy="50" r="2.6" fill="currentColor" stroke="none"/>' +
    "</svg>";

  // An empty eyebrow string renders no eyebrow at all, rather than an empty
  // rule and dot above the heading. Same convention as the gated items in 05.
  function head(id, eyebrow, title, mod, tag) {
    return (eyebrow
        ? '<p class="ax-eyebrow ax-rise"><span class="ax-eyebrow__dot" aria-hidden="true"></span>' +
          esc(eyebrow) + "</p>"
        : "") +
      (function () {
        var t = tag || "h2";          // every section but the hero is an h2
        return "<" + t + ' class="ax-h2' + (mod ? " " + mod : "") +
          ' ax-rise ax-rise--1" id="' + id + '-title">' + esc(title) + "</" + t + ">";
      }());
  }

  // The path where it crosses between sections. Decoration only, and off
  // at the client’s request — on its own between two bands it read as a
  // stray line rather than as the path carrying on. The calls stay in the
  // builders so the one toggle above puts every one of them back at once.
  function seam(mod) {
    if (!SEAMS) return "";
    return '<span class="ax-seam ax-seam--' + mod + '" aria-hidden="true"></span>';
  }

  /* ---- 01 The hero ------------------------------------------------------
     Copy left, the render showing through on the right. No console stage:
     the one in ARTEX-PAGE-PROMPT.md §6 was built to hold a product
     animation that still does not exist, and a frame around part of a
     background image is a frame around nothing (flag 6).
     .ax-hero__copy is one element more than the brief's markup contract
     shows. It earns it twice: it is the 560px cap in one rule instead of
     four, and it is what puts the copy above .ax-hero__glow in paint
     order — the glow is an absolutely positioned earlier sibling, so
     without a positioned wrapper it would sit over the headline.
     ---------------------------------------------------------------------- */
  function s01() {
    var c = CONTENT.hero;
    return (c.idle ? '<span class="ax-hero__glow" aria-hidden="true"></span>' : "") +
      '<div class="ax-hero__copy">' +
        head("ax-s01", c.eyebrow, c.title, "ax-hero__h", c.titleTag) +
        '<p class="ax-hero__lede ax-rise ax-rise--2">' + esc(c.lede) + "</p>" +
        '<div class="ax-cta-row ax-rise ax-rise--3">' +
          '<a class="ax-cta ax-cta--primary" href="' + esc(c.cta.href) + '">' +
            esc(c.cta.label) + "</a>" +
          // Same origin on the live site, so `download` is honoured; target
          // and rel are for the case where LiteSpeed serves the PDF inline.
          '<a class="ax-cta ax-cta--ghost" href="' + esc(c.cta2.href) + '"' +
            ' download target="_blank" rel="noopener">' +
            "<span>" + esc(c.cta2.label) + "</span>" +
            (c.cta2.meta
              ? '<span class="ax-cta__meta" aria-hidden="true">' + esc(c.cta2.meta) + "</span>"
              : "") +
            (c.cta2.vh ? '<span class="ax-vh">' + esc(c.cta2.vh) + "</span>" : "") +
          "</a>" +
        "</div>" +
        // Off by default — see CONTENT.hero.rule. It never drew a seam or
        // started the path even when it was on: SEAMS is false, so it was
        // the section's own full stop, not the first segment of anything.
        (c.rule ? '<span class="ax-hero__rule" aria-hidden="true"></span>' : "") +
      "</div>";
  }

  /* ---- 02 The industry problem ------------------------------------------ */
  function s02() {
    var c = CONTENT.problem, out = "", i;
    for (i = 0; i < c.items.length; i++) {
      // The tail is the break at full width: its dash pattern is driven
      // by --i in the CSS, so row 01 reads almost whole and row 06 almost
      // entirely absent. Decoration — the copy carries the meaning.
      out += '<li class="ax-prob ax-rise ax-rise--n" style="--i:' + i + '">' +
        '<span class="ax-prob__seg" aria-hidden="true"></span>' +
        '<span class="ax-prob__node" aria-hidden="true"></span>' +
        '<span class="ax-prob__t">' + esc(c.items[i]) + "</span>" +
        '<span class="ax-prob__tail" aria-hidden="true"></span></li>';
    }
    return head("ax-s02", c.eyebrow, c.title) +
      '<ul class="ax-probs">' + out + "</ul>" + seam("bot");
  }

  /* ---- 03 Introducing ARTEX --------------------------------------------- */
  function s03() {
    var c = CONTENT.intro, terms = "", i;
    for (i = 0; i < c.terms.length; i++) {
      terms += '<span class="ax-term">' + esc(c.terms[i]) + "</span>";
    }
    // No seam across this band: the light section carries the path as the
    // bracket alone. The hinge still reads — 02's stub ends muted above it
    // and 04's starts in the accent below it.
    return head("ax-s03", c.eyebrow, c.title) +
      '<p class="ax-stmt ax-rise ax-rise--2">' +
        '<span class="ax-stmt__l">' + esc(c.lead) + "</span>" +
        '<span class="ax-terms">' + terms + BRACE + "</span>" +
        '<span class="ax-stmt__l">' + esc(c.tail) + "</span></p>";
  }

  /* ---- 04 How ARTEX works ----------------------------------------------- */
  function s04() {
    var c = CONTENT.works, out = "", i, s;
    for (i = 0; i < c.steps.length; i++) {
      s = c.steps[i];
      // The numeral is aria-hidden: the <ol> already conveys order, and a
      // screen reader should not read "zero one".
      out += '<li class="ax-step ax-rise ax-rise--n" style="--i:' + i + '">' +
        '<span class="ax-step__node" aria-hidden="true"></span>' +
        '<span class="ax-step__num" aria-hidden="true">' + esc(s.n) + "</span>" +
        '<h3 class="ax-step__name">' + esc(s.name) + "</h3>" +
        '<p class="ax-step__body">' + esc(s.body) + "</p></li>";
    }
    return seam("top") + head("ax-s04", c.eyebrow, c.title) +
      '<ol class="ax-steps">' + out + "</ol>" + seam("bot");
  }

  /* ---- 05 Testing capabilities ------------------------------------------ */
  function s05() {
    var c = CONTENT.caps, out = "", i, n = 0;
    for (i = 0; i < c.items.length; i++) {
      if (!c.items[i].supported) continue;
      out += '<li class="ax-cap ax-rise ax-rise--n" style="--i:' + n + '">' +
        '<span class="ax-cap__l">' + esc(c.items[i].label) + "</span>" +
        '<span class="ax-cap__r" aria-hidden="true"></span></li>';
      n++;
    }
    if (!n) {
      // The gate from the brief: with nothing flagged supported, the section
      // does not render at all. Set CONTENT.caps.items[].supported to true
      // for each capability engineering confirms is live.
      log("section 05 skipped — no capability is flagged supported.");
      return "";
    }
    return seam("full") + head("ax-s05", c.eyebrow, c.title) +
      '<ul class="ax-caps">' + out + "</ul>";
  }

  /* ---- 06 Competitive differentiation ----------------------------------- */
  function s06() {
    var c = CONTENT.matrix, th = "", tb = "", i, j, r, last = c.cols.length - 1;

    for (i = 0; i < c.cols.length; i++) {
      th += '<th role="columnheader" scope="col"' + (i === last ? ' class="ax-mx__ax"' : "") + ">" +
        esc(c.cols[i]) + "</th>";
    }
    for (i = 0; i < c.rows.length; i++) {
      r = c.rows[i];
      // data-ax-l repeats the column label on phones, where the table
      // stacks. The roles survive that layout change; see artex.css.
      tb += '<tr role="row"><th role="rowheader" scope="row">' + esc(r[0]) + "</th>";
      for (j = 1; j < r.length; j++) {
        tb += '<td role="cell"' + (j === last ? ' class="ax-mx__ax"' : "") +
          ' data-ax-l="' + esc(c.cols[j]) + '">' + esc(r[j]) + "</td>";
      }
      tb += "</tr>";
    }

    return seam("top") + head("ax-s06", c.eyebrow, c.title) +
      '<div class="ax-mx__scroll ax-rise ax-rise--2">' +
        '<table class="ax-mx" role="table"><caption>' + esc(c.caption) + "</caption>" +
        '<thead role="rowgroup"><tr role="row">' + th + "</tr></thead>" +
        '<tbody role="rowgroup">' + tb + "</tbody></table></div>";
  }

  /* ---- Motion ----------------------------------------------------------
     One IntersectionObserver for the whole page's entrances, and one more
     for the step that is crossing the viewport's centre. Both are shared,
     never one per element. .is-armed is added just before observing, so
     the resting style stays the final state if neither ever runs.
     ---------------------------------------------------------------------- */
  var entryIo = null, nearIo = null;

  function arm(sec) {
    if (!sec) return;
    if (reduced() || !("IntersectionObserver" in window) || editing()) {
      sec.classList.add("is-in");
      return;
    }
    sec.classList.add("is-armed");
    if (!entryIo) {
      entryIo = new IntersectionObserver(function (entries) {
        var i;
        for (i = 0; i < entries.length; i++) {
          if (!entries[i].isIntersecting) continue;
          entries[i].target.classList.add("is-in");
          entryIo.unobserve(entries[i].target);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    entryIo.observe(sec);
  }

  /* The node nearest the viewport's centre takes the accent. The root is a
     zero-height band at that centre line, so this fires on crossings only —
     it is not a scroll handler and nothing is scrubbed. On the two-row
     desktop layout a whole row crosses at once, and the row lights. */
  function near(sec) {
    if (!sec || !("IntersectionObserver" in window)) return;
    var steps = sec.querySelectorAll(".ax-step"), i;
    if (!steps.length) return;
    if (!nearIo) {
      nearIo = new IntersectionObserver(function (entries) {
        var i;
        for (i = 0; i < entries.length; i++) {
          entries[i].target.classList[entries[i].isIntersecting ? "add" : "remove"]("is-near");
        }
      }, { rootMargin: "-50% 0px -50% 0px", threshold: 0 });
    }
    for (i = 0; i < steps.length; i++) nearIo.observe(steps[i]);
  }

  /* The hero fills what is left of the first screen, and what is left
     depends on the theme: the sticky nav and the .vl_default_breadcrumb
     band above it are not ours and their height is not knowable from CSS.
     So it is measured here and written to --ax-hero-top, which artex.css
     clamps around. Read once at mount and again on resize, never on
     scroll — the number is a layout fact, not a scroll position.
     Measuring the hero's own top is safe: nothing above it depends on the
     height this feeds, so there is no loop to settle. */
  var fitPending = 0;

  function fit(sec) {
    if (!sec) return;

    function set() {
      fitPending = 0;
      var top = sec.getBoundingClientRect().top + (window.pageYOffset || 0);
      // ZERO IS THE NORMAL ANSWER on /artex/ and must be written through:
      // the page has no breadcrumb band and the theme header overlays
      // rather than occupying flow, so the hero starts at the very top of
      // the document and should be a full 100svh. An earlier `top > 0`
      // guard here silently left the fallback in place and cost the hero
      // the whole height of a band that is not on this page.
      if (typeof top !== "number" || top < 0 || top !== top) return;   // NaN
      sec.style.setProperty("--ax-hero-top", Math.round(top) + "px");
    }

    set();
    window.addEventListener("resize", function () {
      if (fitPending) return;
      fitPending = window.requestAnimationFrame
        ? window.requestAnimationFrame(set)
        : window.setTimeout(set, 120);
    });
  }

  /* ---- Mount -----------------------------------------------------------
     The Elementor container carries the ax-s0N class; the <section> with
     the id and aria-labelledby is injected inside it, so the markup
     contract holds whether or not Elementor is in the picture.
     ---------------------------------------------------------------------- */
  var SECTIONS = [
    { k: "ax-s01", b: s01 },
    { k: "ax-s02", b: s02 },
    { k: "ax-s03", b: s03 },
    { k: "ax-s04", b: s04 },
    { k: "ax-s05", b: s05 },
    { k: "ax-s06", b: s06 }
  ];

  function mount(def) {
    var root = document.querySelector("." + def.k), host, html, sec;
    if (!root) return false;
    if (root.getAttribute("data-ax-built")) return true;   // idempotent

    html = def.b();
    root.setAttribute("data-ax-built", "1");
    if (!html) return true;                                // gated out (05)

    host = root.querySelector(".e-con-inner") || root;
    host.insertAdjacentHTML("beforeend",
      '<section class="ax-sec" id="' + def.k + '" aria-labelledby="' + def.k + '-title">' +
        '<div class="ax-sec__bg" aria-hidden="true"></div>' +
        '<div class="ax-wrap">' + html + "</div>" +
      "</section>");

    sec = root.querySelector(".ax-sec");
    arm(sec);
    if (def.k === "ax-s01") fit(sec);
    if (def.k === "ax-s04") near(sec);
    return true;
  }

  function buildAll() {
    var done = true, i;
    for (i = 0; i < SECTIONS.length; i++) {
      try {
        if (!mount(SECTIONS[i])) done = false;
      } catch (err) {
        log("section " + SECTIONS[i].k + " failed to build.", err);
      }
    }
    return done;
  }

  function init() {
    try {
      if (buildAll()) return;
      // In the Elementor editor the containers are mounted but nothing is
      // watched, so editing stays responsive.
      if (editing()) return;
      var obs = new MutationObserver(function () { if (buildAll()) obs.disconnect(); });
      obs.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { obs.disconnect(); }, 10000);
    } catch (err) {
      log("the page failed to build.", err);
    }
  }

  // The snippet may run before or after DOMContentLoaded.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
