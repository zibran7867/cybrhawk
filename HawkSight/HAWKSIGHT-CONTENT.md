# HawkSight — page content, section by section

Source of every sentence below: `HawkSight_Datasheet.pdf` (2 pp.) and
`HawkSight_Technical_Whitepaper.pdf` (8 pp., December 2026). Nothing here is
invented. Where a heading or connective sentence had to be written for the web,
it is marked **DRAFT**. Where a claim in the PDFs is hedged, the hedge is kept —
see §0.3; that caution is the character of this product's copy, not a disclaimer
to be tidied away.

---

## 0. Page-level SEO

### 0.1 Metadata

| Field | Value |
|---|---|
| URL slug | `/hawksight-network-security-policy-exposure-management/` |
| Title tag (57 ch) | HawkSight &#124; Network Security Policy &amp; Exposure Management |
| Meta description (151 ch) | HawkSight turns fragmented firewall configurations into policy risk, vulnerability and control evidence for FortiGate and Palo Alto estates. |
| OG title | HawkSight — See beyond the firewall. |
| OG description | Network security policy and exposure management. Analyse firewall policy risk, correlate CVEs and collect mapped control evidence. |
| OG image | 1200×630, hero stage still — **asset does not exist yet, see §12.3** |
| Canonical | self |
| Robots | `index, follow` |

### 0.2 Keyword map — one intent per section, no cannibalisation

| Section | Primary term | Supporting terms |
|---|---|---|
| 01 Hero | network security policy management | firewall policy management, HawkSight |
| 02 Problem | firewall rule sprawl | policy risk, shadowed rules, firewall misconfiguration |
| 03 How it works | firewall configuration analysis | collect, analyse, prioritise, govern |
| 04 Policy intelligence | firewall rule analysis | overly permissive rules, any-any rule, policy shadowing, object hygiene |
| 05 Exposure | firewall vulnerability management | CVE, known exploited vulnerabilities, KEV, PAN-OS CVE |
| 06 Governance | firewall compliance evidence | PCI DSS firewall requirements, ISO 27001, SOC 2, DORA, NIS2 |
| 07 Who it's for | firewall policy review | CISO, network operations, GRC, MSP |
| 08 Sample assessment | firewall security assessment report | firewall audit findings |
| 09 Pilot | firewall assessment pilot | proof of concept |
| 10 FAQ | long-tail questions | see §10 |

Primary page term: **network security policy and exposure management**. It is a
category phrase CybrHawk is effectively defining, so it must appear in the title
tag, the H1 area, the first 100 words and at least one H2 — and it must not be
diluted by also chasing "firewall management", which means vendor device
administration and will not convert.

### 0.3 Rules this page's copy must obey

1. **Never claim compliance.** HawkSight maps *selected* checks and produces
   *control evidence*. It does not certify and does not issue an audit opinion.
   The word "compliant" must not appear on this page.
2. **Never present the sample as a benchmark.** The December 16, 2026 figures
   come from a two-firewall sample. If §08 ships, the disclaimer ships with it,
   in the DOM, visible — not in a tooltip.
3. **Never imply exploitation.** "Known exploited" raises urgency; it is not
   proof of compromise. "Policy permits" is potential access, not confirmed
   reachability.
4. **Never list an unverified integration as a feature.** HawkINT, HawkStrike
   and UCD are *proposed* direction. EPSS enrichment is a *potential extension*.
5. **Say what is supported.** FortiGate and Palo Alto PAN-OS / Panorama. Naming
   two platforms precisely is more credible than implying all of them.

---

## 01 — Hero

**Purpose:** name the category, say what the product does in one line, two CTAs.
**H-level:** `<h1>` if the page ships full-width; `<h2>` if it ships on the
breadcrumb template that already prints an `<h1>` — see §12.1.

- **Eyebrow:** NETWORK SECURITY POLICY &amp; EXPOSURE MANAGEMENT
- **Headline:** See beyond the firewall.
- **Sub-headline (DRAFT — web-only connective):**
  Turn fragmented firewall configurations into actionable security intelligence.
- **Body:** HawkSight helps security and network teams understand policy risk,
  prioritise remediation and establish defensible control evidence across
  heterogeneous firewall estates.
- **Primary CTA:** `Request a HawkSight Demo` → `https://cybrhawk.com/request-for-demo/`
- **Secondary CTA:** `See how it works` → in-page anchor `#hsg-s03`
- **Trust strip under the CTAs, one mono line:**
  Fortinet FortiGate · Palo Alto PAN-OS / Panorama · 10 mapped frameworks

**SEO note:** the first paragraph after the headline is what Google lifts. It
already carries "firewall configurations", "policy risk", "remediation" and
"control evidence" without stuffing. Leave it alone.

**Image alt:** `HawkSight dashboard showing firewall policy findings by severity`

---

## 02 — The problem

**Eyebrow:** THE POLICY LAYER · **H2:** The policy layer is a risk surface

**Lead:** A firewall can enforce its configuration correctly while the
configuration itself permits unnecessary access.

**Body:** Rules accumulate as applications change, exceptions persist and teams
inherit heterogeneous infrastructure. Manual review struggles to connect policy
intent, software exposure and audit evidence.

**Four supporting points** — headings DRAFT, bodies from the whitepaper:

| Point | Line |
|---|---|
| Rules outlive their reason | Rules accumulate as applications change and exceptions persist. |
| Estates are inherited, not designed | Teams inherit heterogeneous infrastructure across acquisitions, migrations and staff turnover. |
| Review does not scale by hand | Manual review struggles to connect policy intent, software exposure and audit evidence. |
| Evidence is assembled late | Audit evidence is reconstructed at audit time rather than collected continuously. |

> Row 4 is the only idea here not stated outright in the source — it is implied
> by "Audit preparation → collect mapped control evidence". Keep it marked DRAFT
> and get it approved or cut it.

---

## 03 — How it works

**Eyebrow:** ASSESSMENT PIPELINE · **H2:** From configuration evidence to decision

**Lead:** A conceptual assessment pipeline, independent of a specific deployment
topology.

| # | Step | Label | Body (web wording, expanded from the whitepaper) |
|---|---|---|---|
| 01 | Collect | Configuration | Configurations collected from FortiGate and Palo Alto are normalised into a common representation, enabling cross-device review of rules, actions, address and service objects, NAT, routes and interfaces. |
| 02 | Analyze | Policy &amp; CVEs | Policy checks produce findings with severity and affected entities. Software version intelligence adds vulnerability context. |
| 03 | Prioritize | Risk evidence | Findings, configuration comparisons and control evidence are organised for remediation decisions. |
| 04 | Govern | Review &amp; change | Selected controls consume assessment results and attestation evidence, supporting review and change decisions. |

**Closing line — verbatim, keep it:** Collection freshness and completeness must
accompany every conclusion.

**Deployment note — a quiet aside, not a feature:** Connector permissions,
credential storage, encryption, tenant boundaries, retention, high availability
and data residency are confirmed with the product team before production
deployment.

**Structured data:** this is the step-shaped content on the page. Use `ItemList`,
not `HowTo` — Google retired `HowTo` rich results.

---

## 04 — Policy intelligence

**Eyebrow:** POLICY INTELLIGENCE · **H2:** Make policy risk explainable

**Lead:** A rule-level finding should explain the condition, affected entity,
severity and recommended review.

| Check family | Assessment intent |
|---|---|
| Broad access | Detect unrestricted source, destination or service. |
| Risky services | Identify sensitive services permitted from untrusted zones. |
| Policy overlap | Review shadowing, redundancy and conflicts. |
| Object hygiene | Identify duplicate or unnecessary objects. |
| Logging | Identify rules lacking expected logging. |
| Usage | Classify rule activity only when historical evidence is sufficient. |

**Two caveats — on the page, not in a code comment:**

- **Risk interpretation.** Severity and numeric scores are separate signals.
  Critical findings remain visible even when a composite score is below a
  dashboard threshold. Rule removal requires business-owner validation and
  dependency review.
- **Evidence quality.** Unknown usage is not proof that a rule is unused.
  HawkSight tracks hit-count availability, observation windows and collection
  freshness.

**SEO note:** "policy shadowing", "redundant rules", "any-any rule", "overly
permissive rules" and "unused firewall rules" are the highest-intent long-tail
terms on this page. They belong here and nowhere else.

---

## 05 — Exposure intelligence

**Eyebrow:** EXPOSURE INTELLIGENCE · **H2:** Connect software risk and policy

**Lead:** Prioritise review using vulnerability intelligence and configuration
context, not CVE counts alone.

**Body:** HawkSight associates firewall software versions with known CVEs, known
exploited vulnerability entries and ransomware-related indicators. Affected
version ranges, enabled features and vendor advisories are validated before
remediation.

| Evidence | Interpretation |
|---|---|
| Software version | Potential applicability; confirm vendor conditions. |
| Known exploitation | Raises urgency, not proof of compromise. |
| Policy permission | Potential access, not confirmed reachability. |
| Topology and NAT | Required to establish actual network paths. |

**Prioritisation workflow, inline:** Confirm applicability → assess reachability
and asset importance → review compensating controls → assign patch or policy
remediation ownership.

**Footnote, visible:** EPSS enrichment and integrated exposure validation are
potential extensions, not verified features.

> The whitepaper says the sample associates **PAN-OS** software with CVEs;
> FortiGate correlation is not stated. The generalised wording above needs
> engineering confirmation or must be narrowed — §12.4.

---

## 06 — Governance and control evidence

**Eyebrow:** GOVERNANCE &amp; ASSURANCE · **H2:** Control evidence, not certification

**Lead:** HawkSight maps selected firewall-related checks to regulatory and
security requirements.

| Framework group | Selected coverage |
|---|---|
| PCI DSS / ISO 27001 / SOC 2 | Network access, logging and change evidence. |
| HIPAA / GDPR | Selected security and access safeguards. |
| DORA / NIS2 / NERC CIP | Selected operational and network security controls. |
| NIST SP 800-53 / SOX ITGC | Configuration, access and change controls. |

**Evidence states:** pass · fail · unknown · attestation due · approved exception.
Automated evidence is bounded by the data and checks available; manual
attestations require accountable owners.

**Audit interpretation — on the page, not hidden:** Mapped-control pass rates do
not represent organization-wide compliance. HawkSight does not issue
certifications or audit opinions.

**H3 — Change governance.** HawkSight reviews configuration snapshots, change
requests and approval evidence, and tracks differences across rules, NAT,
objects, routes and interfaces. Unauthorised change records are surfaced against
approved requests.
*Caveat:* Deployment, rollback and segregation-of-duties enforcement are tested
in a pilot.

**SEO note:** ten framework names in one table is a strong long-tail asset
("firewall evidence for DORA", "NIS2 firewall controls"). Render them as text in
a real `<table>`, never as a logo strip — a logo strip earns nothing and implies
an endorsement none of these bodies has given.

---

## 07 — Who it's for

**Eyebrow:** ENTERPRISE VALUE · **H2:** One view of network policy risk

**Lead:** Designed for security leaders, network operations, governance teams and
managed service providers.

| Stakeholder | Decision enabled |
|---|---|
| CISO | Which risks require intervention? |
| Network engineering | Which rules or objects need review? |
| GRC | Which selected controls lack evidence? |
| Operations | What changed, and was it approved? |

| Use case | Business value |
|---|---|
| Policy review | Focus engineering effort on excessive access and policy hygiene. |
| Vulnerability prioritisation | Identify software risk and known exploitation indicators. |
| Audit preparation | Collect mapped control evidence and identify missing attestations. |
| Change oversight | Review configuration differences and approval records. |

**Coverage line, verbatim:** Fortinet FortiGate and Palo Alto PAN-OS / Panorama
configuration analysis. Selected controls mapped to PCI DSS, ISO/IEC 27001,
SOC 2, HIPAA, GDPR, DORA, NIS2, NERC CIP, NIST SP 800-53 and SOX ITGC.

> Two tables back to back is a wall. Render stakeholders as four compact cards
> and use cases as the table — not both as tables.

---

## 08 — Sample assessment *(conditional — see §12.2)*

**Eyebrow:** SAMPLE ASSESSMENT · **H2:** A measurable starting point

**Lead:** Illustrative results from a supplied two-firewall sample assessment
dated December 16, 2026. This is not a production benchmark.

| Metric | Reported result |
|---|---|
| Devices / non-default rules | 2 / 45 |
| Open findings | 61 — 3 critical, 2 high, 6 medium, 12 low, 38 informational |
| Software CVEs / known exploited | 42 / 11 |
| Rule usage | 44 with insufficient history; 1 without hit data |
| Change activity | No change requests or pushes in the sample window |

**Interpretation:** The sample exposes a critical any-any rule and risky inbound
service permissions. Zero rules above the configured risk threshold must not be
interpreted as zero critical findings.

**Limitations — same type size as the table, directly beneath it:** The sample
does not demonstrate end-to-end reachability validation, completed
recertification, successful automated changes or enterprise-scale throughput.
CVE counts have not been independently verified.

---

## 09 — Pilot and adoption

**Eyebrow:** ENTERPRISE ADOPTION · **H2:** Validate before expanding

**Lead:** A structured pilot establishes technical confidence and measurable
operational value.

| Phase | Acceptance evidence |
|---|---|
| Discover | Inventory reconciled; collection freshness and scope recorded. |
| Assess | Representative rule findings manually validated; false positives tracked. |
| Govern | Approved change and snapshot comparison demonstrated. |
| Measure | Review time, evidence coverage and remediation closure tracked. |
| Scale | Target device counts, rule volumes, isolation and recovery tested. |

**Technical discovery:** Agree supported platforms, deployment and security
architecture, operational ownership, support requirements and success criteria
before rollout. Confirm supported versions, collection methods, deployment model,
historical data requirements and change workflow capabilities during discovery.

**Ecosystem — phrase exactly as proposed direction:** HawkINT threat
intelligence, HawkStrike exposure validation and Unified Cyber Defense monitoring
could enrich a shared remediation workflow. These integrations are proposed, not
established.
Internal links: [HawkINT](/hawkint/) ·
[HawkStrike](/hawkstrike-automated-pen-testing-security-validation/) ·
[UCD](/ucd/)

**Final CTA band:** H2 `See beyond the firewall.` → `Request a HawkSight
technical demonstration` → `https://cybrhawk.com/request-for-demo/`

---

## 10 — FAQ (SEO section, `FAQPage` schema)

Six questions, answers 40–55 words, each able to stand alone as a snippet.

1. **What is network security policy and exposure management?**
   It is the practice of analysing firewall configurations to identify policy
   risk, correlating software versions with vulnerability intelligence, and
   organising the results as control evidence for governance and audit.
   HawkSight performs this across heterogeneous firewall estates.
2. **Which firewalls does HawkSight support?**
   HawkSight demonstrates configuration analysis for Fortinet FortiGate and Palo
   Alto PAN-OS and Panorama. Supported versions and collection methods are
   confirmed during technical discovery.
3. **Does HawkSight make my organisation compliant?**
   No. HawkSight maps selected firewall-related checks to ten frameworks and
   produces control evidence. Mapped-control pass rates do not represent
   organization-wide compliance, and HawkSight does not issue certifications or
   audit opinions.
4. **How does HawkSight prioritise firewall vulnerabilities?**
   It associates firewall software versions with known CVEs, known exploited
   vulnerability entries and ransomware-related indicators, then supports a
   workflow of confirming applicability, assessing reachability and asset
   importance, reviewing compensating controls and assigning ownership.
5. **Can HawkSight tell me which firewall rules are unused?**
   It classifies rule activity only where historical evidence is sufficient.
   Unknown usage is not proof that a rule is unused, so hit-count availability,
   observation windows and collection freshness are tracked alongside every
   usage classification.
6. **Which frameworks does HawkSight map to?**
   PCI DSS, ISO/IEC 27001, SOC 2, HIPAA, GDPR, DORA, NIS2, NERC CIP, NIST SP
   800-53 and SOX ITGC — selected network access, logging, configuration and
   change controls in each.

---

## 11 — Structured data

One `@graph` in a single `application/ld+json` block:

- `SoftwareApplication` — `name: HawkSight`,
  `applicationCategory: SecurityApplication`, `publisher: CybrHawk`.
  **No `aggregateRating`, no `offers`** — there are no reviews and no public
  price; fabricating either is a manual-action risk.
- `FAQPage` — the six Q&amp;As in §10, matching the visible DOM text exactly.
- `BreadcrumbList` — Home → Products → HawkSight.
- `ItemList` — the four pipeline steps from §03.

---

## 12 — Open items (do not close these by guessing)

1. **Heading level.** The theme prints the page title as `<h1>` inside
   `.vl_default_breadcrumb`. Full-width landing page → hero is `<h1>`; breadcrumb
   template → hero is `<h2>`. This sets the level for all nine sections.
2. **Does §08 ship publicly?** The sample numbers are the most persuasive content
   here and the most exposed. Publishing "61 findings, 42 CVEs, 11 known
   exploited" from one two-firewall sample invites a prospect to read it as a
   benchmark, which the source explicitly forbids. Recommendation: keep §08 for
   the gated PDF and link to the whitepaper from the page. Client's call.
3. **No hero asset exists.** No screenshot, no product animation, no OG image.
   The page's brightest element is currently a placeholder.
4. **Is CVE correlation PAN-OS-only?** See §05. Needs engineering confirmation or
   the wording narrows to PAN-OS.
5. **Nav and mega menu.** HawkSight has no entry in `components/mega-menu/`.
   Out of scope for the page build; it is a launch dependency.
6. **Whitepaper gating.** Downloadable, gated behind a form, or not offered? It
   changes the secondary CTA throughout.
7. **"Ten frameworks."** The datasheet says ten and lists ten. Keep the count and
   the list in one array so they cannot drift apart.
