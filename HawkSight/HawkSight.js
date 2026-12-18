/* =====================================================================
   CybrHawk — HawkSight product page: ten sections, one evidence chain
   ---------------------------------------------------------------------
   Builds sections 01–10 into ten empty Elementor containers classed
   hsg-s01 … hsg-s10. Pairs with HawkSight.css. Nothing else on the page
   is touched, and `hsg-` is unused anywhere else in the repo (hs- is
   HawkStrike, hk- is HawkINT, ax- is ARTEX).

   THE ONE DEVICE — the evidence chain. Every assertion on this page
   carries its evidence state in a 1px rail down its left edge:

       solid  accent   HawkSight observed it
       dashed accent   HawkSight inferred it
       dotted muted    a person has to confirm it

   §01 states all six readings at once, down one spine; §03's legend
   names them. Both carry text labels — line style is invisible to a
   screen reader, so it is never the only carrier of meaning. Strip the
   copy and the page still argues: automated evidence is bounded,
   attestation needs an owner.

   Headings: the theme prints the page <h1> inside .vl_default_breadcrumb,
   so every section heading here is an <h2>, §01 included — being first
   in the DOM is not a reason to flip the decision. If the page ships
   full-width instead, CONTENT.headingTag becomes "h1" and nothing else
   changes. OPEN — see HawkSight.html, decision 1.

   Copy source: HAWKSIGHT-CONTENT.md, written from the two PDFs. Strings
   marked DRAFT are web-only connective copy and are not the client's. No
   figure, customer, percentage or competitor is invented in this file.

   ES5 only, no dependencies. Builders are idempotent, each wrapped in
   try/catch; every visible string lives in CONTENT; everything reaching
   HTML goes through esc().
   ===================================================================== */
(function () {
  "use strict";

  /* ---- Content (edit freely) -------------------------------------------
     Every visible string, URL and toggle lives here. Two rules:
       · strings marked DRAFT need client approval before launch;
       · the source's build-time notes are COMMENTS here, never rendered.
     ---------------------------------------------------------------------- */
  var CONTENT = {

    /* The page <h1> lives in the theme breadcrumb band, so this is "h2".
       OPEN (decision 1): flip to "h1" only if HawkSight ships on the
       full-width template with no breadcrumb band. */
    headingTag: "h2",

    /* §01 — the platform overview. The hero was removed at the client's
       request and has not returned; this is the quieter thing that took
       its place, and it does three jobs the page could not otherwise do:
       name the product and its category, index the six pillars, and
       state how far HawkSight's own evidence reaches in each of them.

       `lead` carries the category phrase VERBATIM. §0.3 requires
       "network security policy and exposure management" in the heading
       area and the first 100 words; before this section existed the
       phrase appeared once on the whole page, inside FAQ answer 1.

       `tagline` is NOT a heading. §09's CTA band already carries "See
       beyond the firewall." as its H2 and is gated off (pilot.showCta),
       so rendering it as a heading here would collide the day that gate
       flips. As a display line the page keeps exactly one H2 carrying
       the sentence, whatever the gate does. Sentence case, per the
       content doc; the client's brief title-cases it — decision 10.

       The rail state per pillar is the argument, not decoration. 02 is
       DOTTED because topology and NAT are an input a person supplies,
       not something HawkSight derives; 05 is DASHED because SELECTED
       controls consume evidence — mapped, never certified. Per §0.3
       rule 1 the word "compliant" does not appear here, and per rule 3
       nothing below implies exploitation or confirmed reachability.

       DRAFT — client approval: `title`, `eyebrow`, `tagline`'s placement,
       `legendTitle`, the three legend words, and all six pillar NAMES,
       which are the client's marketing names and are in neither PDF.
       Every pillar BODY is lifted from HAWKSIGHT-CONTENT.md §03–§06 and
       trimmed to one sentence — the hedges are the source's and are not
       smoothed away. Pillar 02's second clause is the one piece of
       connective wording here, and it only restates §05's own table row.
       No figure, customer, percentage or competitor is invented. */
    overview: {
      eyebrow: "Platform",
      title: "CybrHawk HawkSight",
      tagline: "See beyond the firewall.",
      lead: "Network security policy and exposure management for Fortinet FortiGate and Palo Alto estates — policy risk, software exposure and mapped control evidence, read from the configuration itself.",
      legendTitle: "Reading the spine",
      legend: [
        { k: "solid", w: "Observed" },
        { k: "dashed", w: "Inferred" },
        { k: "dotted", w: "Requires confirmation" }
      ],
      /* Six, in the CLIENT'S order — which makes the spine read
         solid-dotted-solid-solid-dashed-solid. Grouping the states would
         make the column argue top to bottom and is the stronger design,
         but it reorders a client list, so it is their call: decision 10.
         Two pillars sharing a destination is correct; this is an index
         into a nine-section page, not a 1:1 map. */
      pillars: [
        { n: "01", name: "Multi-Vendor Firewall Intelligence", k: "solid", w: "Observed",
          b: "Configurations collected from FortiGate and Palo Alto are normalised into a common representation.",
          href: "#hsg-s03" },
        { n: "02", name: "Network Topology & Exposure Intelligence", k: "dotted", w: "Requires confirmation",
          b: "Topology and NAT are required to establish actual network paths; HawkSight does not derive them, so a person supplies them.",
          href: "#hsg-s05" },
        { n: "03", name: "Vulnerability & Risk Intelligence", k: "solid", w: "Observed",
          b: "Firewall software versions are associated with known CVEs, known exploited vulnerability entries and ransomware-related indicators.",
          href: "#hsg-s05" },
        { n: "04", name: "Security Policy Optimization", k: "solid", w: "Observed",
          b: "Policy checks produce findings with severity and affected entities.",
          href: "#hsg-s04" },
        { n: "05", name: "Continuous Compliance Governance", k: "dashed", w: "Inferred",
          b: "Selected controls consume assessment results and attestation evidence, supporting review and change decisions.",
          href: "#hsg-s06" },
        { n: "06", name: "Configuration Change & Lifecycle Management", k: "solid", w: "Observed",
          b: "Configuration snapshots, change requests and approval evidence are reviewed, and differences tracked across rules, NAT, objects, routes and interfaces.",
          href: "#hsg-s06" }
      ]
    },

    problem: {
      eyebrow: "The policy layer",
      title: "The policy layer is a risk surface",
      lead: "A firewall can enforce its configuration correctly while the configuration itself permits unnecessary access.",
      body: "Rules accumulate as applications change, exceptions persist and teams inherit heterogeneous infrastructure. Manual review struggles to connect policy intent, software exposure and audit evidence.",
      /* Structural labels, not prose. "Inferred" is §03's legend word,
         printed on every point so the dashed rail never carries its state
         in stroke alone, and the key line states the count and the basis
         plainly. HawkSight has measured none of this; nothing here says
         it has. */
      state: "Inferred",
      key: ["Four conditions", "Inferred", "Not yet observed"],
      /* All four headings are DRAFT — client approval. The bodies are the
         whitepaper's, word for word, except row 4, which is only implied
         by "Audit preparation → collect mapped control evidence" and is
         not stated outright. Approve that row or cut it. */
      items: [
        { n: "Rules outlive their reason", b: "Rules accumulate as applications change and exceptions persist." },
        { n: "Estates are inherited, not designed", b: "Teams inherit heterogeneous infrastructure across acquisitions, migrations and staff turnover." },
        { n: "Review does not scale by hand", b: "Manual review struggles to connect policy intent, software exposure and audit evidence." },
        { n: "Evidence is assembled late", b: "Audit evidence is reconstructed at audit time rather than collected continuously." }
      ]
    },

    works: {
      eyebrow: "Assessment pipeline",
      title: "From configuration evidence to decision",
      lead: "A conceptual assessment pipeline, independent of a specific deployment topology.",
      steps: [
        { n: "01", name: "Collect", tag: "Configuration", b: "Configurations collected from FortiGate and Palo Alto are normalised into a common representation, enabling cross-device review of rules, actions, address and service objects, NAT, routes and interfaces." },
        { n: "02", name: "Analyze", tag: "Policy & CVEs", b: "Policy checks produce findings with severity and affected entities. Software version intelligence adds vulnerability context." },
        { n: "03", name: "Prioritize", tag: "Risk evidence", b: "Findings, configuration comparisons and control evidence are organised for remediation decisions." },
        { n: "04", name: "Govern", tag: "Review & change", b: "Selected controls consume assessment results and attestation evidence, supporting review and change decisions." }
      ],
      /* The page's legend, rendered once. The three state names and their
         descriptions are DRAFT — client approval — but the states
         themselves are the product's, from §06's evidence states. */
      legendTitle: "How to read the evidence rail",
      legend: [
        { k: "solid", n: "Observed", b: "Collected by HawkSight." },
        { k: "dashed", n: "Inferred", b: "Derived from configuration." },
        { k: "dotted", n: "Confirmed by a person", b: "Attestation or validation required." }
      ],
      close: "Collection freshness and completeness must accompany every conclusion.",
      note: "Connector permissions, credential storage, encryption, tenant boundaries, retention, high availability and data residency are confirmed with the product team before production deployment."
    },

    policy: {
      eyebrow: "Policy intelligence",
      title: "Make policy risk explainable",
      lead: "A rule-level finding should explain the condition, affected entity, severity and recommended review.",
      checks: [
        { n: "Broad access", b: "Detect unrestricted source, destination or service." },
        { n: "Risky services", b: "Identify sensitive services permitted from untrusted zones." },
        { n: "Policy overlap", b: "Review shadowing, redundancy and conflicts." },
        { n: "Object hygiene", b: "Identify duplicate or unnecessary objects." },
        { n: "Logging", b: "Identify rules lacking expected logging." },
        { n: "Usage", b: "Classify rule activity only when historical evidence is sufficient." }
      ],
      /* §0.3 — these render as DOM text at body size on the dotted rail.
         Not a tooltip, not an accordion, not a title attribute, not 11px
         grey. If either is shrunk, the section has failed its brief. */
      caveats: [
        { n: "Risk interpretation.", b: "Severity and numeric scores are separate signals. Critical findings remain visible even when a composite score is below a dashboard threshold. Rule removal requires business-owner validation and dependency review." },
        { n: "Evidence quality.", b: "Unknown usage is not proof that a rule is unused. HawkSight tracks hit-count availability, observation windows and collection freshness." }
      ]
    },

    exposure: {
      eyebrow: "Exposure intelligence",
      title: "Connect software risk and policy",
      lead: "Prioritise review using vulnerability intelligence and configuration context, not CVE counts alone.",
      /* OPEN (decision 4) — the whitepaper evidences PAN-OS correlation
         only. If FortiGate correlation is not live, narrow this sentence
         to PAN-OS before launch: as written it is a claim engineering has
         not confirmed. */
      body: "HawkSight associates firewall software versions with known CVEs, known exploited vulnerability entries and ransomware-related indicators. Affected version ranges, enabled features and vendor advisories are validated before remediation.",
      caption: "Evidence types and how each one may be interpreted",
      cols: ["Evidence", "Interpretation"],
      rows: [
        ["Software version", "Potential applicability; confirm vendor conditions."],
        ["Known exploitation", "Raises urgency, not proof of compromise."],
        ["Policy permission", "Potential access, not confirmed reachability."],
        ["Topology and NAT", "Required to establish actual network paths."]
      ],
      /* Three collected, one not. The rail visibly stops short of
         reachability, which is this section's whole argument. */
      rails: ["solid", "solid", "solid", "dotted"],
      /* Structural labels, mine, not the client's: a column header and a
         count of what the rails already say. Nothing here claims
         HawkSight has measured anything. The three STATE WORDS are
         deliberately absent — s05() reads them out of works.legend by
         rail key, so the word printed beside a rail can never drift from
         the legend that defines it. */
      stateCol: "Evidence state",
      key: ["Four evidence types", "Three observed", "One requires a person"],
      flowTitle: "Prioritisation workflow",
      flow: [
        "Confirm applicability",
        "assess reachability and asset importance",
        "review compensating controls",
        "assign patch or policy remediation ownership"
      ],
      foot: "EPSS enrichment and integrated exposure validation are potential extensions, not verified features."
    },

    gov: {
      eyebrow: "Governance & assurance",
      title: "Control evidence, not certification",
      lead: "HawkSight maps selected firewall-related checks to regulatory and security requirements.",
      caption: "Framework groups and the selected coverage mapped to each",
      cols: ["Framework group", "Selected coverage"],
      /* The count and the list live in one array so they cannot drift
         apart. frameworks.length is what FAQ 6 means by "ten". Rendered
         as text in a real table, never a logo strip — a logo strip earns
         nothing and implies an endorsement none of these bodies has
         given. */
      frameworks: ["PCI DSS", "ISO/IEC 27001", "SOC 2", "HIPAA", "GDPR", "DORA", "NIS2", "NERC CIP", "NIST SP 800-53", "SOX ITGC"],
      rows: [
        ["PCI DSS / ISO 27001 / SOC 2", "Network access, logging and change evidence."],
        ["HIPAA / GDPR", "Selected security and access safeguards."],
        ["DORA / NIS2 / NERC CIP", "Selected operational and network security controls."],
        ["NIST SP 800-53 / SOX ITGC", "Configuration, access and change controls."]
      ],
      rails: ["solid", "solid", "solid", "solid"],
      statesTitle: "Evidence states",
      /* Rail states agree with §03's legend — pass/fail solid, unknown
         dashed, attestation due and approved exception dotted — and each
         pill carries its own text label, so line style is never the only
         signal. */
      states: [
        { n: "pass", k: "solid", e: "observed" },
        { n: "fail", k: "solid", e: "observed" },
        { n: "unknown", k: "dashed", e: "inferred" },
        { n: "attestation due", k: "dotted", e: "needs an owner" },
        { n: "approved exception", k: "dotted", e: "needs an owner" }
      ],
      statesNote: "Automated evidence is bounded by the data and checks available; manual attestations require accountable owners.",
      /* §0.3 rule 1. Rendered, bordered, immediately after the pills —
         not a footnote. "compliance" here is the thing being denied,
         which is the rule's point. See the note on FAQ 3 below for the
         one place the banned word "compliant" does appear. */
      audit: "Mapped-control pass rates do not represent organization-wide compliance. HawkSight does not issue certifications or audit opinions.",
      changeTitle: "Change governance",
      change: "HawkSight reviews configuration snapshots, change requests and approval evidence, and tracks differences across rules, NAT, objects, routes and interfaces. Unauthorised change records are surfaced against approved requests.",
      changeCaveat: "Deployment, rollback and segregation-of-duties enforcement are tested in a pilot."
    },

    who: {
      eyebrow: "Enterprise value",
      title: "One view of network policy risk",
      lead: "Designed for security leaders, network operations, governance teams and managed service providers.",
      /* Rail per card = who supplies the evidence behind the answer. The
         three `src` strings are DRAFT — client approval. */
      cards: [
        { r: "CISO", q: "Which risks require intervention?", k: "solid", src: "Evidence collected by HawkSight" },
        { r: "Network engineering", q: "Which rules or objects need review?", k: "solid", src: "Evidence collected by HawkSight" },
        { r: "GRC", q: "Which selected controls lack evidence?", k: "dotted", src: "Evidence supplied by an accountable owner" },
        { r: "Operations", q: "What changed, and was it approved?", k: "dashed", src: "Evidence derived by correlation" }
      ],
      caption: "Use cases and the business value of each",
      cols: ["Use case", "Business value"],
      rows: [
        ["Policy review", "Focus engineering effort on excessive access and policy hygiene."],
        ["Vulnerability prioritisation", "Identify software risk and known exploitation indicators."],
        ["Audit preparation", "Collect mapped control evidence and identify missing attestations."],
        ["Change oversight", "Review configuration differences and approval records."]
      ],
      rails: ["solid", "solid", "dotted", "dashed"],
      coverage: "Fortinet FortiGate and Palo Alto PAN-OS / Panorama configuration analysis. Selected controls mapped to PCI DSS, ISO/IEC 27001, SOC 2, HIPAA, GDPR, DORA, NIS2, NERC CIP, NIST SP 800-53 and SOX ITGC."
    },

    /* OPEN (decision 2) — ships false. "61 findings, 42 CVEs, 11 known
       exploited" from a two-firewall sample is the most persuasive content
       on the page and the most exposed: the source explicitly forbids
       reading it as a benchmark. Recommendation is to keep it in the gated
       whitepaper and link to that instead. When publish is false the
       section is not rendered at all — no placeholder, no "coming soon".
       Flipping one boolean ships it, disclaimer and all. */
    sample: {
      publish: false,
      eyebrow: "Sample assessment",
      title: "A measurable starting point",
      lead: "Illustrative results from a supplied two-firewall sample assessment dated December 16, 2026. This is not a production benchmark.",
      caption: "Metrics reported by the supplied two-firewall sample assessment",
      cols: ["Metric", "Reported result"],
      rows: [
        ["Devices / non-default rules", "2 / 45"],
        ["Open findings", "61 — 3 critical, 2 high, 6 medium, 12 low, 38 informational"],
        ["Software CVEs / known exploited", "42 / 11"],
        ["Rule usage", "44 with insufficient history; 1 without hit data"],
        ["Change activity", "No change requests or pushes in the sample window"]
      ],
      rails: ["solid", "solid", "solid", "dashed", "solid"],
      interp: "The sample exposes a critical any-any rule and risky inbound service permissions. Zero rules above the configured risk threshold must not be interpreted as zero critical findings.",
      /* Body size, same colour as the metrics, directly beneath them. */
      limits: "The sample does not demonstrate end-to-end reachability validation, completed recertification, successful automated changes or enterprise-scale throughput. CVE counts have not been independently verified."
    },

    pilot: {
      /* Off at the client's request, and NOTHING was deleted: cta below,
         the builder's branch in s09() and every .hsg-cta rule in
         HawkSight.css are still here, so it comes back with one boolean.

         Note the consequence, which is now the whole page's: §01 having
         been removed, this band was the last place a visitor could act,
         so HawkSight now asks the visitor to do nothing anywhere. That
         is only correct if a global Elementor CTA sits above or below
         this page. See HawkSight.html, consequence a. */
      showCta: false,

      eyebrow: "Enterprise adoption",
      title: "Validate before expanding",
      lead: "A structured pilot establishes technical confidence and measurable operational value.",
      phases: [
        { n: "Discover", b: "Inventory reconciled; collection freshness and scope recorded." },
        { n: "Assess", b: "Representative rule findings manually validated; false positives tracked." },
        { n: "Govern", b: "Approved change and snapshot comparison demonstrated." },
        { n: "Measure", b: "Review time, evidence coverage and remediation closure tracked." },
        { n: "Scale", b: "Target device counts, rule volumes, isolation and recovery tested." }
      ],
      discoveryTitle: "Technical discovery",
      discovery: "Agree supported platforms, deployment and security architecture, operational ownership, support requirements and success criteria before rollout. Confirm supported versions, collection methods, deployment model, historical data requirements and change workflow capabilities during discovery.",
      /* §0.3 rule 4 — proposed direction, never an integrations feature
         row. OPEN (decision 7): a visitor who also reads the HawkStrike
         and ARTEX pages will ask which product validates exposure. Not a
         CSS problem; the client's answer may rewrite this paragraph. */
      ecoTitle: "Ecosystem",
      ecoA: "HawkINT threat intelligence, HawkStrike exposure validation and Unified Cyber Defense monitoring could enrich a shared remediation workflow. These integrations are proposed, not established.",
      ecoLinks: [
        { label: "HawkINT", href: "/hawkint/" },
        { label: "HawkStrike", href: "/hawkstrike-automated-pen-testing-security-validation/" },
        { label: "UCD", href: "/ucd/" }
      ],
      /* One heading, one button, nothing else. */
      cta: {
        title: "See beyond the firewall.",
        label: "Request a HawkSight technical demonstration",
        href: "https://cybrhawk.com/request-for-demo/",
        id: "footer-primary"
      }
    },

    faq: {
      eyebrow: "Questions",
      title: "Frequently asked questions",
      /* These six answers are reproduced character for character in the
         FAQPage block in HawkSight-schema.html. Edit both or neither.
         <details> content is indexable, which is why the FAQ uses it
         rather than a JS accordion. */
      items: [
        { q: "What is network security policy and exposure management?",
          a: "It is the practice of analysing firewall configurations to identify policy risk, correlating software versions with vulnerability intelligence, and organising the results as control evidence for governance and audit. HawkSight performs this across heterogeneous firewall estates." },
        { q: "Which firewalls does HawkSight support?",
          a: "HawkSight demonstrates configuration analysis for Fortinet FortiGate and Palo Alto PAN-OS and Panorama. Supported versions and collection methods are confirmed during technical discovery." },
        /* CONFLICT IN THE SOURCE, decision 9. §0.3 rule 1 says the word
           "compliant" must not appear on this page; §10 question 3 is
           the word, verbatim. Kept as written, because here the word is
           a question being answered "No." rather than a claim, and it is
           the exact long-tail query a prospect types. Change the
           question to "Does HawkSight certify my organisation?" if the
           rule is meant literally — but then edit the FAQPage block in
           HawkSight-schema.html in the same breath. */
        { q: "Does HawkSight make my organisation compliant?",
          a: "No. HawkSight maps selected firewall-related checks to ten frameworks and produces control evidence. Mapped-control pass rates do not represent organization-wide compliance, and HawkSight does not issue certifications or audit opinions." },
        { q: "How does HawkSight prioritise firewall vulnerabilities?",
          a: "It associates firewall software versions with known CVEs, known exploited vulnerability entries and ransomware-related indicators, then supports a workflow of confirming applicability, assessing reachability and asset importance, reviewing compensating controls and assigning ownership." },
        { q: "Can HawkSight tell me which firewall rules are unused?",
          a: "It classifies rule activity only where historical evidence is sufficient. Unknown usage is not proof that a rule is unused, so hit-count availability, observation windows and collection freshness are tracked alongside every usage classification." },
        { q: "Which frameworks does HawkSight map to?",
          a: "PCI DSS, ISO/IEC 27001, SOC 2, HIPAA, GDPR, DORA, NIS2, NERC CIP, NIST SP 800-53 and SOX ITGC — selected network access, logging, configuration and change controls in each." }
      ]
    }
  };

  /* ---- Icons -----------------------------------------------------------
     One map. Inline SVG only — no icon font, no emoji anywhere.
     ---------------------------------------------------------------------- */
  var ICONS = {
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    chev: '<path d="m6 9 6 6 6-6"/>'
  };

  function icon(name, cls) {
    return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
  }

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
    if (window.console) console.error("HSG: " + msg, err || "");
  }

  var H = CONTENT.headingTag === "h1" ? "h1" : "h2";

  // An empty eyebrow renders no eyebrow at all, rather than a bare rule
  // and dot above the heading.
  function head(id, eyebrow, title, lead) {
    return (eyebrow
        ? '<p class="hsg-eyebrow hsg-rise"><span class="hsg-eyebrow__dot" aria-hidden="true"></span>' +
          esc(eyebrow) + "</p>"
        : "") +
      "<" + H + ' class="hsg-h2 hsg-rise hsg-rise--1" id="' + id + '-title">' + esc(title) + "</" + H + ">" +
      (lead ? '<p class="hsg-lead hsg-rise hsg-rise--2">' + esc(lead) + "</p>" : "");
  }

  function cta(c, kind) {
    return '<a class="hsg-btn hsg-btn--' + kind + '" href="' + esc(c.href) + '" data-hsg-cta="' + esc(c.id) + '">' +
      "<span>" + esc(c.label) + "</span>" + icon("arrow", "hsg-btn__i") + "</a>";
  }

  /* One table builder for §05–§08. Explicit roles are carried because the
     ≤767px stacked layout sets display:block, which would otherwise drop
     table semantics; with the roles it still reads as a table, in row
     order. Column labels repeat from data-label — real markup, and the
     header stays in the accessibility tree rather than being removed. */
  function tbl(cls, c, rails) {
    var th = "", tb = "", i, j, row, cells;
    for (i = 0; i < c.cols.length; i++) {
      th += '<th scope="col" role="columnheader">' + esc(c.cols[i]) + "</th>";
    }
    for (i = 0; i < c.rows.length; i++) {
      row = c.rows[i];
      cells = '<th scope="row" role="rowheader" data-label="' + esc(c.cols[0]) + '">' +
        '<span class="hsg-rail hsg-rail--' + esc((rails && rails[i]) || "solid") + '">' +
        esc(row[0]) + "</span></th>";
      for (j = 1; j < row.length; j++) {
        cells += '<td role="cell" data-label="' + esc(c.cols[j]) + '">' + esc(row[j]) + "</td>";
      }
      tb += '<tr role="row" class="hsg-fade" style="--i:' + i + '">' + cells + "</tr>";
    }
    return '<div class="hsg-scroll hsg-rise hsg-rise--3">' +
      '<table class="hsg-t ' + cls + '" role="table">' +
      '<caption class="hsg-vh">' + esc(c.caption) + "</caption>" +
      '<thead role="rowgroup"><tr role="row">' + th + "</tr></thead>" +
      '<tbody role="rowgroup">' + tb + "</tbody></table></div>";
  }

  /* ---- Builders --------------------------------------------------------- */

  /* §01 — THE INSTRUMENT. Not six cards: one spine with six readings
     taken off it. Each <li> IS a .hsg-rail, flush with the row above, so
     the six segments stack into one continuous line whose STROKE changes
     where the evidence changes. The entrance class sits on the row's
     CHILDREN, never on the <li>, so the spine is drawn and standing
     while the readings are still arriving — the instrument is built,
     then the readings land on it.

     head() is not reused: the tagline sits between the H2 and the lead,
     and head() is shared by nine other sections, so it does not grow a
     §01-only argument. The three lines are written out instead, and the
     H2's id still matches what mount() puts on aria-labelledby.

     The index is aria-hidden — the <ol> already conveys ordinality and a
     screen reader should not hear "zero one" before every name. The
     state word is real text, not a title attribute and not pseudo-element
     content, because a 1px dash pattern says nothing to a screen reader.
     The <a> wraps the NAME alone, so the link text is the pillar. */
  function s01() {
    var c = CONTENT.overview, li = "", lg = "", i, p, ri, st;

    for (i = 0; i < c.pillars.length; i++) {
      p = c.pillars[i];
      ri = " hsg-rise hsg-rise--n";
      st = ' style="--i:' + (i + 1) + '"';
      li += '<li class="hsg-s01__p hsg-rail hsg-rail--' + esc(p.k) + '">' +
        '<span class="hsg-s01__n' + ri + '"' + st + ' aria-hidden="true">' + esc(p.n) + "</span>" +
        '<h3 class="hsg-s01__h' + ri + '"' + st + '>' +
          '<a class="hsg-s01__a" href="' + esc(p.href) + '">' + esc(p.name) + "</a></h3>" +
        '<p class="hsg-s01__s' + ri + '"' + st + '>' + esc(p.w) + "</p>" +
        '<p class="hsg-s01__b' + ri + '"' + st + '>' + esc(p.b) + "</p></li>";
    }
    for (i = 0; i < c.legend.length; i++) {
      lg += '<li class="hsg-s01__l hsg-rail hsg-rail--' + esc(c.legend[i].k) + '">' +
        esc(c.legend[i].w) + "</li>";
    }

    /* The intro and the legend are ONE element, .hsg-s01__side, because a
       grid item can only stick inside its own grid area: as two items in
       two rows neither has anywhere to travel. Together they are one
       short item in a tall row, which is the whole sticky mechanism. It
       also puts the legend in front of the readings it explains at every
       width, so nothing is placed out of DOM order. */
    return '<div class="hsg-s01__grid">' +
      '<div class="hsg-s01__side">' +
        '<div class="hsg-s01__intro">' +
          '<p class="hsg-eyebrow hsg-rise hsg-rise--1">' +
            '<span class="hsg-eyebrow__dot" aria-hidden="true"></span>' + esc(c.eyebrow) + "</p>" +
          "<" + H + ' class="hsg-h2 hsg-rise hsg-rise--2" id="hsg-s01-title">' +
            esc(c.title) + "</" + H + ">" +
          '<p class="hsg-s01__tag hsg-rise hsg-rise--3">' + esc(c.tagline) + "</p>" +
          '<p class="hsg-lead hsg-s01__lead hsg-rise hsg-rise--n" style="--i:7">' +
            esc(c.lead) + "</p>" +
        "</div>" +
        '<div class="hsg-s01__legend hsg-rise hsg-rise--n" style="--i:8">' +
          '<p class="hsg-s01__lt" id="hsg-s01-legend">' + esc(c.legendTitle) + "</p>" +
          '<ul class="hsg-s01__ll" aria-labelledby="hsg-s01-legend">' + lg + "</ul>" +
        "</div>" +
      "</div>" +
      '<ol class="hsg-s01__ps">' + li + "</ol></div>";
  }

  /* §02 — THE CONSTANT COLUMN. No index is generated: the left track
     carries the evidence state and nothing else, so four unlike
     conditions print one unchanging reading. CONTENT.body restates
     items 1–3 and repeats items[2].b outright, so it runs as a précis
     BEFORE the lead, putting the section's largest type between the
     restatement and the rows it restates. The --i stagger runs on from
     the key line, so the column cascades once rather than twice. */
  function s02() {
    var c = CONTENT.problem, li = "", k = "", i;

    for (i = 0; i < c.key.length; i++) {
      k += '<span class="hsg-s02__k">' + esc(c.key[i]) + "</span>";
    }
    for (i = 0; i < c.items.length; i++) {
      li += '<li class="hsg-cond hsg-rail hsg-rail--dashed hsg-rise hsg-rise--n" style="--i:' + (i + 2) + '">' +
        '<p class="hsg-cond__s">' + esc(c.state) + "</p>" +
        '<h3 class="hsg-h3 hsg-cond__n">' + esc(c.items[i].n) + "</h3>" +
        '<p class="hsg-cond__b">' + esc(c.items[i].b) + "</p></li>";
    }

    return head("hsg-s02", c.eyebrow, c.title) +
      '<p class="hsg-body hsg-s02__abs hsg-rise hsg-rise--2">' + esc(c.body) + "</p>" +
      '<p class="hsg-s02__lead hsg-rise hsg-rise--3">' + esc(c.lead) + "</p>" +
      '<p class="hsg-s02__key hsg-rise hsg-rise--n" style="--i:1">' + k + "</p>" +
      '<ul class="hsg-conds">' + li + "</ul>";
  }

  function s03() {
    var c = CONTENT.works, li = "", lg = "", i;
    for (i = 0; i < c.steps.length; i++) {
      li += '<li class="hsg-step hsg-rise hsg-rise--n" style="--i:' + i + '">' +
        '<span class="hsg-step__n" aria-hidden="true">' + esc(c.steps[i].n) + "</span>" +
        '<span class="hsg-step__node" aria-hidden="true"></span>' +
        '<h3 class="hsg-step__name">' + esc(c.steps[i].name) + "</h3>" +
        '<p class="hsg-step__tag">' + esc(c.steps[i].tag) + "</p>" +
        '<p class="hsg-step__b">' + esc(c.steps[i].b) + "</p></li>";
    }
    for (i = 0; i < c.legend.length; i++) {
      lg += '<li class="hsg-leg hsg-rail hsg-rail--' + esc(c.legend[i].k) + '">' +
        '<span class="hsg-leg__n">' + esc(c.legend[i].n) + "</span> " +
        '<span class="hsg-leg__b">' + esc(c.legend[i].b) + "</span></li>";
    }
    return head("hsg-s03", c.eyebrow, c.title, c.lead) +
      '<ol class="hsg-steps">' + li + "</ol>" +
      '<div class="hsg-legend hsg-rise hsg-rise--3">' +
        '<h3 class="hsg-legend__t">' + esc(c.legendTitle) + "</h3>" +
        '<ul class="hsg-legend__l">' + lg + "</ul></div>" +
      '<p class="hsg-close hsg-rise hsg-rise--3">' + esc(c.close) + "</p>" +
      '<p class="hsg-note hsg-rise hsg-rise--3">' + esc(c.note) + "</p>";
  }

  function s04() {
    var c = CONTENT.policy, d = "", cv = "", i;
    for (i = 0; i < c.checks.length; i++) {
      d += '<div class="hsg-check hsg-rise hsg-rise--n" style="--i:' + i + '">' +
        '<dt class="hsg-check__name">' + esc(c.checks[i].n) + "</dt>" +
        '<dd class="hsg-check__body">' + esc(c.checks[i].b) + "</dd></div>";
    }
    for (i = 0; i < c.caveats.length; i++) {
      cv += '<p class="hsg-caveat hsg-rail hsg-rail--dotted hsg-rise hsg-rise--3">' +
        '<strong class="hsg-caveat__n">' + esc(c.caveats[i].n) + "</strong> " +
        esc(c.caveats[i].b) + "</p>";
    }
    return head("hsg-s04", c.eyebrow, c.title, c.lead) +
      '<dl class="hsg-checks">' + d + "</dl>" +
      '<div class="hsg-caveats">' + cv + "</div>";
  }

  /* §05 is built as a readout, not a table of four rows: three channels
     return a reading and the fourth returns nothing, which is the page's
     strongest claim and the one place it is made at size. tbl() is not
     reused here because the readout carries a third column, an index and
     a full-height rail per row; tbl() keeps its exact output for §06,
     §07 and §08. The semantics it guarantees are kept verbatim: real
     <table>, visually-hidden <caption>, explicit roles for the ≤767px
     block layout, scope= on every header and data-label on every cell.

     The state word is looked up in §03's legend by rail key rather than
     stored beside the rows, so the notation and its name are one source.
     Decoration is the trace and the index; both are drawn in CSS or
     marked aria-hidden, and no state is carried by line style alone. */
  function s05() {
    var c = CONTENT.exposure, cols = c.cols.concat([c.stateCol]),
        k = "", th = "", tb = "", f = "", i, row;

    function state(key) {
      var L = CONTENT.works.legend, n;
      for (n = 0; n < L.length; n++) { if (L[n].k === key) return L[n].n; }
      return "";
    }

    for (i = 0; i < c.key.length; i++) {
      k += '<span class="hsg-ev__k">' + esc(c.key[i]) + "</span>";
    }
    for (i = 0; i < cols.length; i++) {
      th += '<th scope="col" role="columnheader">' + esc(cols[i]) + "</th>";
    }
    for (i = 0; i < c.rows.length; i++) {
      row = c.rows[i];
      tb += '<tr role="row" class="hsg-fade" style="--i:' + i + '" ' +
        'data-hsg-ev="' + esc(c.rails[i]) + '">' +
        '<th scope="row" role="rowheader" data-label="' + esc(cols[0]) + '" ' +
          'class="hsg-ev__h hsg-rail hsg-rail--' + esc(c.rails[i]) + '">' +
          '<span class="hsg-ev__i">' + esc(i < 9 ? "0" + (i + 1) : i + 1) + "</span>" +
          '<span class="hsg-ev__n">' + esc(row[0]) + "</span></th>" +
        '<td role="cell" data-label="' + esc(cols[1]) + '" class="hsg-ev__d">' +
          esc(row[1]) + "</td>" +
        '<td role="cell" data-label="' + esc(cols[2]) + '" class="hsg-ev__s">' +
          esc(state(c.rails[i])) + "</td></tr>";
    }
    /* The workflow is a procedure, not evidence: an <ol> carries the
       order, so the arrow glyph goes and the numerals are decoration. */
    for (i = 0; i < c.flow.length; i++) {
      f += '<li class="hsg-proc__i">' +
        '<span class="hsg-proc__n" aria-hidden="true">' +
          esc(i < 9 ? "0" + (i + 1) : i + 1) + "</span>" +
        esc(c.flow[i]) + "</li>";
    }

    return head("hsg-s05", c.eyebrow, c.title, c.lead) +
      '<p class="hsg-body hsg-rise hsg-rise--3">' + esc(c.body) + "</p>" +
      '<div class="hsg-ev hsg-rise hsg-rise--3">' +
        '<p class="hsg-ev__key">' + k + "</p>" +
        '<div class="hsg-scroll">' +
          '<table class="hsg-t hsg-t--ev" role="table">' +
            '<caption class="hsg-vh">' + esc(c.caption) + "</caption>" +
            '<thead role="rowgroup"><tr role="row">' + th + "</tr></thead>" +
            '<tbody role="rowgroup">' + tb + "</tbody></table></div></div>" +
      '<div class="hsg-proc hsg-rise hsg-rise--3">' +
        '<p class="hsg-proc__t">' + esc(c.flowTitle) + "</p>" +
        '<ol class="hsg-proc__l">' + f + "</ol></div>" +
      '<p class="hsg-foot hsg-rail hsg-rail--dotted hsg-rise hsg-rise--3">' + esc(c.foot) + "</p>";
  }

  function s06() {
    var c = CONTENT.gov, p = "", i;
    for (i = 0; i < c.states.length; i++) {
      p += '<li class="hsg-pill hsg-rail hsg-rail--' + esc(c.states[i].k) + '">' +
        '<span class="hsg-pill__n">' + esc(c.states[i].n) + "</span>" +
        '<span class="hsg-pill__e">' + esc(c.states[i].e) + "</span></li>";
    }
    return head("hsg-s06", c.eyebrow, c.title, c.lead) +
      tbl("hsg-t--fw", c, c.rails) +
      '<div class="hsg-states hsg-rise hsg-rise--3">' +
        '<h3 class="hsg-states__t">' + esc(c.statesTitle) + "</h3>" +
        '<ul class="hsg-pills">' + p + "</ul>" +
        '<p class="hsg-body">' + esc(c.statesNote) + "</p></div>" +
      '<p class="hsg-audit hsg-rise hsg-rise--3">' + esc(c.audit) + "</p>" +
      '<div class="hsg-change hsg-rail hsg-rail--solid hsg-rise hsg-rise--3">' +
        '<h3 class="hsg-h3">' + esc(c.changeTitle) + "</h3>" +
        '<p class="hsg-body">' + esc(c.change) + "</p>" +
        '<p class="hsg-body hsg-change__cv">' + esc(c.changeCaveat) + "</p></div>";
  }

  function s07() {
    var c = CONTENT.who, k = "", i;
    for (i = 0; i < c.cards.length; i++) {
      k += '<li class="hsg-card hsg-rail hsg-rail--' + esc(c.cards[i].k) + ' hsg-rise hsg-rise--n" style="--i:' + i + '">' +
        '<h3 class="hsg-card__r">' + esc(c.cards[i].r) + "</h3>" +
        '<p class="hsg-card__q">' + esc(c.cards[i].q) + "</p>" +
        '<p class="hsg-card__s">' + esc(c.cards[i].src) + "</p></li>";
    }
    return head("hsg-s07", c.eyebrow, c.title, c.lead) +
      '<ul class="hsg-cards">' + k + "</ul>" +
      tbl("hsg-t--uc", c, c.rails) +
      '<p class="hsg-cover hsg-rise hsg-rise--3">' + esc(c.coverage) + "</p>";
  }

  function s08() {
    var c = CONTENT.sample;
    if (!c.publish) return "";   // gated — decision 2. Nothing renders at all.
    return head("hsg-s08", c.eyebrow, c.title, c.lead) +
      tbl("hsg-t--mx", c, c.rails) +
      '<p class="hsg-body hsg-rise hsg-rise--3">' + esc(c.interp) + "</p>" +
      '<p class="hsg-limits hsg-rail hsg-rail--dotted hsg-rise hsg-rise--3">' + esc(c.limits) + "</p>";
  }

  function s09() {
    var c = CONTENT.pilot, li = "", lk = "", band = "", i;
    for (i = 0; i < c.phases.length; i++) {
      li += '<li class="hsg-ph hsg-rise hsg-rise--n" style="--i:' + i + '">' +
        '<span class="hsg-ph__n" aria-hidden="true">0' + (i + 1) + "</span>" +
        '<h3 class="hsg-ph__name">' + esc(c.phases[i].n) + "</h3>" +
        '<p class="hsg-ph__b">' + esc(c.phases[i].b) + "</p></li>";
    }
    for (i = 0; i < c.ecoLinks.length; i++) {
      if (i) lk += '<span class="hsg-eco__s" aria-hidden="true">&#183;</span>';
      lk += '<a href="' + esc(c.ecoLinks[i].href) + '">' + esc(c.ecoLinks[i].label) + "</a>";
    }
    // The one call to action, gated. Off, §09 ends on the ecosystem
    // paragraph and its dotted rail — the page's last word stays a
    // caveat, which is in character.
    if (c.showCta) {
      band = '<section class="hsg-cta hsg-rise hsg-rise--3" aria-labelledby="hsg-cta-title">' +
        "<" + H + ' class="hsg-cta__h" id="hsg-cta-title">' + esc(c.cta.title) + "</" + H + ">" +
        cta(c.cta, "a") + "</section>";
    }
    return head("hsg-s09", c.eyebrow, c.title, c.lead) +
      '<ol class="hsg-phs hsg-rail hsg-rail--solid">' + li + "</ol>" +
      '<div class="hsg-disc hsg-rise hsg-rise--3">' +
        '<h3 class="hsg-h3">' + esc(c.discoveryTitle) + "</h3>" +
        '<p class="hsg-body">' + esc(c.discovery) + "</p></div>" +
      '<div class="hsg-eco hsg-rail hsg-rail--dotted hsg-rise hsg-rise--3">' +
        '<h3 class="hsg-h3">' + esc(c.ecoTitle) + "</h3>" +
        '<p class="hsg-body">' + esc(c.ecoA) + "</p>" +
        '<p class="hsg-eco__l">' + lk + "</p></div>" +
      band;
  }

  function s10() {
    var c = CONTENT.faq, d = "", i;
    for (i = 0; i < c.items.length; i++) {
      d += '<details class="hsg-faq hsg-rise hsg-rise--n" style="--i:' + i + '"' + (i === 0 ? " open" : "") + ">" +
        '<summary class="hsg-faq__q"><span>' + esc(c.items[i].q) + "</span>" +
        icon("chev", "hsg-faq__i") + "</summary>" +
        '<div class="hsg-faq__a"><p>' + esc(c.items[i].a) + "</p></div></details>";
    }
    return head("hsg-s10", c.eyebrow, c.title) + '<div class="hsg-faqs">' + d + "</div>";
  }

  /* ---- Motion ----------------------------------------------------------
     ONE IntersectionObserver for the whole page, never one per element.
     .is-armed is added by JS just before observing, so the resting style
     IS the final state and a section that is never armed is never hidden.
     After entry the page is still: no idle animation, no parallax, no
     scroll scrubbing.
     ---------------------------------------------------------------------- */
  var io = null;

  function arm(sec) {
    if (!sec) return;
    if (reduced() || !("IntersectionObserver" in window) || editing()) {
      sec.classList.add("is-in");
      return;
    }
    sec.classList.add("is-armed");
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        var i;
        for (i = 0; i < entries.length; i++) {
          if (!entries[i].isIntersecting) continue;
          entries[i].target.classList.add("is-in");
          io.unobserve(entries[i].target);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    io.observe(sec);
  }

  /* ---- Mount -----------------------------------------------------------
     The Elementor container carries hsg-s0N; the <section> with the id and
     aria-labelledby is injected inside it, so the markup contract holds
     with or without Elementor. The background layer carries both the
     shared class and the per-section one the contract names.
     ---------------------------------------------------------------------- */
  var SECTIONS = [
    { k: "hsg-s01", b: s01 },
    { k: "hsg-s02", b: s02 }, { k: "hsg-s03", b: s03 },
    { k: "hsg-s04", b: s04 }, { k: "hsg-s05", b: s05 }, { k: "hsg-s06", b: s06 },
    { k: "hsg-s07", b: s07 }, { k: "hsg-s08", b: s08 }, { k: "hsg-s09", b: s09 },
    { k: "hsg-s10", b: s10 }
  ];

  function mount(def) {
    var root = document.querySelector("." + def.k), host, html, sec;
    if (!root) return false;
    if (root.getAttribute("data-hsg-built")) return true;   // idempotent

    html = def.b();
    root.setAttribute("data-hsg-built", "1");
    if (!html) return true;                                 // gated out (08)

    host = root.querySelector(".e-con-inner") || root;
    host.insertAdjacentHTML("beforeend",
      '<section class="hsg-sec" id="' + def.k + '" aria-labelledby="' + def.k + '-title">' +
        '<div class="hsg-sec__bg ' + def.k + '__bg" aria-hidden="true"></div>' +
        '<div class="hsg-wrap">' + html + "</div>" +
      "</section>");

    sec = root.querySelector(".hsg-sec");
    arm(sec);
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
