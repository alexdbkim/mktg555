# Score notes history (verbatim through V068)

**Purpose:** V069 cut each score note in the map down to claim, key evidence and score implication. The full dated notes that built up from Nov 4 to Nov 18 are kept here, word for word, so nothing is lost. **Future AI models:** read this when you need to know *why* a score is where it is, or *when* a piece of evidence arrived. Do not paste these long notes back into `strategy.js`; add new evidence to the condensed note (one sentence) and log the dated detail here under a new heading.

**How to read:** score is 1–5 (team judgment). Tag was "assumption" for every score through V068 (no customer evidence yet). Source IDs (R#) refer to the `sources` array in the version noted.

## Scores and notes as of V068 (2026-11-18)

### Institutional sequencing cores (`core`)

| Criterion | Score | Tag |
|---|---|---|
| Target customer | 4 | assumption |
| Compelling reason to buy | 3 | assumption |
| Whole product | 3 | assumption |
| Competition | 2 | assumption |
| Partners and allies | 3 | assumption |
| Distribution | 4 | assumption |
| Pricing | 3 | assumption |
| Next target customer | 5 | assumption |

**Target customer.** Core leadership may influence purchasing; the actual budget holder and approval chain need a recent purchasing episode. Nov 14, 2026 market scan: the FY27 budget request again proposes NIH cuts and a 15% indirect-cost cap; Congress and courts have resisted, but capital-approval uncertainty persists. Nov 15-17 scans: NIH is on a stopgap at FY26 levels through Dec 11, 2026, and analysts say forward funding cut new awards in 2026. Core capital decisions are likely slow this quarter. ONT's Nov 17 investor talk names research WGS with methylation as its research priority without naming cores, so the core is best framed as the place that priority gets delivered.

**Compelling reason to buy.** One published core service is a useful example; recurring demand and Sanger displacement across other cores are unverified. Nov 14, 2026 market scan: Sanger exits continue (NC State ended Sanger in Feb 2026, saying other providers are cheaper, and referred users to Sanger vendors Eton and GENEWIZ; a UC Davis facility closed in 2023). Neither pointed users to an in-house nanopore plasmid service. Sanger decline is not yet evidence of ONT adoption. Nov 15-18 scans: cores answer the Sanger decline three ways. Some host a mail-in drop box instead of sequencing (Warwick; Iowa, which also runs ONT in-house). Some run their own ONT plasmid service at mail-in speed (MGH, next business day, Sanger kept; Dartmouth, 1-2 days). Lower-volume cores batch weekly (ANU, AUD $30). Volume may be the condition that qualifies a core. OHSU's Vollum Sanger core also closed (June 2025, snippet). Fred Hutch (Seattle) runs a $15 in-house ONT plasmid service with a Eurofins drop box in the same building, so its users choose between the two daily.

**Whole product.** Instruments and workflows exist; LIMS and billing fit are uneven.

**Competition.** Incumbent workflows, PacBio and outsourced results are credible alternatives; compare equivalent research questions and workflow versions. Nov 14, 2026 market scan: several cores run PromethION next to PacBio Revio (NYU, Missouri). PacBio cut Vega's run price to $995 and says over 90% of Q3 2026 Vega shipments went to new customers, while its cash fell from $279.5M to $199.4M in nine months. Nov 16-18 scans: cores adding long reads in 2026 sometimes choose PacBio Vega, not ONT (Emory lists Vega only; Miami University uses it self-service). Counter-example: Dartmouth's core is ONT-only. Roche AXELIOS lists at $750k and targets about 100 research placements in year one, with first buyers being large genome centres. ONT's European injunction removes MGI's low-price nanopore rival in 8 territories for now. The note now argues for a lower score; the team decides.

**Partners and allies.** Automation and LIMS partners exist but need orchestrating. Example: Volta Labs automates PromethION library prep under ONT's Compatible Products Programme (May 2026), marketed to clinical labs, not cores. Nov 18 research: ONT's service-provider directory lists 44 providers, about half of them academic cores, so ONT already treats cores as providers. But only one US academic unit is listed, although US cores such as MGH, Dartmouth and Iowa run ONT services.

**Distribution.** Concentrated buyers reachable by direct sales and user groups.

**Pricing.** Compare equivalent usable outputs and total workflow cost. Current local costs and volumes are unknown. Nov 14, 2026 market scan: mail-in whole-plasmid lists at $15 with same-day results (Eurofins, vendor claim) vs. $19.50 academic and $25 commercial at Guelph's core. Nov 16-17 scans: ANU charges AUD $30 per plasmid, weekly. Novogene's ONT-powered UK mail-in service lists £12, one day. Sanger stays cheap per read ($5 at UTHSC). Cornell's PromethION recharges run $2,900 / $3,625 / $4,750 (internal / academic / industry) per sample. Nov 18 check: high-volume cores now price at or below mail-in. MGH charges $14.39 per sample to external academics and Fred Hutch $15 internal ($26.35 external). Price parity is achievable at volume, so the price gap mainly hurts low-volume cores (ANU AUD $30, Guelph $19.50).

**Next target customer.** Each core exposes many labs; a working core playbook transfers to other cores.

### Research-stage biopharma teams (`biopharma`)

| Criterion | Score | Tag |
|---|---|---|
| Target customer | 3 | assumption |
| Compelling reason to buy | 4 | assumption |
| Whole product | 2 | assumption |
| Competition | 3 | assumption |
| Partners and allies | 3 | assumption |
| Distribution | 3 | assumption |
| Pricing | 4 | assumption |
| Next target customer | 4 | assumption |

**Target customer.** The research team's purchasing authority is unresolved; regulated QA approval is not assumed.

**Compelling reason to buy.** A wrong construct can waste weeks of downstream work.

**Whole product.** Research analysis workflows exist, but local reporting, compute, turnaround and integration fit need validation.

**Competition.** PacBio's accuracy proposition and outsourced results require a job-specific comparison; no blanket accuracy leader is established here. Nov 14, 2026 market scan: GENEWIZ, which sells both platforms, again reports GridION and Revio comparable for AAV QC (2026 poster, snippet only). PacBio added compliance controls to Vega.

**Partners and allies.** Some biopharma partners exist; they rarely allow public references.

**Distribution.** Direct sales; long evaluation cycles.

**Pricing.** Avoided downstream rework may be valuable; willingness to pay and actual costs are not measured.

**Next target customer.** Another research construct application might be adjacent; regulated lot release is outside scope.

### Methylation and epigenetics labs (`methyl`)

| Criterion | Score | Tag |
|---|---|---|
| Target customer | 3 | assumption |
| Compelling reason to buy | 3 | assumption |
| Whole product | 2 | assumption |
| Competition | 2 | assumption |
| Partners and allies | 2 | assumption |
| Distribution | 2 | assumption |
| Pricing | 3 | assumption |
| Next target customer | 3 | assumption |

**Target customer.** Many independent PIs; no single buyer. Nov 17-18 scans: methylation-enabled WGS is ONT's named research priority, and its Nov 2026 uploads include a multiplex methylation WGS protocol and an application note. Vendor support is growing, which partly offsets PacBio's 5hmC parity.

**Compelling reason to buy.** Native calling is valued, but EM-seq is good enough for many.

**Whole product.** Calling exists; analysis standards are still settling. Nov 14, 2026 market scan: an independent 2026 benchmark (Nature Communications, read via news summary) found newer default Dorado models miss more CpG calls than older ones, so labs need model-version guidance.

**Competition.** PacBio and conversion-based short-read methods are credible alternatives; compare the specific research question. Nov 16 scan: PacBio Vega added a 5hmC caller (Aug 2026), so native 5hmC is no longer ONT-only on benchtop long-read systems.

**Partners and allies.** Few named analysis partners for this job.

**Distribution.** Fragmented buyers; often reached through cores.

**Pricing.** Grant budgets are under pressure.

**Next target customer.** Could lead to translational epigenetics.

### Small labs with routine plasmid checks (`small`)

| Criterion | Score | Tag |
|---|---|---|
| Target customer | 2 | assumption |
| Compelling reason to buy | 1 | assumption |
| Whole product | 2 | assumption |
| Competition | 1 | assumption |
| Partners and allies | 3 | assumption |
| Distribution | 3 | assumption |
| Pricing | 1 | assumption |
| Next target customer | 2 | assumption |

**Target customer.** Numerous but small, scattered budgets.

**Compelling reason to buy.** Mail-in services already solve the job well.

**Whole product.** The lab would have to own prep, analysis, and upkeep.

**Competition.** Outsourced usable results may remove the need to own a device; current price and turnaround require checking.

**Partners and allies.** ONT-powered services can be channels for ONT and alternatives to in-house instrument ownership. Nov 14, 2026 market scan: the channel keeps widening, with a Plasmidsaurus–Addgene partnership (Mar 2026) and an EU RNA-seq hub.

**Distribution.** Easy to reach, low order value.

**Pricing.** Owning loses to per-sample outsourcing at low volume. An ONT MinION flow cell lists at $840 and a MinION Mk1D at $3,150, so ownership only pays off at steady volume.

**Next target customer.** Wins here mostly grow the service providers.
