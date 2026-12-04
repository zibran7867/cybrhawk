/* =====================================================================
   CybrHawk - Cybersecurity Services page, sections 01–11
   ---------------------------------------------------------------------
   The Elementor container markup is fixed, so this script injects each
   section's markup into its own empty container and pairs with
   service.css. The FAQ and the final call to action are not built here;
   section 11 ends on white so the site's closing CTA component, which
   follows it, joins without a seam.

   One container per section, in page order, each set to Full Width with
   padding 0 and no background, its class in the CSS Classes field:

     cs-hero      cs-board     cs-lifecycle  cs-defend   cs-respond
     cs-prepare   cs-pentest   cs-access     cs-pro      cs-engage
     cs-trust

   On build each container also gets `cs-section` (and `cs-section--dark`
   for the three dark grounds), which carries the shared tokens, so
   editors only ever type the one class. A missing container skips only
   its own section, and an error in one builder is logged without
   stopping the others.

   "The Watch Floor": every service belongs to a mode that says when it
   works for you - Prepare (before an attack), Defend (every hour), Respond
   (when something gets through), Support (across every stage). The mode
   is both the page's structure and its colour: an element with
   `cs-mode--<mode>` sets --cs-tone and --cs-tone-ink, which its lights,
   chips and numbers read. A mode is never shown by colour alone; its
   label always travels with it. Red means Respond and nothing else.

   If a live class differs, change SECTIONS below - they are the only
   selectors this file touches (service.css is scoped to the same
   classes, so rename it there too).
   ===================================================================== */
(function () {
  "use strict";

  // One container class per section. "" skips that section.
  var SECTIONS = {
    hero: ".cs-hero",
    board: ".cs-board",
    lifecycle: ".cs-lifecycle",
    defend: ".cs-defend",
    respond: ".cs-respond",
    prepare: ".cs-prepare",
    pentest: ".cs-pentest",
    access: ".cs-access",
    pro: ".cs-pro",
    engage: ".cs-engage",
    trust: ".cs-trust"
  };

  // Sections on a dark ground; their container also gets cs-section--dark.
  var DARK = { hero: true, defend: true, pentest: true };

  /* ---- Content (edit freely) -----------------------------------------

     Every string a reader sees lives here; the builders hard-code none.
     In any title, "\n" becomes a line break and [[double brackets]] set
     that run in the accent colour. An empty string is not rendered, and
     neither is its wrapper; a link or button with an empty href is not
     rendered at all.

     The copy is a DRAFT for business approval. Every open item carries a
     // TODO: beside it. Curly apostrophes (’) throughout.

     Every CTA carries data-cs-cta="<placement>" for click
     tracking in GTM.
     -------------------------------------------------------------------- */
  var CONTENT = {

    // The four modes, as their chips and labels read. Board rows, panels
    // and sheets name a mode by key; the label comes from here.
    modes: {
      prepare: "Prepare",
      defend: "Defend",
      respond: "Respond",
      support: "Support"
    },

    hero: {
      eyebrow: "Cybersecurity Services",
      // From the homepage card. Line 2 is the accent.
      title: "Expertise when and where\n[[your organization needs it.]]",
      // TODO: approve the count change ("Eight" → "Nine", for the
      // Website Accessibility Assessment).
      text: "Nine services, one accountable team. CybrHawk analysts, responders, and assessors work alongside your staff - watching your environment around the clock, preparing you before an attack, and standing with you when one gets through.",
      // From the homepage card.
      tagline: ["Expertise.", "Readiness.", "Resilience."],
      primary: { label: "Talk to a Security Expert", href: "https://cybrhawk.com/contact/" },
      secondary: { label: "Explore the Services", href: "#cs-board" },
      // The coverage console beside the copy (decoration, aria-hidden: the
      // board that follows is where the services are read). Each row is a
      // mode; its chips are the board rows in that mode. label and local
      // frame the viewer’s own local time, read once on load.
      console: {
        label: "ON WATCH",
        local: "LOCAL TIME",
        rows: [
          { mode: "prepare", when: "Before an attack" },
          { mode: "defend",  when: "Every hour of every day", status: "24/7", hours: true },
          { mode: "respond", when: "When something gets through" },
          { mode: "support", when: "Across every stage" }
        ]
      }
    },

    board: {
      eyebrow: "The Service Board",
      // TODO: approve the count change ("Eight" → "Nine").
      title: "Nine services.\n[[One team on watch.]]",
      text: "Start with a single engagement or combine services into a full program. Every service is delivered by the same CybrHawk team, on the same platform, with one point of accountability.",
      // The board's column header. It is aria-hidden: each row reads in
      // full on its own.
      header: ["No.", "Service", "What it does", "Mode"],
      // Read (not shown) before a status, so a row ends "…, available 24/7".
      statusPrefix: "available",
      // The order here numbers the services (01–09) everywhere on the page.
      // id: the service's key; its detail block on this page is #cs-<id>.
      // The mode here also sets the colour of the service's own section.
      rows: [
        { id: "soc",        name: "24/7 Managed SOC",                      summary: "Continuous monitoring, triage, and response - around the clock.",   mode: "defend",  status: "24/7", href: "#cs-soc" },
        { id: "ir",         name: "Incident Response & Digital Forensics", summary: "Contain, investigate, and recover - with evidence that holds up.",  mode: "respond", status: "",     href: "#cs-ir" },
        { id: "ccc",        name: "Cyber Command Center",                  summary: "One operational picture for your leadership and security teams.",   mode: "defend",  status: "24/7", href: "#cs-ccc" },
        { id: "risk",       name: "Risk Assessments",                      summary: "Know which risks matter most to your business - and why.",          mode: "prepare", status: "",     href: "#cs-risk" },
        { id: "pentest",    name: "Penetration Testing",                   summary: "Find the paths an attacker would take, before they do.",            mode: "prepare", status: "",     href: "#cs-pentest" },
        { id: "assess",     name: "Security Assessments",                  summary: "An honest measure of your controls, architecture, and posture.",    mode: "prepare", status: "",     href: "#cs-assess" },
        { id: "compliance", name: "Compliance Readiness",                  summary: "Get audit-ready, and stay that way.",                               mode: "prepare", status: "",     href: "#cs-compliance" },
        // TODO: confirm the mode. Prepare's row reads "Before an attack", and an
        // accessibility audit is not about attacks. If it changes, move its
        // lifecycle link to the matching column too.
        { id: "access",     name: "Website Accessibility Assessment",      summary: "Make your website usable for everyone and reduce your compliance risk.", mode: "prepare", status: "", href: "#cs-access" },
        { id: "pro",        name: "Professional Services",                 summary: "Experts to plan, deploy, and run your security program.",           mode: "support", status: "",     href: "#cs-pro" }
      ]
    },

    lifecycle: {
      eyebrow: "How It Fits Together",
      title: "Before, during, and after\n[[every incident.]]",
      text: "Each service covers a different moment in your security. Together, they leave no gap between preparing for an attack and recovering from one.",
      // In time order. Widths follow the service count (Prepare holds five).
      columns: [
        { mode: "prepare", time: "BEFORE", title: "Prepare",
          text: "Find and fix weaknesses while there’s still time.",
          links: [
            { label: "Risk Assessments",     href: "#cs-risk" },
            { label: "Security Assessments", href: "#cs-assess" },
            { label: "Penetration Testing",  href: "#cs-pentest" },
            { label: "Compliance Readiness", href: "#cs-compliance" },
            { label: "Website Accessibility Assessment", href: "#cs-access" }
          ] },
        { mode: "defend", time: "ALWAYS ON", title: "Defend",
          text: "Spot threats early and stop them before they spread.",
          links: [
            { label: "24/7 Managed SOC",     href: "#cs-soc" },
            { label: "Cyber Command Center", href: "#cs-ccc" }
          ] },
        { mode: "respond", time: "WHEN IT HAPPENS", title: "Respond",
          text: "Contain the damage, find the cause, and recover.",
          links: [
            { label: "Incident Response & Digital Forensics", href: "#cs-ir" }
          ] }
      ],
      support: {
        label: "SUPPORT · ACROSS EVERY STAGE",
        text: "Professional Services - the specialists behind every stage, from planning and deployment to day-to-day operations.",
        link: { label: "Explore Professional Services", href: "#cs-pro" }
      },
      // Rides the loop arrow (Respond back to Prepare) on wide screens, and
      // is plain text under the band for screen readers and phones.
      loop: "Every incident sharpens the next assessment."
    },

    defend: {
      eyebrow: "Defend · Around the Clock",
      title: "Eyes on your environment,\n[[every hour of every day.]]",
      text: "Attackers don’t keep office hours, and neither do we. Our analysts watch, investigate, and act - and our command center keeps everyone working from the same picture.",
      soc: {
        icon: "headset",
        title: "24/7 Managed SOC",
        text: "Our analysts monitor your environment continuously, separate real threats from noise, and act on them - so your team isn’t left sorting alerts at 3 a.m.",
        list: [
          "Continuous monitoring across endpoints, network, cloud, and identity",
          "Alert triage and investigation by experienced analysts",
          "Threat hunting informed by HawkINT threat intelligence",
          "Containment actions agreed with you in advance",
          "Clear escalation paths and regular reporting"
        ],
        // The 24-segment shift strip: its end labels, and the caption shown
        // as text under it.
        visual: { caption: "NO GAPS IN COVERAGE", start: "00:00", end: "24:00" },
        // TODO: URL for "See how our SOC works" (empty hides the link).
        link: { label: "See how our SOC works", href: "" }
      },
      ccc: {
        icon: "command",
        title: "Cyber Command Center",
        text: "A single operational view of your security - threats, incidents, exposure, and response - shared by your leadership and ours, so decisions are made on the same facts.",
        list: [
          "Live view of active threats and open incidents",
          "Coordinated escalation and decision-making during major events",
          "Executive briefings in business terms",
          "One point of coordination across your teams, vendors, and CybrHawk"
        ],
        // Three back panes, then the front pane they converge on.
        visual: { panes: ["THREATS", "INCIDENTS", "EXPOSURE"], front: "ONE VIEW" },
        // TODO: link label and URL for the Command Center, if a page exists (empty hides it).
        link: { label: "", href: "" }
      }
    },

    respond: {
      eyebrow: "Respond · When It Matters",
      title: "When something gets through,\n[[call in the responders.]]",
      text: "Our incident responders contain the threat, uncover how it happened, and help you recover. Our forensic investigators preserve the evidence your legal, insurance, and regulatory teams will ask for.",
      // Two case files. tab: the folder-tab label (decoration; the h3 names it).
      files: [
        { tab: "IR", icon: "shield-refresh", title: "Incident Response",
          phases: [
            "Triage and scope the incident",
            "Contain and eradicate the threat",
            "Restore systems and operations",
            "Review lessons and harden defenses"
          ] },
        { tab: "DFIR", icon: "forensics", title: "Digital Forensics",
          phases: [
            "Collect and preserve evidence",
            "Reconstruct the attack timeline",
            "Identify root cause and impact",
            "Document findings for legal and insurance"
          ] }
      ]
    },

    prepare: {
      eyebrow: "Prepare · Before an Attack",
      title: "Know where you stand\n[[before an attacker does.]]",
      text: "Clear, prioritized findings - not a stack of reports. Each assessment ends with what to fix first and how.",
      labels: { lookAt: "What we look at", get: "What you get" },
      // id must match a board row: it gives the sheet its number and anchor.
      items: [
        { id: "risk", icon: "scale", title: "Risk Assessments",
          text: "We identify the risks that matter most to your business, weigh their likelihood and impact, and help you spend where it counts.",
          lookAt: ["Critical assets and business processes", "Threats relevant to your industry", "Existing controls and gaps"],
          get: ["A prioritized risk register", "A practical remediation roadmap", "An executive summary for leadership and the board"] },
        { id: "assess", icon: "radar", title: "Security Assessments",
          text: "An independent review of how your security is designed, configured, and run, measured against recognized frameworks.",
          lookAt: ["Architecture and network design", "Cloud and identity configuration", "Policies, processes, and security operations"],
          get: ["Findings ranked by severity", "Specific, actionable fixes", "A baseline to measure progress against"] },
        { id: "compliance", icon: "clipboard-check", title: "Compliance Readiness",
          text: "We map your controls to the frameworks you’re held to, close the gaps, and help you prepare evidence before the auditor arrives.",
          lookAt: ["Applicable frameworks and regulations", "Current controls and documentation", "Evidence and audit trails"],
          get: ["A gap analysis for each framework", "A remediation plan with clear owners", "Audit-ready documentation"],
          // TODO: confirm which frameworks CybrHawk supports before adding any
          // (candidates to ask about: NIST CSF, ISO 27001, SOC 2, HIPAA, PCI DSS, CMMC).
          // An empty list renders nothing.
          frameworks: [] }
      ]
    },

    pentest: {
      mode: "prepare",
      title: "Penetration Testing",
      text: "HawkStrike combines autonomous testing with expert-led engagements to find the paths an attacker would take - and shows you how to close them.",
      // TODO: HawkStrike page URL (empty hides the button).
      button: { label: "Explore HawkStrike", href: "" }
    },

    // Verbatim from the approved PDF. Do not reword, re-punctuate or shorten.
    // These strings are an exception to the page's house style: no Oxford
    // comma, "does not", title-case headings, and CSS never re-cases them.
    // Its mode, number and chip come from its board row (see the TODO there).
    access: {
      eyebrow: "Website Accessibility Assessment",
      title: "Make your website usable for everyone\n[[and reduce your compliance risk.]]",
      // The PDF's first sentence, split across three elements of one <p>
      // with a space between each, so it still reads as that sentence.
      stat: {
        lead: "About",
        value: "1 in 6",
        label: "people worldwide live with a disability."
      },
      text: "When your website does not work for them, you lose customers, damage trust and increase your legal exposure. CybrHawk’s Website Accessibility Assessment finds the barriers that stop people from using your site and gives you a clear, prioritized plan to fix them.",
      // lead: the bold run, colon kept; icon: an ICONS key (decoration only).
      assess: {
        title: "What We Assess",
        items: [
          { icon: "clipboard-check", lead: "Standards compliance:",
            text: "We review your website against WCAG 2.1 and 2.2 (Levels A and AA), ADA, Section 508, EN 301 549 and the European Accessibility Act." },
          { icon: "radar", lead: "Automated and manual testing:",
            text: "Scanning tools catch common issues quickly. Our specialists then manually review your site to find the problems tools miss." },
          { icon: "keyboard", lead: "Assistive technology testing:",
            text: "We test key user journeys with screen readers such as NVDA, JAWS and VoiceOver, along with keyboard-only navigation and screen magnification." },
          { icon: "contrast", lead: "Design and content:",
            text: "We check color contrast, image alt text, heading structure, link text, form labels, error messages, captions and readability." },
          { icon: "pointer", lead: "Interactive elements:",
            text: "We test menus, pop-ups, sliders, forms, login pages, checkout flows and third-party widgets." }
        ]
      },
      process: {
        title: "Our Process",
        steps: [
          { lead: "Scope:",  text: "We agree on the pages, user journeys and standards that matter most to your business." },
          { lead: "Test:",   text: "We combine automated scans, expert manual review and assistive technology testing." },
          { lead: "Report:", text: "You receive clear findings, ranked by severity, with practical steps to fix each one." },
          { lead: "Verify:", text: "After your team makes fixes, we can re-test to confirm each issue is resolved." }
        ]
      },
      deliverables: {
        title: "What You Get",
        items: [
          { lead: "Detailed findings report:", text: "Every issue is ranked by severity and mapped to the WCAG success criterion it fails." },
          { lead: "Developer-ready guidance:", text: "Screenshots, affected code locations and clear steps to fix each issue." },
          { lead: "Executive summary:",        text: "A plain-language overview of your risk and priorities for leadership and compliance teams." },
          { lead: "Re-testing (optional):",    text: "Confirmation that fixes work as intended before you sign off." }
        ]
      },
      why: {
        title: "Why CybrHawk",
        text: "Accessibility and security have a lot in common. Both need careful testing, clear reporting and steady improvement. CybrHawk brings the same rigor we apply to protecting your systems to making your website accessible. The result is lower legal risk, a wider audience and a better experience for every visitor."
      },
      cta: {
        title: "Make Your Website Accessible to Everyone",
        text: "Talk to our team about your website and get a clear picture of where you stand.",
        // TODO: the PDF gives no button label; "Talk to our team" is taken from its last sentence. Confirm with the business.
        button: { label: "Talk to our team", href: "https://cybrhawk.com/contact/" }
      }
    },

    pro: {
      eyebrow: "Support · Across Every Stage",
      title: "Specialists who work like\n[[part of your team.]]",
      text: "From first deployment to day-to-day operations, CybrHawk specialists fill the gaps your team doesn’t have the time or headcount to cover.",
      // TODO: confirm the list with the services team. Any item can be
      // removed: with exactly five the first two are large; otherwise the
      // cards share the row equally. href "" keeps a card static.
      items: [
        { icon: "plug",       title: "Deployment & Onboarding",  text: "Stand up the CybrHawk platform, connect your data sources, and tune it to your environment.", href: "" },
        { icon: "network",    title: "Security Architecture",    text: "Design or redesign networks, cloud, and identity with security built in from the start.",       href: "" },
        { icon: "decide",     title: "Program Advisory",         text: "Guidance on priorities, budgets, and roadmaps.",                                                href: "" },
        { icon: "link",       title: "Integration & Automation", text: "Connect your tools and automate repetitive work.",                                               href: "" },
        { icon: "graduation", title: "Training & Enablement",    text: "Prepare your team to use the platform with confidence.",                                         href: "" }
      ],
      button: { label: "Talk to Our Services Team", href: "https://cybrhawk.com/contact/" }
    },

    engage: {
      eyebrow: "How We Work",
      title: "From first call to\n[[ongoing protection.]]",
      text: "",
      steps: [
        { title: "Scope",   text: "We learn your environment, priorities, and constraints, and agree on what success looks like." },
        { title: "Assess",  text: "We establish a baseline - where you’re exposed and what to fix first." },
        { title: "Operate", text: "We deliver the service with clear owners, regular reporting, and no surprises." },
        { title: "Improve", text: "We review results with you and adjust as your business and the threats change." }
      ],
      // The return loop runs from the last step back to the second.
      loop: "Continuous, not one-and-done."
    },

    trust: {
      eyebrow: "Why CybrHawk",
      title: "Services backed by\n[[our own platform.]]",
      text: "Our services run on the technology we build, so what our analysts see, test, and learn flows straight back into your defenses.",
      items: [
        { title: "One platform underneath",    text: "Our teams work from the same unified platform from day one, with full visibility across your environment." },
        { title: "One accountable team",       text: "One point of contact across every service you use, with no hand-offs between vendors." },
        { title: "Built around you",           text: "Start with one service and add more as you grow. Every engagement is scoped to your environment." },
        { title: "Reporting that makes sense", text: "Plain-language summaries for leadership, technical detail for your team." }
      ],
      poweredBy: "POWERED BY",
      // The homepage solution icons. key: the GTM placement (trust-<key>).
      // An empty href renders the chip as plain text.
      platforms: [
        // TODO: Unified Cyber Defense page URL.
        { key: "udc",        label: "Unified Cyber Defense", icon: "shield",    href: "" },
        { key: "hawkint",    label: "HawkINT",               icon: "globe",     href: "https://cybrhawk.com/ai-powered-threat-intelligence-platform/" },
        // TODO: HawkStrike page URL.
        { key: "hawkstrike", label: "HawkStrike",            icon: "crosshair", href: "" },
        { key: "hawkops",    label: "HawkOps",               icon: "dashboard", href: "https://cybrhawk.com/enterprise-operations-intelligence/" }
      ]
    }
  };

  // Scroll reveals, the hero's load sequence, the board flip and the loop
  // draws. Reduced motion shows everything at once either way.
  var ANIMATE = true;
  /* -------------------------------------------------------------------- */

  /* ---- Icons ------------------------------------------------------------
     24×24 strokes that follow currentColor. Glyphs shared with udc.js and
     incident-response.js are copied as-is so the same idea reads the same
     across the site; the rest are drawn to the same grid and weight.
     -------------------------------------------------------------------- */
  var ICONS = {
    // From udc.js (the homepage solution badges first)
    shield:
      '<path d="M12 3.2 4.8 6v5.4c0 4.4 3 7.9 7.2 9.4 4.2-1.5 7.2-5 7.2-9.4V6z"/>' +
      '<path d="m8.9 12 2.2 2.2 4-4.2"/>',
    globe:
      '<circle cx="12" cy="12" r="8.6"/>' +
      '<path d="M3.4 12h17.2"/>' +
      '<path d="M12 3.4c2.3 2.3 3.5 5.2 3.5 8.6s-1.2 6.3-3.5 8.6c-2.3-2.3-3.5-5.2-3.5-8.6s1.2-6.3 3.5-8.6z"/>',
    crosshair:
      '<circle cx="12" cy="12" r="7.4"/>' +
      '<circle cx="12" cy="12" r="2.4"/>' +
      '<path d="M12 2.6v4.2M12 17.2v4.2M2.6 12h4.2M17.2 12h4.2"/>',
    dashboard:
      '<rect x="3" y="4.2" width="18" height="12.4" rx="2.2"/>' +
      '<path d="M12 16.6v3.6M8.4 20.2h7.2"/>' +
      '<path d="m6.8 12.6 3.1-3.1 2.6 2.4 4.7-4.7"/>',
    headset:
      '<path d="M4.6 13.4V12a7.4 7.4 0 0 1 14.8 0v1.4"/>' +
      '<rect x="3.4" y="13.4" width="3.8" height="5.8" rx="1.6"/>' +
      '<rect x="16.8" y="13.4" width="3.8" height="5.8" rx="1.6"/>' +
      '<path d="M18.7 19.2v.2a2.4 2.4 0 0 1-2.4 2.4h-3.1"/>',
    network:
      '<rect x="8.8" y="3" width="6.4" height="5" rx="1.7"/>' +
      '<rect x="2.4" y="16" width="6.4" height="5" rx="1.7"/>' +
      '<rect x="15.2" y="16" width="6.4" height="5" rx="1.7"/>' +
      '<path d="M12 8v3.6"/>' +
      '<path d="M5.6 16v-2.6a1.8 1.8 0 0 1 1.8-1.8h9.2a1.8 1.8 0 0 1 1.8 1.8V16"/>',
    graduation:
      '<path d="M2.4 9.2 12 4.6l9.6 4.6-9.6 4.6z"/>' +
      '<path d="M6.4 11.2v4.4c0 1.4 2.5 2.8 5.6 2.8s5.6-1.4 5.6-2.8v-4.4"/>' +
      '<path d="M21.6 9.2v5"/>',
    "file-check":
      '<path d="M14 2.9H7.4a2 2 0 0 0-2 2v14.2a2 2 0 0 0 2 2h9.2a2 2 0 0 0 ' +
        '2-2V7.9z"/>' +
      '<polyline points="13.9 2.9 13.9 8 19 8"/>' +
      '<path d="m9.2 14.6 2 2 3.8-4"/>',
    plug:
      '<path d="M9 3.4v4.2M15 3.4v4.2"/>' +
      '<path d="M6.6 7.6h10.8v3.2a5.4 5.4 0 0 1-10.8 0z"/>' +
      '<path d="M12 16.2v4.4"/>',
    radar:
      '<circle cx="12" cy="12" r="8.6"/>' +
      '<circle cx="12" cy="12" r="4.4"/>' +
      '<path d="m12 12 6.1-6.1M16.2 14.6h.01"/>',
    link:
      '<path d="M10.2 13.8a3.8 3.8 0 0 0 5.4 0l3-3a3.8 3.8 0 0 0-5.4-5.4l-1.2 1.2"/>' +
      '<path d="M13.8 10.2a3.8 3.8 0 0 0-5.4 0l-3 3a3.8 3.8 0 0 0 5.4 5.4l1.2-1.2"/>',
    // A funnel: the noise is filtered out before anyone decides.
    decide:
      '<path d="M3.6 4.6h16.8l-6.4 7.6v6.4l-4 1.8v-8.2z"/>',
    "shield-refresh":
      '<path d="M12 3.2 4.8 6v5.4c0 4.4 3 7.9 7.2 9.4 4.2-1.5 7.2-5 7.2-9.4V6z"/>' +
      '<path d="M16.4 8.6V11H14"/>' +
      '<path d="M15.4 13a3.6 3.6 0 1 1-.85-3.74L16.4 11"/>',
    check:
      '<path d="m6.6 12.4 3.6 3.6 7.2-7.6"/>',

    // New for this page
    // A magnifier over a document: evidence, examined.
    forensics:
      '<path d="M13.2 20.6H6.4a1.8 1.8 0 0 1-1.8-1.8V5.2a1.8 1.8 0 0 1 1.8-1.8h7.4l4 4v3"/>' +
      '<path d="M8 8h3.4M8 11.4h2.4"/>' +
      '<circle cx="15.4" cy="15.4" r="3.2"/>' +
      '<path d="m17.7 17.7 2.7 2.7"/>',
    // A clipboard ticked off: controls checked against a framework.
    "clipboard-check":
      '<rect x="5.2" y="4.6" width="13.6" height="16.4" rx="2.2"/>' +
      '<rect x="8.8" y="2.8" width="6.4" height="3.6" rx="1.2"/>' +
      '<path d="m9 13.6 2.2 2.2 4-4.2"/>',
    // A balance: likelihood weighed against impact.
    scale:
      '<path d="M12 3.6v16.8M7.4 20.4h9.2"/>' +
      '<path d="M4.6 6.6h14.8"/>' +
      '<path d="M7 6.6 4.2 13a2.8 2.8 0 0 0 5.6 0z"/>' +
      '<path d="m17 6.6-2.8 6.4a2.8 2.8 0 0 0 5.6 0z"/>',
    toolbox:
      '<rect x="3" y="8.4" width="18" height="11.6" rx="2"/>' +
      '<path d="M8.6 8.4V6a1.6 1.6 0 0 1 1.6-1.6h3.6A1.6 1.6 0 0 1 15.4 6v2.4"/>' +
      '<path d="M3 13.2h18"/>' +
      '<path d="M9.8 11.8v2.8M14.2 11.8v2.8"/>',
    // Three stacked panes under one focus ring: many feeds, one picture.
    command:
      '<rect x="7.4" y="3" width="13.6" height="9.4" rx="1.6"/>' +
      '<path d="M5.2 5.4v8.6a1.6 1.6 0 0 0 1.6 1.6h11.4"/>' +
      '<path d="M3 7.8v9.4a1.6 1.6 0 0 0 1.6 1.6h9"/>' +
      '<circle cx="18.6" cy="18.6" r="2.6"/>',
    // A loop that comes back round: the engagement keeps going.
    route:
      '<path d="M4.4 12a7.6 7.6 0 0 1 13-5.4"/>' +
      '<path d="M17.8 3.4v3.6h-3.6"/>' +
      '<path d="M19.6 12a7.6 7.6 0 0 1-13 5.4"/>' +
      '<path d="M6.2 20.6V17h3.6"/>',
    // The universal-access figure in a ring: arms out, open to everyone.
    access:
      '<circle cx="12" cy="12" r="9.2"/>' +
      '<circle cx="12" cy="7.2" r="1.3"/>' +
      '<path d="M7.4 9.8 12 10.6l4.6-.8"/>' +
      '<path d="M12 10.6v3.2l-2.6 4M12 13.8l2.6 4"/>',
    // A keyboard: navigation without a mouse.
    keyboard:
      '<rect x="2.6" y="6" width="18.8" height="12" rx="2"/>' +
      '<path d="M6.6 9.8h.01M10.2 9.8h.01M13.8 9.8h.01M17.4 9.8h.01"/>' +
      '<path d="M6.6 14.2h.01M9.6 14.2h4.8M17.4 14.2h.01"/>',
    // A half-filled circle: colour contrast.
    contrast:
      '<circle cx="12" cy="12" r="8.6"/>' +
      '<path d="M12 3.4a8.6 8.6 0 0 1 0 17.2z" fill="currentColor"/>',
    // One person: six of these, one lit, draw the stat's "1 in 6".
    person:
      '<circle cx="12" cy="6.4" r="2.8"/>' +
      '<path d="M6.4 21v-5a5.6 5.6 0 0 1 11.2 0v5z"/>',
    // A cursor on a control: menus, forms and widgets in use.
    pointer:
      '<path d="M9 15H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/>' +
      '<path d="m11 10 9 3.6-4.6 1.8-1.8 4.6z"/>'
  };

  function icon(name) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true" focusable="false">' +
        (ICONS[name] || ICONS.shield) +
      "</svg>"
    );
  }

  // Heavier stroke, as on the site's other buttons.
  var ARROW =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true" focusable="false">' +
      '<path d="M4.5 12h14M13 6.5 18.5 12 13 17.5"/>' +
    "</svg>";

  var MODES = { prepare: true, defend: true, respond: true, support: true };

  function mode(m) {
    return MODES[m] ? m : "support";
  }

  /* ---- Helpers --------------------------------------------------------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }

  // The space before each break is collapsed on screen but kept in the
  // heading's text, so "everyone\nand" reads and copies as two words.
  function nl2br(s) {
    return esc(s).replace(/\n/g, " <br>");
  }

  // Escape first, then promote [[…]] to an accent span.
  function markup(s) {
    return nl2br(s).replace(/\[\[(.+?)\]\]/g, function (_, run) {
      return '<span class="cs-accent">' + run + "</span>";
    });
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function round(n) {
    return Math.round(n * 100) / 100;
  }

  // Inline index the reveal staggers on.
  function at(i) {
    return ' style="--i:' + i + '"';
  }

  // Inline delay for the hero's load sequence.
  function after(ms) {
    return ' style="--d:' + ms + 'ms"';
  }

  // Read by screen readers, never shown: the commas that make a board
  // row's accessible name read as a list rather than one run-on phrase.
  function sr(s) {
    return '<span class="cs-sr">' + esc(s) + "</span>";
  }

  var SEP = sr(", ");

  // cs-root carries the shared reset; cls is the section's own block.
  function rootClass(cls) {
    return "cs-root " + cls + (ANIMATE ? " is-animated" : "");
  }

  function reducedMotion() {
    return !!(window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  // The viewer's local time, read once. The hero console and the shift strip
  // never tick: they show "now" as of page load, not a live clock.
  function now() {
    try {
      var d = new Date();
      var h = d.getHours();
      var m = d.getMinutes();
      if (isNaN(h) || isNaN(m)) throw new Error("no time");
      return { h: h, m: m };
    } catch (err) {
      return { h: 0, m: 0 };
    }
  }

  // A board row by id, with its 1-based number from the board's order.
  function service(id) {
    var rows = (CONTENT.board && CONTENT.board.rows) || [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].id === id) {
        return { no: i + 1, mode: mode(rows[i].mode), status: rows[i].status || "" };
      }
    }
    return null;
  }

  // "cs-risk" from "#cs-risk", for a GTM placement name.
  function slug(href) {
    return String(href || "").replace(/^#?(cs-)?/, "").replace(/[^a-z0-9-]/gi, "");
  }

  /* The mode chip: spaced capitals, bordered, in its mode's ink. The label is the
     mode's name, so the mode never rests on colour alone. */
  function chip(m) {
    var key = mode(m);
    var label = (CONTENT.modes || {})[key];
    if (!label) return "";
    return '<span class="cs-chip cs-mode--' + key + '">' + esc(label) + "</span>";
  }

  // The "24/7" tag with its mode light. Static: only the hero's light
  // pulses.
  function status(s) {
    if (!s) return "";
    var prefix = (CONTENT.board || {}).statusPrefix;
    return (
      '<span class="cs-status">' +
        '<span class="cs-live" aria-hidden="true"></span>' +
        (prefix ? sr(prefix + " ") : "") +
        esc(s) +
      "</span>"
    );
  }

  /* A service's tag line: its board number, mode chip and any status,
     with an optional icon pushed to the far end. The number is a cross-
     reference to the board, so it is shown but not read. */
  function serviceTag(id, iconName) {
    var s = service(id);
    if (!s) return "";
    return (
      '<div class="cs-tag cs-mode--' + s.mode + '">' +
        '<span class="cs-tag__num" aria-hidden="true">' + pad(s.no) + "</span>" +
        chip(s.mode) +
        status(s.status) +
        (iconName ? '<span class="cs-tag__icon">' + icon(iconName) + "</span>" : "") +
      "</div>"
    );
  }

  /* Optional tag, eyebrow (spaced capitals, with the section's tone light), H2, sub.
     An empty eyebrow or sub is dropped rather than left as an empty
     paragraph. A <div>, not a <header>: outside an <article> or <section>
     a <header> is announced as a banner landmark, and ten of those would
     bury the site's real one. */
  function head(o) {
    return (
      '<div class="cs-head' + (o.align === "start" ? " cs-head--start" : "") +
        ' cs-reveal">' +
        (o.tag || "") +
        (o.eyebrow ? '<p class="cs-eyebrow">' + esc(o.eyebrow) + "</p>" : "") +
        '<h2 class="cs-head__title" id="' + o.id + '">' + markup(o.title || "") + "</h2>" +
        (o.sub ? '<p class="cs-head__sub">' + esc(o.sub) + "</p>" : "") +
      "</div>"
    );
  }

  /* kind: "primary" (solid blue) or "ghost-dark" (white outline, dark
     grounds); both end on the arrow. No href, no button: an empty or "#"
     link would only reload the page. */
  function button(b, kind, placement) {
    if (!b || !b.label || !b.href || b.href === "#") return "";
    return (
      '<a class="cs-btn cs-btn--' + kind + '" href="' + esc(b.href) + '" ' +
        'data-cs-cta="' + esc(placement) + '">' +
        '<span class="cs-btn__label">' + esc(b.label) + "</span>" + ARROW +
      "</a>"
    );
  }

  // A quiet text link with the sliding arrow.
  function textLink(l, placement) {
    if (!l || !l.label || !l.href || l.href === "#") return "";
    return (
      '<a class="cs-link" href="' + esc(l.href) + '" data-cs-cta="' + esc(placement) + '">' +
        esc(l.label) + ARROW +
      "</a>"
    );
  }

  function mount(host, html, cls) {
    host.insertAdjacentHTML("beforeend", html);
    var root = host.querySelector("." + cls);
    if (ANIMATE && root.classList.contains("is-animated")) reveal(root);
    bindAnchors(root);
    return root;
  }

  /* Runs cb(true) while el is on screen and the tab is in front, and
     cb(false) otherwise: an IntersectionObserver plus visibilitychange,
     so an animation nobody can see costs no frames. Used by the hero's
     "on watch" light. */
  function whileVisible(el, cb) {
    var onScreen = true;

    function sync() {
      cb(onScreen && !document.hidden);
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[entries.length - 1].isIntersecting;
        sync();
      }).observe(el);
    }

    document.addEventListener("visibilitychange", sync);
    sync();
  }

  /* Adds `cls` to el once, the first time a share of it is on screen:
     the board's flip and the two loop arrows. Straight away when motion
     is reduced or there is no observer, so nothing waits to appear. */
  function onEnter(el, cls, share) {
    if (!el) return;
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      el.classList.add(cls);
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          el.classList.add(cls);
          io.disconnect();
        });
      },
      { threshold: share || 0.2 }
    );
    io.observe(el);
  }

  /* In-page links (#cs-soc) glide unless the reader prefers reduced
     motion, in which case the browser's own jump runs untouched. Either
     way the target's scroll-margin keeps its heading clear of a sticky
     header, and focus moves to it, so keyboard users continue from there.
     A link to a section that was never built finds no target and is left
     alone. Delegated from each section root. */
  function bindAnchors(root) {
    root.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || !root.contains(a)) return;

      var hash = a.getAttribute("href");
      var target = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!target) return;

      if (!reducedMotion() && "scrollBehavior" in document.documentElement.style) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.history && history.pushState) history.pushState(null, "", hash);
      }

      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      try {
        target.focus({ preventScroll: true });
      } catch (err) {
        target.focus();
      }
    });
  }

  /* ---- 01 · Hero ------------------------------------------------------------
     Copy on the left; on the right, the coverage console: a card with a
     live "on watch" light and the viewer's local time, then one row per
     mode with its services as chips. The service names come from the
     board (02), so the copy is written once. On load the copy rises in a
     stagger, the console's rows follow, the Defend row's 24 hours light
     in turn, and the light starts a slow pulse. It plays once.

     The console is aria-hidden: it previews the board that follows, which
     is where the services are read and followed.
     -------------------------------------------------------------------- */

  // Board rows grouped by mode, in board order.
  function servicesBy(m) {
    var rows = (CONTENT.board && CONTENT.board.rows) || [];
    return rows.filter(function (r) { return mode(r.mode) === m; });
  }

  function consoleRow(row, i, t) {
    var m = mode(row.mode);
    var label = (CONTENT.modes || {})[m];
    var services = servicesBy(m);
    if (!label || !services.length) return "";

    var chips = services.map(function (s) {
      return '<li class="cs-hr__chip">' + esc(s.name) + "</li>";
    }).join("");

    // Defend never stops: its row carries the day as 24 lit hours, with
    // a marker on the viewer's current one.
    var hours = "";
    if (row.hours) {
      for (var h = 0; h < 24; h++) {
        hours += '<i class="cs-hr__hour" style="--t:' + h + '"></i>';
      }
      hours =
        '<div class="cs-hr__hours">' + hours +
          '<span class="cs-hr__now" style="left:' + round(((t.h + t.m / 60) / 24) * 100) + '%"></span>' +
        "</div>";
    }

    return (
      '<li class="cs-hr__row cs-mode--' + m + ' cs-hr__in"' + after(420 + i * 90) + ">" +
        '<div class="cs-hr__row-head">' +
          '<span class="cs-hr__mode">' + esc(label) + "</span>" +
          (row.when ? '<span class="cs-hr__when">' + esc(row.when) + "</span>" : "") +
          (row.status ? '<span class="cs-hr__status">' + esc(row.status) + "</span>" : "") +
        "</div>" +
        hours +
        '<ul class="cs-hr__chips">' + chips + "</ul>" +
      "</li>"
    );
  }

  function coverage(v, t) {
    var rows = (v.rows || []).map(function (r, i) {
      return consoleRow(r, i, t);
    }).join("");
    if (!rows) return "";

    return (
      '<div class="cs-hr__console cs-hr__in" aria-hidden="true"' + after(340) + ">" +
        '<div class="cs-hr__bar">' +
          '<span class="cs-hr__watch">' +
            '<span class="cs-hr__light"><i class="cs-hr__pulse"></i></span>' +
            esc(v.label || "") +
          "</span>" +
          '<span class="cs-hr__clock">' +
            '<span class="cs-hr__time">' + pad(t.h) + ":" + pad(t.m) + "</span>" +
            (v.local ? '<span class="cs-hr__local">' + esc(v.local) + "</span>" : "") +
          "</span>" +
        "</div>" +
        '<ol class="cs-hr__rows">' + rows + "</ol>" +
      "</div>"
    );
  }

  function buildHero(host, c) {
    if (!host) return false;                         // container not ready
    if (host.querySelector(".cs-hr")) return true;   // already built

    // The lines are separate spans for the stagger, with a real space
    // between them so a screen reader reads one sentence.
    var lines = String(c.title || "").split("\n").map(function (line, i) {
      return (
        '<span class="cs-hr__line cs-hr__in"' + after(80 + i * 100) + ">" +
          markup(line) +
        "</span>"
      );
    }).join(" ");

    var tagline = (c.tagline || []).map(function (w, i) {
      return '<li class="cs-hr__word cs-hr__in"' + after(340 + i * 60) + ">" + esc(w) + "</li>";
    }).join("");

    var actions = button(c.primary, "primary", "hero-primary") +
                  button(c.secondary, "ghost-dark", "hero-secondary");

    var root = mount(
      host,
      '<div class="' + rootClass("cs-hr") + ' cs-mode--defend">' +
        '<div class="cs-shell cs-hr__inner">' +
          '<div class="cs-hr__copy">' +
            (c.eyebrow
              ? '<p class="cs-eyebrow cs-hr__in"' + after(0) + ">" + esc(c.eyebrow) + "</p>"
              : "") +
            '<h1 class="cs-hr__title">' + lines + "</h1>" +
            (c.text ? '<p class="cs-hr__text cs-hr__in"' + after(280) + ">" + esc(c.text) + "</p>" : "") +
            (tagline ? '<ul class="cs-hr__tagline">' + tagline + "</ul>" : "") +
            (actions
              ? '<div class="cs-hr__actions cs-hr__in"' + after(460) + ">" + actions + "</div>"
              : "") +
          "</div>" +
          '<div class="cs-hr__visual">' + coverage(c.console || {}, now()) + "</div>" +
        "</div>" +
      "</div>",
      "cs-hr"
    );

    // The pulse is the only loop on the page; it rests while the console
    // is off screen or the tab is hidden.
    var panel = root.querySelector(".cs-hr__console");
    if (panel) {
      whileVisible(panel, function (on) {
        root.classList.toggle("is-paused", !on);
      });
    }

    return true;
  }

  /* ---- 02 · Service board -----------------------------------------------
     The page's table of contents, set as a watch-floor duty board: one
     ruled row per service, each row a single link to its detail block.
     The only place all nine appear as equals. Each row's accessible
     name is built from its visible text, with read-only commas between
     the cells. The rows flip in once, like a split-flap board.
     -------------------------------------------------------------------- */
  function buildBoard(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-bd")) return true;

    var header = (c.header || []).map(function (h) {
      return "<span>" + esc(h) + "</span>";
    }).join("");

    var rows = (c.rows || []).map(function (r, i) {
      var m = mode(r.mode);
      var cells =
        '<span class="cs-bd__num">' + pad(i + 1) + "</span>" + SEP +
        '<span class="cs-bd__title">' +
          '<span class="cs-bd__name">' + esc(r.name) + "</span>" +
          (r.status ? SEP + status(r.status) : "") +
        "</span>" +
        (r.summary ? SEP + '<span class="cs-bd__sum">' + esc(r.summary) + "</span>" : "") +
        SEP + '<span class="cs-bd__mode">' + chip(m) + "</span>" +
        '<span class="cs-bd__arrow">' + ARROW + "</span>";

      // A row with no target still lists the service; it just isn't a link.
      var row = r.href && r.href !== "#"
        ? '<a class="cs-bd__row" href="' + esc(r.href) + '" data-cs-cta="board-' + esc(r.id || i + 1) + '">' +
            cells + "</a>"
        : '<div class="cs-bd__row cs-bd__row--static">' + cells + "</div>";

      return '<li class="cs-bd__item cs-mode--' + m + '" style="--i:' + i + '">' + row + "</li>";
    }).join("");

    var root = mount(
      host,
      '<div class="' + rootClass("cs-bd") + '" id="cs-board">' +
        '<div class="cs-shell">' +
          head({ id: "cs-board-title", eyebrow: c.eyebrow, title: c.title, sub: c.text, align: "start" }) +
          '<div class="cs-bd__board">' +
            (header ? '<div class="cs-bd__header" aria-hidden="true">' + header + "</div>" : "") +
            '<ol class="cs-bd__list" aria-labelledby="cs-board-title">' + rows + "</ol>" +
          "</div>" +
        "</div>" +
      "</div>",
      "cs-bd"
    );

    if (ANIMATE) onEnter(root.querySelector(".cs-bd__list"), "is-flipped", 0.15);
    else root.querySelector(".cs-bd__list").classList.add("is-flipped");
    return true;
  }

  /* ---- 03 · Lifecycle -------------------------------------------------------
     Before, always, when: three columns whose widths follow how many
     services each mode holds, a Support band under all three (it cuts
     across every stage), and a loop arrow from Respond back over the top
     to Prepare. The arrow is drawn in a stretched viewBox with a
     non-scaling stroke, so its ends stay over the column centres at any
     width; its head is a separate glyph so it never distorts.
     -------------------------------------------------------------------- */
  function buildLifecycle(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-lc")) return true;

    var cols = (c.columns || []).map(function (col, i) {
      var m = mode(col.mode);
      var links = (col.links || []).map(function (l) {
        if (!l.label || !l.href) return "";
        return (
          "<li>" +
            '<a class="cs-lc__link" href="' + esc(l.href) + '" data-cs-cta="lifecycle-' + esc(slug(l.href)) + '">' +
              "<span>" + esc(l.label) + "</span>" + ARROW +
            "</a>" +
          "</li>"
        );
      }).join("");

      return (
        '<li class="cs-lc__col cs-lc__col--' + m + " cs-mode--" + m + ' cs-reveal"' + at(i + 1) + ">" +
          (col.time ? '<p class="cs-lc__time">' + esc(col.time) + "</p>" : "") +
          '<h3 class="cs-lc__title">' + esc(col.title) + "</h3>" +
          (col.text ? '<p class="cs-lc__text">' + esc(col.text) + "</p>" : "") +
          (links ? '<ul class="cs-lc__links">' + links + "</ul>" : "") +
        "</li>"
      );
    }).join("");

    var s = c.support || {};
    var band = s.label || s.text
      ? '<div class="cs-lc__band cs-mode--support cs-reveal"' + at(5) + ">" +
          '<span class="cs-lc__band-icon">' + icon("toolbox") + "</span>" +
          '<div class="cs-lc__band-copy">' +
            (s.label ? '<p class="cs-lc__time">' + esc(s.label) + "</p>" : "") +
            (s.text ? '<p class="cs-lc__band-text">' + esc(s.text) + "</p>" : "") +
          "</div>" +
          textLink(s.link, "lifecycle-support") +
        "</div>"
      : "";

    var loop = c.loop
      ? '<div class="cs-lc__loop" aria-hidden="true">' +
          '<svg class="cs-lc__loop-svg" viewBox="0 0 1000 80" preserveAspectRatio="none" focusable="false">' +
            '<path pathLength="1" d="M873 80C873 6 203 6 203 74"/>' +
          "</svg>" +
          '<span class="cs-lc__loop-head">' +
            '<svg viewBox="0 0 12 10" focusable="false"><path d="M1 1.5 6 8.5l5-7"/></svg>' +
          "</span>" +
          '<span class="cs-lc__loop-cap">' + icon("route") + esc(c.loop) + "</span>" +
        "</div>"
      : "";

    var root = mount(
      host,
      '<div class="' + rootClass("cs-lc") + '">' +
        '<div class="cs-shell">' +
          head({ id: "cs-lifecycle-title", eyebrow: c.eyebrow, title: c.title, sub: c.text }) +
          '<div class="cs-lc__map' + (loop ? " cs-lc__map--loop" : "") + '">' +
            loop +
            '<ol class="cs-lc__cols">' + cols + "</ol>" +
            band +
            (c.loop ? '<p class="cs-lc__caption">' + esc(c.loop) + "</p>" : "") +
          "</div>" +
        "</div>" +
      "</div>",
      "cs-lc"
    );

    if (ANIMATE) onEnter(root.querySelector(".cs-lc__loop"), "is-drawn", 0.5);
    return true;
  }

  /* ---- 04 · Defend ----------------------------------------------------------
     Two panels, 7/5: the SOC with its shift strip (24 lit hours, a caret
     on the viewer's current one) and the Command Center with its stacked
     panes converging on one view. Both visuals are aria-hidden, except
     the strip's caption, which is real text between its end labels.
     -------------------------------------------------------------------- */
  function list(items, glyph) {
    var li = (items || []).map(function (t) {
      return (
        '<li class="cs-df__item">' +
          '<span class="cs-df__check">' + icon(glyph) + "</span>" +
          "<span>" + esc(t) + "</span>" +
        "</li>"
      );
    }).join("");
    return li ? '<ul class="cs-df__list">' + li + "</ul>" : "";
  }

  function shiftStrip(v, t) {
    var segs = "";
    for (var i = 0; i < 24; i++) segs += '<i class="cs-df__seg"></i>';
    var pos = round(((t.h + t.m / 60) / 24) * 100);
    // The segments and end labels are decoration; the caption between the
    // labels is real text.
    return (
      '<div class="cs-df__segs" aria-hidden="true">' + segs +
        '<span class="cs-df__now" style="left:' + pos + '%"></span>' +
      "</div>" +
      '<div class="cs-df__scale">' +
        '<span aria-hidden="true">' + esc(v.start || "") + "</span>" +
        (v.caption ? '<p class="cs-df__caption">' + esc(v.caption) + "</p>" : "<span></span>") +
        '<span aria-hidden="true">' + esc(v.end || "") + "</span>" +
      "</div>"
    );
  }

  function panes(v) {
    var back = (v.panes || []).map(function (p, i) {
      return '<span class="cs-df__pane" style="--k:' + i + '">' + esc(p) + "</span>";
    }).join("");
    var k = (v.panes || []).length;
    return (
      '<div class="cs-df__panes" aria-hidden="true" style="--n:' + k + '">' +
        back +
        (v.front
          ? '<span class="cs-df__pane cs-df__pane--front" style="--k:' + k + '">' +
              '<span class="cs-df__pane-label">' + esc(v.front) + "</span>" +
              '<span class="cs-df__bars"><i></i><i></i><i></i></span>' +
            "</span>"
          : "") +
      "</div>"
    );
  }

  function panel(id, p, visual, i) {
    if (!p || !p.title) return "";
    return (
      '<article class="cs-df__panel cs-df__panel--' + id + ' cs-reveal" id="cs-' + id + '" ' +
        'aria-labelledby="cs-' + id + '-title"' + at(i) + ">" +
        '<div class="cs-df__visual">' + visual + "</div>" +
        serviceTag(id, p.icon) +
        '<h3 class="cs-df__title" id="cs-' + id + '-title">' + esc(p.title) + "</h3>" +
        (p.text ? '<p class="cs-df__text">' + esc(p.text) + "</p>" : "") +
        list(p.list, "check") +
        textLink(p.link, "defend-" + id) +
      "</article>"
    );
  }

  function buildDefend(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-df")) return true;

    var t = now();
    var soc = c.soc || {};
    var ccc = c.ccc || {};

    mount(
      host,
      '<div class="' + rootClass("cs-df") + ' cs-mode--defend">' +
        '<span class="cs-df__decor" aria-hidden="true"></span>' +
        '<div class="cs-shell">' +
          head({ id: "cs-defend-title", eyebrow: c.eyebrow, title: c.title, sub: c.text, align: "start" }) +
          '<div class="cs-df__grid">' +
            panel("soc", soc, shiftStrip(soc.visual || {}, t), 1) +
            panel("ccc", ccc, panes(ccc.visual || {}), 2) +
          "</div>" +
        "</div>" +
      "</div>",
      "cs-df"
    );

    return true;
  }

  /* ---- 05 · Respond ---------------------------------------------------------
     Active-incident territory, so red appears, but only on the eyebrow
     light, the section's top rule and the mode chip. The copy column
     sticks on desktop beside two case files.
     Deliberately shorter than the IR page: it summarises and links out.
     -------------------------------------------------------------------- */
  function buildRespond(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-rs")) return true;

    var files = (c.files || []).map(function (f, i) {
      var phases = (f.phases || []).map(function (p, j) {
        return (
          '<li class="cs-rs__phase">' +
            '<span class="cs-rs__step" aria-hidden="true">' + pad(j + 1) + "</span>" +
            '<span class="cs-rs__phase-text">' + esc(p) + "</span>" +
          "</li>"
        );
      }).join("");

      return (
        '<article class="cs-rs__file cs-reveal"' + at(i + 2) + ">" +
          (f.tab ? '<span class="cs-rs__tab" aria-hidden="true">' + esc(f.tab) + "</span>" : "") +
          '<div class="cs-rs__file-head">' +
            '<h3 class="cs-rs__title">' + esc(f.title) + "</h3>" +
            (f.icon ? '<span class="cs-rs__icon">' + icon(f.icon) + "</span>" : "") +
          "</div>" +
          (phases ? '<ol class="cs-rs__phases">' + phases + "</ol>" : "") +
        "</article>"
      );
    }).join("");

    mount(
      host,
      '<div class="' + rootClass("cs-rs") + ' cs-mode--respond" id="cs-ir">' +
        '<div class="cs-shell cs-rs__inner">' +
          '<div class="cs-rs__lede">' +
            head({ id: "cs-respond-title", tag: serviceTag("ir"), eyebrow: c.eyebrow,
                   title: c.title, sub: c.text, align: "start" }) +
          "</div>" +
          (files ? '<div class="cs-rs__files">' + files + "</div>" : "") +
        "</div>" +
      "</div>",
      "cs-rs"
    );

    return true;
  }

  /* ---- 06 · Prepare -----------------------------------------------------------
     Three spec sheets, stacked like pages of an assessment report: the
     service, what we look at, what you get. Each sheet's number and
     anchor come from its board row.
     -------------------------------------------------------------------- */
  function buildPrepare(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-pp")) return true;

    var labels = c.labels || {};

    var sheets = (c.items || []).map(function (s, i) {
      var id = esc(s.id || "prepare-" + (i + 1));

      var look = (s.lookAt || []).map(function (t) {
        return '<li class="cs-pp__item">' + esc(t) + "</li>";
      }).join("");

      var get = (s.get || []).map(function (t) {
        return (
          '<li class="cs-pp__item cs-pp__item--get">' +
            '<span class="cs-pp__glyph">' + icon("file-check") + "</span>" +
            "<span>" + esc(t) + "</span>" +
          "</li>"
        );
      }).join("");

      var frameworks = (s.frameworks || []).map(function (f) {
        return '<li class="cs-pp__fw">' + esc(f) + "</li>";
      }).join("");

      return (
        '<article class="cs-pp__sheet cs-reveal" id="cs-' + id + '" aria-labelledby="cs-' + id + '-title"' + at(i + 1) + ">" +
          '<div class="cs-pp__intro">' +
            serviceTag(s.id, s.icon) +
            '<h3 class="cs-pp__title" id="cs-' + id + '-title">' + esc(s.title) + "</h3>" +
            (s.text ? '<p class="cs-pp__text">' + esc(s.text) + "</p>" : "") +
            (frameworks ? '<ul class="cs-pp__frameworks">' + frameworks + "</ul>" : "") +
          "</div>" +
          '<div class="cs-pp__lists">' +
            (look
              ? '<div class="cs-pp__col">' +
                  (labels.lookAt ? '<h4 class="cs-pp__label">' + esc(labels.lookAt) + "</h4>" : "") +
                  '<ul class="cs-pp__list">' + look + "</ul>" +
                "</div>"
              : "") +
            (get
              ? '<div class="cs-pp__col">' +
                  (labels.get ? '<h4 class="cs-pp__label">' + esc(labels.get) + "</h4>" : "") +
                  '<ul class="cs-pp__list">' + get + "</ul>" +
                "</div>"
              : "") +
          "</div>" +
        "</article>"
      );
    }).join("");

    mount(
      host,
      '<div class="' + rootClass("cs-pp") + ' cs-mode--prepare">' +
        '<div class="cs-shell">' +
          head({ id: "cs-prepare-title", eyebrow: c.eyebrow, title: c.title, sub: c.text, align: "start" }) +
          '<div class="cs-pp__sheets">' + sheets + "</div>" +
        "</div>" +
      "</div>",
      "cs-pp"
    );

    return true;
  }

  /* ---- 07 · Penetration Testing strip ----------------------------------------
     A hand-off, not a feature: HawkStrike has the full story. One slim
     row; the h2 keeps the outline whole but is set at card-title size.
     -------------------------------------------------------------------- */
  function buildPentest(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-pt")) return true;

    mount(
      host,
      '<div class="' + rootClass("cs-pt") + " cs-mode--" + mode(c.mode) + '" id="cs-pentest">' +
        '<span class="cs-pt__decor" aria-hidden="true"></span>' +
        '<div class="cs-shell cs-pt__inner cs-reveal">' +
          '<span class="cs-pt__icon">' + icon("crosshair") + "</span>" +
          '<div class="cs-pt__head">' +
            serviceTag("pentest") +
            '<h2 class="cs-pt__title" id="cs-pentest-title">' + esc(c.title || "") + "</h2>" +
          "</div>" +
          (c.text ? '<p class="cs-pt__text">' + esc(c.text) + "</p>" : "") +
          button(c.button, "ghost-dark", "pentest") +
        "</div>" +
      "</div>",
      "cs-pt"
    );

    return true;
  }

  /* ---- 08 · Website Accessibility Assessment ----------------------------------
     Set like the opening pages of an accessibility audit report: the
     intro beside its one figure, a ruled ledger of what is assessed, the
     process beside a deliverables sheet, then a short closing band.

     The copy is the approved PDF, so the markup adds and changes no word:
     the stat is the PDF's first sentence in three spans of one <p>, and
     each lead-in keeps its colon in a <strong> before its text. The stat
     comes before the intro in the DOM at every width, because the intro's
     "them" refers back to it; on wide screens CSS moves it to the right.

     The section meets the standards it sells: one H2 and five H3s under
     it, real lists, a name on the region, and nothing said by colour
     alone. The dashed ring round the stat is decoration, not focus.
     -------------------------------------------------------------------- */

  // A PDF line: its bold lead-in, the space after the colon, then the text.
  function leadIn(lead, text) {
    return (
      (lead ? "<strong>" + esc(lead) + "</strong>" : "") +
      (lead && text ? " " : "") +
      (text ? esc(text) : "")
    );
  }

  function h3(title) {
    return title ? '<h3 class="cs-ac__h3">' + esc(title) + "</h3>" : "";
  }

  function buildAccess(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-ac")) return true;

    var s = service("access");
    var m = s ? s.mode : "prepare";

    // Joined by real spaces: hidden by the block layout, kept for screen
    // readers and copy-paste.
    var st = c.stat || {};
    var stat = [
      st.lead ? '<span class="cs-ac__stat-lead">' + esc(st.lead) + "</span>" : "",
      st.value ? '<span class="cs-ac__stat-value">' + esc(st.value) + "</span>" : "",
      st.label ? '<span class="cs-ac__stat-label">' + esc(st.label) + "</span>" : ""
    ].filter(Boolean).join(" ");

    // The figure drawn: six people, one lit. Decoration (the sentence
    // carries it), and lit by fill as well as colour.
    var figures = "";
    for (var k = 0; k < 6; k++) {
      figures += '<span class="cs-ac__person' + (k === 0 ? " is-on" : "") + '">' + icon("person") + "</span>";
    }
    figures = '<span class="cs-ac__figures" aria-hidden="true">' + figures + "</span>";

    var a = c.assess || {};
    var rows = (a.items || []).map(function (it) {
      var body = leadIn(it.lead, it.text);
      if (!body) return "";
      return (
        '<li class="cs-ac__row">' +
          (it.icon ? '<span class="cs-ac__icon">' + icon(it.icon) + "</span>" : "") +
          '<span class="cs-ac__row-text">' + body + "</span>" +
        "</li>"
      );
    }).join("");

    // Numbered from what renders, so an emptied step leaves no gap.
    var p = c.process || {};
    var n = 0;
    var steps = (p.steps || []).map(function (it) {
      var body = leadIn(it.lead, it.text);
      if (!body) return "";
      n += 1;
      return (
        '<li class="cs-ac__step">' +
          '<span class="cs-ac__num" aria-hidden="true">' + pad(n) + "</span>" +
          '<span class="cs-ac__step-text">' + body + "</span>" +
        "</li>"
      );
    }).join("");

    var d = c.deliverables || {};
    var gets = (d.items || []).map(function (it) {
      var body = leadIn(it.lead, it.text);
      if (!body) return "";
      return (
        '<li class="cs-ac__get">' +
          '<span class="cs-ac__glyph">' + icon("file-check") + "</span>" +
          '<span class="cs-ac__get-text">' + body + "</span>" +
        "</li>"
      );
    }).join("");

    var w = c.why || {};
    var cta = c.cta || {};
    var btn = button(cta.button, "primary", "access");

    var why = w.title || w.text
      ? '<div class="cs-ac__why">' +
          h3(w.title) +
          (w.text ? '<p class="cs-ac__para">' + esc(w.text) + "</p>" : "") +
        "</div>"
      : "";

    var ask = cta.title || cta.text || btn
      ? '<div class="cs-ac__ask">' +
          h3(cta.title) +
          (cta.text ? '<p class="cs-ac__para">' + esc(cta.text) + "</p>" : "") +
          (btn ? '<div class="cs-ac__action">' + btn + "</div>" : "") +
        "</div>"
      : "";

    mount(
      host,
      '<section class="' + rootClass("cs-ac") + " cs-mode--" + m + '" id="cs-access" ' +
        'aria-labelledby="cs-access-title">' +
        '<div class="cs-shell">' +
          '<div class="cs-ac__top">' +
            head({ id: "cs-access-title", tag: serviceTag("access"),
                   eyebrow: c.eyebrow, title: c.title, align: "start" }) +
            (stat
              ? '<div class="cs-ac__stat cs-reveal"' + at(1) + ">" +
                  '<p class="cs-ac__stat-text">' + stat + "</p>" +
                  figures +
                "</div>"
              : "") +
            (c.text ? '<p class="cs-head__sub cs-ac__text cs-reveal"' + at(2) + ">" + esc(c.text) + "</p>" : "") +
          "</div>" +
          (rows
            ? '<div class="cs-ac__assess cs-reveal"' + at(3) + ">" +
                h3(a.title) +
                '<ul class="cs-ac__ledger">' + rows + "</ul>" +
              "</div>"
            : "") +
          (steps || gets
            ? '<div class="cs-ac__pair">' +
                (steps
                  ? '<div class="cs-ac__process cs-reveal"' + at(4) + ">" +
                      h3(p.title) +
                      '<ol class="cs-ac__steps">' + steps + "</ol>" +
                    "</div>"
                  : "") +
                (gets
                  ? '<div class="cs-ac__sheet cs-reveal"' + at(5) + ">" +
                      h3(d.title) +
                      '<ul class="cs-ac__gets">' + gets + "</ul>" +
                    "</div>"
                  : "") +
              "</div>"
            : "") +
          (why || ask
            ? '<div class="cs-ac__band cs-reveal"' + at(6) + ">" + why + ask + "</div>"
            : "") +
        "</div>" +
      "</section>",
      "cs-ac"
    );

    return true;
  }

  /* ---- 09 · Professional Services ----------------------------------------------
     A bento on a six-column grid. With exactly five items the first two
     are large (three columns each) and the rest share the next row; with
     any other count the cards split the row equally, and a short last
     row stretches to fill, so removing an item never leaves a hole. The
     spans are worked out here and handed to the CSS as --span (desktop)
     and --span-md (two columns, ≤980px).
     -------------------------------------------------------------------- */
  function spans(n) {
    var out = [];
    var i;

    if (n === 5) {
      return [
        { lg: true, d: 3, md: 6 }, { lg: true, d: 3, md: 6 },
        { d: 2, md: 3 }, { d: 2, md: 3 }, { d: 2, md: 6 }
      ];
    }

    var cols = n === 1 ? 1 : (n % 3 === 0 || n > 4 ? 3 : 2);
    var rest = n % cols;
    for (i = 0; i < n; i++) {
      var tail = rest && i >= n - rest;
      out.push({
        d: 6 / (tail ? rest : cols),
        md: n % 2 && i === n - 1 ? 6 : 3
      });
    }
    return out;
  }

  function buildPro(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-ps")) return true;

    var items = c.items || [];
    var layout = spans(items.length);

    var cards = items.map(function (it, i) {
      var l = layout[i];
      var linked = it.href && it.href !== "#";
      var title = linked
        ? '<a class="cs-ps__link" href="' + esc(it.href) + '" data-cs-cta="pro-' + (i + 1) + '">' + esc(it.title) + "</a>"
        : esc(it.title);

      return (
        '<li class="cs-ps__item cs-reveal" style="--i:' + (i + 1) + ";--span:" + l.d + ";--span-md:" + l.md + '">' +
          '<div class="cs-ps__card' + (l.lg ? " cs-ps__card--lg" : "") + (linked ? " cs-ps__card--link" : "") + '">' +
            '<span class="cs-ps__icon">' + icon(it.icon) + "</span>" +
            '<h3 class="cs-ps__title">' + title + "</h3>" +
            (it.text ? '<p class="cs-ps__text">' + esc(it.text) + "</p>" : "") +
            (l.lg ? '<span class="cs-ps__numeral" aria-hidden="true">' + pad(i + 1) + "</span>" : "") +
          "</div>" +
        "</li>"
      );
    }).join("");

    var cta = button(c.button, "primary", "pro");

    mount(
      host,
      '<div class="' + rootClass("cs-ps") + ' cs-mode--support" id="cs-pro">' +
        '<div class="cs-shell">' +
          head({ id: "cs-pro-title", tag: serviceTag("pro"), eyebrow: c.eyebrow,
                 title: c.title, sub: c.text, align: "start" }) +
          (cards ? '<ul class="cs-ps__grid">' + cards + "</ul>" : "") +
          (cta ? '<div class="cs-ps__cta cs-reveal"' + at(items.length + 1) + ">" + cta + "</div>" : "") +
        "</div>" +
      "</div>",
      "cs-ps"
    );

    return true;
  }

  /* ---- 10 · How we work -------------------------------------------------------
     A four-step stepper. The steps sit edge to edge (padding, not grid
     gap, separates them), so each circle's centre is exactly (k − ½)/n of
     the row and the return loop under it can be drawn in percentages.
     -------------------------------------------------------------------- */
  function buildEngage(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-en")) return true;

    var steps = c.steps || [];
    var n = steps.length;

    var items = steps.map(function (s, i) {
      return (
        '<li class="cs-en__step cs-reveal"' + at(i + 1) + ">" +
          '<span class="cs-en__num" aria-hidden="true">' + pad(i + 1) + "</span>" +
          '<h3 class="cs-en__title">' + esc(s.title) + "</h3>" +
          (s.text ? '<p class="cs-en__text">' + esc(s.text) + "</p>" : "") +
        "</li>"
      );
    }).join("");

    // From the last step back to the second: there must be a gap to span.
    // The caption centres under the loop's lowest point (--mid).
    var loop = "";
    var mid = "";
    if (c.loop && n >= 3) {
      var x1 = round(((n - 0.5) / n) * 1000);
      var x2 = round((1.5 / n) * 1000);
      mid = ' style="--i:' + (n + 1) + ";--mid:" + round((x1 + x2) / 20) + '%"';
      loop =
        '<div class="cs-en__loop" aria-hidden="true">' +
          '<svg class="cs-en__loop-svg" viewBox="0 0 1000 64" preserveAspectRatio="none" focusable="false">' +
            '<path d="M' + x1 + " 2C" + x1 + " 60 " + x2 + " 60 " + x2 + ' 8"/>' +
          "</svg>" +
          '<span class="cs-en__loop-head" style="left:' + round(x2 / 10) + '%">' +
            '<svg viewBox="0 0 12 10" focusable="false"><path d="M1 8.5 6 1.5l5 7"/></svg>' +
          "</span>" +
        "</div>";
    }

    mount(
      host,
      '<div class="' + rootClass("cs-en") + '">' +
        '<div class="cs-shell">' +
          head({ id: "cs-engage-title", eyebrow: c.eyebrow, title: c.title, sub: c.text }) +
          '<ol class="cs-en__steps" style="--n:' + Math.max(n, 1) + '">' + items + "</ol>" +
          loop +
          (c.loop
            ? '<p class="cs-en__caption' + (loop ? " cs-en__caption--loop" : "") + ' cs-reveal"' +
                (mid || at(n + 1)) + ">" + icon("route") + "<span>" + esc(c.loop) + "</span></p>"
            : "") +
        "</div>" +
      "</div>",
      "cs-en"
    );

    return true;
  }

  /* ---- 11 · Why CybrHawk ------------------------------------------------------
     Editorial columns: the argument on the left (sticky on desktop), four
     numbered commitments on the right, then the platforms the services
     run on. Ends on white with its normal padding, for the closing CTA.
     -------------------------------------------------------------------- */
  function buildTrust(host, c) {
    if (!host) return false;
    if (host.querySelector(".cs-tr")) return true;

    var items = (c.items || []).map(function (it, i) {
      return (
        '<li class="cs-tr__item cs-reveal"' + at(i + 1) + ">" +
          '<span class="cs-tr__num" aria-hidden="true">' + pad(i + 1) + "</span>" +
          '<div class="cs-tr__body">' +
            '<h3 class="cs-tr__title">' + esc(it.title) + "</h3>" +
            (it.text ? '<p class="cs-tr__text">' + esc(it.text) + "</p>" : "") +
          "</div>" +
        "</li>"
      );
    }).join("");

    var chips = (c.platforms || []).map(function (p) {
      if (!p.label) return "";
      var inner = '<span class="cs-tr__chip-icon">' + icon(p.icon) + "</span>" + esc(p.label);
      return (
        "<li>" +
          (p.href && p.href !== "#"
            ? '<a class="cs-tr__chip cs-tr__chip--link" href="' + esc(p.href) + '" ' +
                'data-cs-cta="trust-' + esc(p.key || slug(p.label)) + '">' + inner + "</a>"
            : '<span class="cs-tr__chip">' + inner + "</span>") +
        "</li>"
      );
    }).join("");

    mount(
      host,
      '<div class="' + rootClass("cs-tr") + '">' +
        '<div class="cs-shell cs-tr__inner">' +
          '<div class="cs-tr__lede">' +
            head({ id: "cs-trust-title", eyebrow: c.eyebrow, title: c.title, sub: c.text, align: "start" }) +
          "</div>" +
          '<div class="cs-tr__main">' +
            (items ? '<ol class="cs-tr__list">' + items + "</ol>" : "") +
            (chips
              ? '<div class="cs-tr__powered cs-reveal"' + at(6) + ">" +
                  (c.poweredBy ? '<p class="cs-tr__pb-label" id="cs-trust-powered">' + esc(c.poweredBy) + "</p>" : "") +
                  '<ul class="cs-tr__chips"' + (c.poweredBy ? ' aria-labelledby="cs-trust-powered"' : "") + ">" +
                    chips +
                  "</ul>" +
                "</div>"
              : "") +
          "</div>" +
        "</div>" +
      "</div>",
      "cs-tr"
    );

    return true;
  }

  /* ---- Build ------------------------------------------------------------ */
  var BUILDERS = [
    ["hero", buildHero],
    ["board", buildBoard],
    ["lifecycle", buildLifecycle],
    ["defend", buildDefend],
    ["respond", buildRespond],
    ["prepare", buildPrepare],
    ["pentest", buildPentest],
    ["access", buildAccess],
    ["pro", buildPro],
    ["engage", buildEngage],
    ["trust", buildTrust]
  ];

  var settled = {};

  // True once every section with a selector is built (or has failed).
  function buildAll() {
    var done = true;

    BUILDERS.forEach(function (b) {
      var key = b[0];
      if (!SECTIONS[key] || settled[key]) return;

      var container = document.querySelector(SECTIONS[key]);
      var host = container && (container.querySelector(".e-con-inner") || container);

      try {
        if (container) {
          container.classList.add("cs-section");
          if (DARK[key]) container.classList.add("cs-section--dark");
        }
        if (!b[1](host, CONTENT[key] || {})) {
          done = false;                              // container not ready
          return;
        }
      } catch (err) {
        // A builder that throws would throw again on every DOM change, so
        // it is logged once and not retried; the others carry on.
        if (window.console) {
          console.error("CS: the " + key + " section failed to build.", err);
        }
      }

      settled[key] = true;
    });

    return done;
  }

  function reveal(root) {
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      root.classList.add("is-visible");
      return;
    }

    // About a tenth of the section in view triggers it. A section taller
    // than ten screens could never show a tenth, so the share is capped at
    // what half a screen of it amounts to.
    var share = Math.min(
      0.1,
      (window.innerHeight * 0.5) / Math.max(root.offsetHeight, 1)
    );

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          root.classList.add("is-visible");
          io.disconnect();
        });
      },
      { threshold: share }
    );
    io.observe(root);
  }

  function init() {
    if (buildAll()) return;
    var obs = new MutationObserver(function () {
      if (buildAll()) obs.disconnect();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () {
      obs.disconnect();
    }, 10000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
