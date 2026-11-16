# Candidate updates to the STRATEGY data

Proposed changes to `V060/assets/strategy.js` (or the highest-numbered V0xx folder). Nothing here is applied automatically; the team decides. Superseded items are marked, not deleted.

## 2026-11-14

**Status (V061, 2026-11-14):** items 1–9, 11 and 12 applied in `V061/assets/strategy.js`, along with the three proposed content blocks (as `marketSignals`). Item 10 skipped (low confidence). Scores were not changed; see `V061/FEEDBACK.md`.

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note | "One published core service is a useful example; recurring demand and Sanger displacement across other cores are unverified." | Add: "Sanger exits continue (NC State 2026, UC Davis), but the snippets show users redirected to other cores or vendors, not to in-house nanopore plasmid services. Sanger decline is not yet evidence of ONT adoption." Keep the score at 3, or consider 2 if interviews confirm the pattern. | SCAN-20261114-04, -05 | medium |
| 2 | segments[core].scores.price.note | "Compare equivalent usable outputs and total workflow cost. Current local costs and volumes are unknown." | Add a benchmark: "Mail-in whole-plasmid lists at $15 with same-day results (Eurofins, vendor claim) vs. $19.50 internal at Guelph's core. A core cannot win on price alone." | SCAN-20261114-10 | medium |
| 3 | segments[core].scores.compete.note | "Incumbent workflows, PacBio and outsourced results are credible alternatives…" | Add: "Several cores run PromethION next to PacBio Revio (NYU, Missouri). PacBio's Vega benchtop is drawing mostly new customers at a lower $995 run price, though PacBio's finances are weakening." | SCAN-20261114-02, -03, -07 | medium |
| 4 | segments[core].alternative | "Illumina fleet for most work; Sanger or mail-in services for plasmids" | "Illumina (and newly Roche AXELIOS) for short-read work; PacBio Revio/Vega for long-read; mail-in nanopore services or a neighboring core for plasmids" | SCAN-20261114-05, -07, -14 | medium |
| 5 | segments[core].scores.target.note | "Core leadership may influence purchasing…" | Add: "The FY27 budget request again proposes NIH cuts and a 15% indirect cap. Congress and courts have resisted, but capital approval uncertainty persists." | SCAN-20261114-13 | medium |
| 6 | segments[methyl].scores.whole.note | "Calling exists; analysis standards are still settling." | "Calling exists, but an independent 2026 benchmark found newer default Dorado models lose CpG sensitivity (more false negatives) vs. older models. Labs need model-version guidance." | SCAN-20261114-08 | high (peer-reviewed; read via news summary) |
| 7 | segments[methyl].gaps | 3 items | Add {item: "Model-version guidance for routine CpG calling", status: "missing"} | SCAN-20261114-08 | medium |
| 8 | segments[small].scores.partners.note | "ONT-powered services can be channels for ONT and alternatives…" | Add: "The channel is widening: Plasmidsaurus–Addgene partnership (Mar 2026) and EU RNA-seq hub (Apr 2026)." | SCAN-20261114-11 | medium |
| 9 | segments[biopharma].scores.compete.note | "PacBio's accuracy proposition and outsourced results require a job-specific comparison…" | Add: "A service provider selling both platforms (GENEWIZ) again reports GridION and Revio comparable for AAV QC (2026 poster; snippet only). PacBio added compliance controls to Vega." | SCAN-20261114-03, -12 | low |
| 10 | segments[core].gaps | 3 items | Add {item: "Lower-compute basecalling for core IT (Dorado v6.0, unverified)", status: "has"}, labelled as a vendor claim to verify | SCAN-20261114-09 | low |
| 11 | killCriteria | 3 items | Add: "Cores retiring Sanger send plasmid users to other cores or mail-in vendors rather than launching an in-house nanopore service." | SCAN-20261114-04, -05, -10 | medium |
| 12 | sources | R1–R9 | Add R10 (Kulkarni et al. 2026 methylation benchmark, DOI 10.1038/s41467-026-75183-6; fetch the paper first) and R11 (Eurofins $15 whole-plasmid page) | SCAN-20261114-08, -10 | medium |

### Proposed content blocks (data, not code)

- **Core-adoption timeline:** rows of {institution, event, date, platform, source}. Seed rows: Guelph (Sanger replaced by PromethION 24, date unknown, R3); MD Anderson ATGC and Boston Children's (PromethION services, 2025, SEG-18/19); UC Riverside (PromethION 24 + P2, 2026-07, SCAN-06); NC State (Sanger ended 2026-02-02, destination unknown, SCAN-04); UC Davis (Sanger closed, redirected to Berkeley, SCAN-05); MSU (Sanger ending, SEG-7).
- **Plasmid price comparison:** {provider, price per plasmid, turnaround, platform, date checked, source}. Seed rows: Eurofins $15, same day on receipt (SCAN-10); Guelph core $19.50 internal / $22 commercial, next day (R3); Plasmidsaurus ~$15 (SEG-2, needs a date-stamped check); GENEWIZ, price not published.
- **Long-read competitor snapshot:** PacBio Vega: 90 Gb per run, $995 per run, 35 Q3 placements (SCAN-02/03). Note PacBio's guidance cut and cash decline as a viability caveat.

### Corrections from primary-source checks (2026-11-14, applied in V062)

- **SCAN-20261114-02 (PacBio Q3):** over 90% of Q3 2026 Vega shipments went to new customers, not about 60% (that figure was from Q3 2025). Cash $199.4M vs $279.5M at Dec 31, 2025. Source: PacBio 8-K Ex. 99.1, Nov 4, 2026.
- **SCAN-20261114-05 (UC Davis):** wrong unit and year. The closure was the UCDNA Sequencing Facility on June 30, 2023, not the DNA Technologies Core.
- **SCAN-20261114-04 (NC State):** verified at https://research.ncsu.edu/gsl/?p=1471. It cites cheaper outside providers and refers users to Eton Biosciences and GENEWIZ for Sanger; nanopore isn't mentioned.
- **Guelph (R3):** $19.50 academic, $25 commercial, next day, runs Tue/Thu, PromethION 24.
- **Eurofins (SCAN-10):** $15 for 2.5–25 kb; typical turnaround one business day, plus a same-day claim.
- **Kulkarni et al. (SCAN-08):** verified in the paper itself (Nat Commun 17:8685, Jul 15, 2026).
- New: ONT list prices: MinION/GridION flow cell $840, MinION Mk1D $3,150 (store price list).

## 2026-11-15

Nothing applied. Proposed for the team's review.

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note | "…Sanger exits continue (NC State…)…" | Add: "Some institutions answer the Sanger decline by hosting a Plasmidsaurus drop box (Warwick via PO; Iowa weekly pickup; Cornell and Ottawa per snippets), so the core coordinates the ONT-powered service rather than running it. The compelling reason for cores looks stronger for long-read and specialty work than for routine plasmids." Keep score at 3; revisit after interviews. | SCAN-20261115-01, -02, -03 | medium |
| 2 | killCriteria | 4 items | Edit item 4 to: "Cores retiring Sanger send plasmid users to other cores or mail-in vendors (including on-site drop boxes) rather than launching an in-house nanopore service." | SCAN-20261115-01, -02, -03 | medium |
| 3 | segments[core].scores.target.note | "…FY27 budget request again proposes NIH cuts…" | Add: "NIH is on a stopgap at FY26 levels through Dec 11, 2026; upward award adjustments wait for FY27 appropriations, which are expected only after the election (House bill roughly flat). Core capital decisions are likely delayed this quarter." | SCAN-20261115-04, -05 | high (CR fact); medium (purchasing inference) |
| 4 | firstMove | (current text) | Add a timing caveat: "Lead with reagent/service-provider-programme or placement terms until FY27 NIH funding is settled; avoid a first move that depends on new capital this quarter." | SCAN-20261115-04 | low (inference) |
| 5 | segments[core].scores.partners.note | "Automation and LIMS partners exist but need orchestrating." | Add: "Example: Volta Labs automated PromethION library prep under ONT's Compatible Products Programme (May 2026), currently marketed to clinical genetics labs, not cores." | SCAN-20261115-06 | medium |
| 6 | segments[core].scores.compete.note | "…PacBio Vega…" | Add: "PacBio expects record Revio and Vega shipments in Q4 2026 (management outlook). An independent blogger expects cores to be cautious on new platforms (Roche AXELIOS) amid budget pressure and competition from nanopore service entrants." | SCAN-20261115-07, -08 | low–medium |
| 7 | marketSignals.channel | nodes: ont, mailin, core, labs | Add an edge {from: "core", to: "mailin", label: "hosts drop box / PO route", kind: "referral"} to show that cores can be a channel *for* mail-in services. | SCAN-20261115-01, -02, -03 | medium |
| 8 | sources | R1–R44 | Add the Warwick and Iowa pages (fetched) as new R entries supporting item 1. | SCAN-20261115-01, -02 | high |

### Proposed content blocks (data, not code)

- **Core response to Sanger decline (extends the core-adoption timeline):** rows of {institution, response type [in-house nanopore / refer to vendor / host drop box / refuse drop box], date, source}. Seed rows: Guelph (in-house PromethION, R3); NC State (refer to Sanger vendors, 2026-02, R12/R13); Warwick (Plasmidsaurus PO + drop box, page rev. 2024-08, SCAN-20261115-01); Iowa IIHG (drop box beside in-house Sanger/long-read, SCAN-20261115-02); Cornell BRC and Ottawa StemCore (drop box, snippet, SCAN-20261115-03); MSU (declines to host a commercial drop box, R25).

## 2026-11-16

Nothing applied. Proposed for the team's review.

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note | "…Sanger exits continue…" (plus 11-15 drop-box addition) | Add: "MGH's DNA core runs an in-house ONT plasmid service with next-day results while keeping Sanger, so high-volume cores can match mail-in speed. Lower-volume cores batch weekly (ANU), so core volume may be the qualifying condition for the beachhead." | SCAN-20261116-01, -02 | medium |
| 2 | segments[core].scores.price.note | "…Mail-in $15 vs. $19.50 Guelph…" | Add: "ANU charges AUD $30 per plasmid with weekly batching. Cornell's ONT run recharges are $2,900 / $3,625 / $4,750 (internal / academic / industry) for one PromethION sample." | SCAN-20261116-02, -03 | high (posted prices) |
| 3 | segments[methyl].scores.compete.note | (current) | Add: "PacBio's Vega update (Aug 2026) adds a 5hmC caller, matching Revio. Native 5hmC is no longer ONT-only among long-read options, even on benchtop systems." | SCAN-20261116-04 | medium (vendor claim; shipping unconfirmed) |
| 4 | segments[core].scores.compete.note | "…PacBio Vega…" | Add: "Roche AXELIOS lists at $750k and targets about 100 research placements in year one. A core voice expects side-by-side running and waiting for early-adopter feedback. ONT's European injunction against MGI CycloneSEQ removes a low-price nanopore rival in 8 territories for now." | SCAN-20261116-05, -06 | medium |
| 5 | segments[core].scores.target.note | "…NIH stopgap through Dec 11…" | Add: "Policy analysts report that OMB's 50% forward-funding rule cut new NIH awards in 2026 and expands to 100% in 2027. Fewer new projects means slower growth in core service demand even if the topline holds." | SCAN-20261116-07 | low–medium (analyst view; no award counts) |
| 6 | segments[small].alternative | (current) | Add "bulk Sanger at $3.50–$4.50 per read (GENEWIZ promo) for partial insert checks" so the generic alternative is priced. | SCAN-20261116-08 | medium |
| 7 | killCriteria | 4 items | Add to the consolidation item: "Edinburgh Genomics closed Jan 2026 and merged into a single university core (snippet only)." | SCAN-20261116-09 | low |
| 8 | sources | R1–R44 | Add the MGH, ANU and Cornell pages (fetched) as new R entries supporting items 1–2. | SCAN-20261116-01, -02, -03 | high |

### Proposed content blocks (data, not code)

- **Plasmid price table (extends the 11-14 block):** add rows {MGH CCIB, price TBD (rates page), next business day, ONT, 2026-11-16, SCAN-01}; {ANU JCSMR, AUD $30, weekly (Wed in, Mon out), ONT PromethION, 2026-11-16, SCAN-02}; {GENEWIZ bulk Sanger, $3.50–$4.50 per read, n/a, Sanger, 2026-11-16, SCAN-08} as the generic-product reference row.
- **Core long-read recharge table:** {core, platform, unit, internal, external academic, industry, date checked, source}. Seed: Cornell BRC PromethION 1 sample $2,900 / $3,625 / $4,750; 6 barcoded $4,405 / $5,500 / $7,205; MinION 1 sample $2,185 / $2,735 / $3,575 (SCAN-03). Comparison row: PacBio Vega consumables $995 per run (list, vendor claim, not a recharge).
- **Core-adoption timeline:** add MGH CCIB (in-house ONT plasmid, next day, Sanger retained); ANU JCSMR (in-house ONT plasmid, weekly batch); Edinburgh Genomics (closed, consolidated, Jan 2026, snippet).
