/* =====================================================================
   CybrHawk — ARTEX product page: five sections, one spine
   ---------------------------------------------------------------------
   Builds sections 02–06 into five empty Elementor containers classed
   ax-s02 … ax-s06. Pairs with artex.css. Nothing else on the page is
   touched, and `ax-` is unused anywhere else in the repo.

   The hero (01) was removed at the client's request. The numbering of
   the remaining five is deliberately left alone: it is the brief's own
   numbering, and renumbering would rewrite every class, container and
   anchor id for no gain. The page simply starts at 02.

   The page's one device: a 1px path. MUTED and BROKEN through section 02
   (six dashed segments, one per problem), ACCENT and WHOLE through 04,
   where it threads all six steps. Strip the text and the argument still
   reads. The crossings between bands are off — see SEAMS below.

   Headings: the theme prints the page <h1> inside .vl_default_breadcrumb,
   so every section heading here is an <h2>. With the hero gone there is
   no second candidate for the page <h1>. See artex.html.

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
       market." The table is the client's own, reproduced exactly. The
       client's own words call it unverified, so the disclaimer renders
       visibly in the section, directly under the table. Flag 7. */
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
      ],
      note: "This is a proposed positioning matrix, not yet a verified product comparison."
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
  function head(id, eyebrow, title) {
    return (eyebrow
        ? '<p class="ax-eyebrow ax-rise"><span class="ax-eyebrow__dot" aria-hidden="true"></span>' +
          esc(eyebrow) + "</p>"
        : "") +
      '<h2 class="ax-h2 ax-rise ax-rise--1" id="' + id + '-title">' + esc(title) + "</h2>";
  }

  // The path where it crosses between sections. Decoration only, and off
  // at the client’s request — on its own between two bands it read as a
  // stray line rather than as the path carrying on. The calls stay in the
  // builders so the one toggle above puts every one of them back at once.
  function seam(mod) {
    if (!SEAMS) return "";
    return '<span class="ax-seam ax-seam--' + mod + '" aria-hidden="true"></span>';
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
        '<tbody role="rowgroup">' + tb + "</tbody></table></div>" +
      '<p class="ax-s06__note ax-rise ax-rise--3">' + esc(c.note) + "</p>";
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

  /* ---- Mount -----------------------------------------------------------
     The Elementor container carries the ax-s0N class; the <section> with
     the id and aria-labelledby is injected inside it, so the markup
     contract holds whether or not Elementor is in the picture.
     ---------------------------------------------------------------------- */
  var SECTIONS = [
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
