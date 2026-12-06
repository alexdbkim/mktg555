# Candidate updates to the STRATEGY data

Proposed changes to the highest-numbered V0xx folder's `assets/strategy.js` (currently V064). Nothing here is applied automatically; the team decides. Superseded items are marked, not deleted.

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

**Status (V064, 2026-11-18):** items 1, 2, 3, 5, 6, 7 (as channel note and node label) and 8 applied. Item 4 skipped (low-confidence inference). Scores not changed; see `V064/FEEDBACK.md`.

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

**Status (V064, 2026-11-18):** items 1-6 and 8 applied. Item 7 skipped (snippet only). Scores not changed; see `V064/FEEDBACK.md`.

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

## 2026-11-17

**Status (V064, 2026-11-18):** items 1-6 and 8 applied; item 3's score change left to the team. Item 7 skipped (abstract only). Correction: Plasmidsaurus colony input is a separate ZeroPrep service. Scores not changed; see `V064/FEEDBACK.md`.

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.target.note | (current, plus 11-15/11-16 NIH additions) | Add: "ONT's Nov 17 investor talk names research WGS with methylation as its research priority. Core facilities and plasmid work aren't named, so frame the core beachhead as the delivery point for that priority." | SCAN-20261117-01 | medium (vendor claim; transcript speaker attribution wrong, check replay) |
| 2 | segments[methyl].scores.target.note | (current) | Add: "Methylation-enabled WGS is ONT's named research priority (Jefferies, Nov 2026), so vendor investment favours this segment. This partly offsets the 11-16 note on PacBio 5hmC parity." | SCAN-20261117-01; cf. SCAN-20261116-04 | medium |
| 3 | segments[core].scores.compete.note | "…PacBio Vega…" (plus 11-16 additions) | Add: "Cores adding long reads in 2026 sometimes choose Vega, not ONT (Emory ENBRC, Univ. of Michigan). Others still run Sanger plus short-read only (UTHSC)." Consider lowering the compete score by one step if the team agrees. | SCAN-20261117-03, -04, -05 | medium (Emory and UTHSC fetched; Michigan snippet only) |
| 4 | segments[small].alternative | (current, plus 11-16 bulk Sanger) | Add "Novogene PlasmidGo (ONT-powered, UK, £12, one-day)" and "core Sanger at $5/plasmid (UTHSC)". | SCAN-20261117-02, -05 | high (posted prices) |
| 5 | marketSignals.channel | nodes: ont, mailin, core, labs | Add Novogene as a second named node under mailin, or relabel the mailin node "ONT-powered mail-in (Plasmidsaurus, Eurofins, Novogene)". This shows the channel conflict spans the US and Europe. | SCAN-20261117-02 | high |
| 6 | segments[core].gaps | (current) | Add: "A core plasmid service must match the mail-in augmented product: colony/culture input (no miniprep), up to 300 kb, AB1 file for Sanger tools, E. coli contamination estimate, next-day results." | SCAN-20261117-07; cf. SCAN-20261116-02 | high (vendor's own spec) |
| 7 | segments[biopharma].scores.reason.note | (current) | Add: "A 2026 gene-therapy paper reports a nanopore AAV method (AviNP-seq) more sensitive than PacBio HiFi for head-to-tail tandem impurities in small vectors (abstract only)." | SCAN-20261117-06 | low (unverified abstract) |
| 8 | sources | R1–R44 (+ proposed) | Add the Jefferies transcript (with a caveat on speaker names), Novogene, Emory, UTHSC and the Plasmidsaurus technical document as new R entries. | SCAN-20261117-01, -02, -03, -05, -07 | high |

**Status note on 2026-11-16 item 3 (methylation 5hmC parity):** not superseded. Item 2 above adds the counterweight. Weigh the two together.

### Proposed content blocks (data, not code)

- **Plasmid price table (extends earlier blocks):** add rows {Novogene PlasmidGo (UK), £12, one day after receipt, ONT, 2026-11-17, SCAN-02}; {UTHSC MRC Sanger plasmid, $5/sample, n/a, Sanger, FY26, SCAN-05}.
- **Core long-read recharge table:** add {Iowa IIHG, ONT, single barcoded library, $425, eff. 2026-03-01, snippet, SCAN-08}; {Emory ENBRC, PacBio Vega, quote only, 2026-08-03, SCAN-03}.
- **Core-adoption timeline / platform choice:** new column "long-read platform chosen". Rows: Emory ENBRC (Vega, 2026), Univ. of Michigan AGC (Vega, snippet), UTHSC MRC (none; Sanger + Illumina/AVITI), Iowa IIHG (ONT in-house + Plasmidsaurus drop box).
- **Whole-product checklist for core plasmid service vs. mail-in:** rows {colony input, max size, turnaround, AB1 output, contamination estimate, price}; columns {Plasmidsaurus, Novogene, Eurofins, MGH, ANU, Guelph}. Seed from SCAN-20261117-07 and -02 and the 11-14/11-16 rows.

## 2026-11-18

**Status (V064, 2026-11-18):** items 1, 2, 3, 5 and 7 applied. Items 4 and 6 skipped (unverified listings; paywalled snippet). Correction: Dartmouth runs its own ONT plasmid service (1-2 days). Scores not changed; see `V064/FEEDBACK.md`.

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].gaps | (current, plus 11-17 mail-in parity item) | Add: "ONT's own Nov 2026 content (protocols, app notes, webinars) covers methylation WGS and biopharma but nothing for core plasmid services. The core beachhead would need ONT to build that whole product (core plasmid workflow, recharge template, mail-in parity)." | SCAN-20261118-01; cf. SCAN-20261117-01 | medium (one repository page; vendor content) |
| 2 | segments[methyl].scores.wholeProduct.note (or equivalent whole-product field) | (current) | Add: "ONT published a multiplex methylation WGS protocol, Adaptive Sampling methylation protocols and a methylation application note in Nov 2026, so vendor whole-product support for this segment is growing." | SCAN-20261118-01 | medium |
| 3 | segments[core].scores.compete.note | "…PacBio Vega…" (plus 11-16/11-17 additions) | Add: "Vega also reaches smaller institutions as a self-service instrument (Miami University, ~$1,100 per run). Counter-example: Dartmouth's core is ONT-only (PromethION $1,264 per flow cell, FY27 internal)." Do not lower the score on this alone; read with 11-17 item 3. | SCAN-20261118-02, -03 | medium (Miami run cost snippet-only) |
| 4 | segments[small].alternative | (current, plus 11-16/11-17 additions) | Add, flagged unverified: "Listings show whole-plasmid offers below $15: Quintara $2.99 (third-party listing), GenScript $10 (≤5 kb), Bakar Labs $5." | SCAN-20261118-04 | low (not confirmed on vendor sites) |
| 5 | segments[core].scores.reason.note | "…Sanger exits continue…" | Add OHSU Vollum (closed June 30, 2025) to the list of Sanger core exits. | SCAN-20261118-05 | medium (snippet; page now 404) |
| 6 | segments[core].scores.compete.note | (current) | Optional context: "Roche AXELIOS's first buyers are large genome centres (CNAG), and Roche is steering toward clinical use, so it is not yet a mid-size core competitor." | SCAN-20261118-07 | low–medium (paywalled snippet) |
| 7 | sources | R1–R44 (+ proposed) | Add Dartmouth GSR and the ONT document repository (both fetched) as new R entries. | SCAN-20261118-01, -02 | high |

### Proposed content blocks (data, not code)

- **Core long-read recharge table:** add {Dartmouth GSR, ONT PromethION, per flow cell, $1,264 internal, external by quote, FY2027, SCAN-02}; {Dartmouth GSR, ONT MinION, per flow cell, $954 internal, FY2027, SCAN-02}; comparison row {Miami University, PacBio Vega, per run, ~$1,100 operating cost (2025, snippet), SCAN-03}.
- **Plasmid price table:** add rows flagged "unverified listing": {Quintara, $2.99, platform unknown, checked 2026-08, SCAN-04}; {GenScript, $10 ≤5 kb, platform unknown, undated, SCAN-04}; {Bakar Labs, $5, undated, SCAN-04}.
- **Core-adoption timeline / platform choice:** add {Dartmouth GSR, ONT only, FY2027}; {Miami University CBFG, PacBio Vega self-service, 2025}; {OHSU Vollum, Sanger core closed, 2025-06-30, snippet}.
- **Vendor content-mix tally (new block):** count ONT document-repository items by theme for a fixed window (Oct 19–Nov 12, 2026, first page: methylation-related 6+, biopharma 2, clinical/infectious/biodiversity rest, plasmid/core 0). Shows where ONT is putting whole-product effort. Re-count before using.

## 2026-11-19

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.whole.note (or segments[core].evidence) | (current) | Add: "First sign that ONT is building the core whole product in the US: UCSD's Center for Microbiome Innovation got a PromethION 24 and ONT technical training (Nov 9, 2026), and aims to become an ONT service provider for users beyond UCSD. One site, microbiome-focused, no plasmid service named." | SCAN-20261119-01 | high on the facts (fetched); low as evidence of a programme |
| 2 | serviceProviders.directory (figure "4" US listings) | "4 are in the US, and only one is academic (UCSD microbiome)" | Either footnote or change to: "3 listings are tagged United States (plus Plasmidsaurus Americas, region only); the one academic, UCSD CMI, says it is still becoming a provider (Nov 2026)." Count still 44 on 2026-11-19. | SCAN-20261119-02, -01 | high (fetched) |
| 3 | segments[core].scores.compete.note | "…PacBio Vega…" (plus 11-16 to 11-18 additions) | Add: "Even ONT-listed academic providers buy Vega: Monash MGBP (arrived Oct 2025, launched Mar 2026)." Read with 11-17 item 3 and 11-18 item 3; no score change on this alone. | SCAN-20261119-03 | medium (snippet; page blocked) |
| 4 | segments[core].scores.reason.note | "…Sanger exits continue…" | Add balance: "Not all Sanger cores are breaking: Yale Keck still offers Sanger from $2/well with 1-day turnaround and no nanopore plasmid service. The compelling reason to buy is strongest where Sanger volume is already collapsing." | SCAN-20261119-04 | high (fetched) |
| 5 | segments[core].gaps (mail-in parity checklist, from 11-17 item 6) | (current) | Add an accuracy line: "Plasmidsaurus markets a blinded 5-vendor comparison (42 conditions; 1 failure, 3 homopolymer/methylation errors). A core service would need comparable published accuracy to win referrals." Label as vendor-published. | SCAN-20261119-05 | medium (vendor claim) |
| 6 | segments[core].gaps (vendor content mix, from 11-18 item 1) | (current) | Extend: "ONT's AMP 2026 programme (Nov 11–14) was oncology and rare disease only." | SCAN-20261119-06 | medium (snippet) |
| 7 | sources | R1–R79 (+ proposed) | Add the UCSD CMI release and the Yale Keck page (both fetched) as new R entries. | SCAN-20261119-01, -04 | high |

**Status note:** none of the earlier items are superseded today. Item 2 refines the 11-18 directory figure. Item 4 tempers the Sanger-exit additions (11-18 item 5) without reversing them.

### Proposed content blocks (data, not code)

- **Core-adoption timeline / platform choice:** add {UCSD CMI, ONT PromethION 24 + ONT training, aiming for provider status, 2026-11-09, SCAN-01}; {Monash MGBP (ONT-listed provider), adds PacBio Vega, 2025-10 / launch 2026-03, snippet, SCAN-03}; {Yale Keck, Sanger only, $2–4, 1-day, SCAN-04}.
- **Plasmid price table:** add comparison row {Yale Keck Sanger, $2.00/well, $4.00/tube, 1 business day, ABI 3730xL, SCAN-04}.
- **Vendor content-mix tally (from 11-18):** add {AMP 2026 workshops: oncology 1, rare disease 1, plasmid/core 0}.

## 2026-11-21

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note | "…Sanger exits continue…" (plus 11-18/11-19 additions) | Add: "Commercial Sanger is shrinking too: Azenta (GENEWIZ) says lower Sanger revenue drove its Multiomics organic decline in Q4 FY2026 (Nov 10, 2026) and dragged on the full year." | SCAN-20261121-01 | high (primary filing, fetched) |
| 2 | serviceProviders.providers (GENEWIZ/Azenta entry or note) | GENEWIZ listed as offering nanopore plasmid services; absent from ONT directory | Add: "Azenta's Oct 2026 investments (SynPlexity acquisition, Elegen licence) go to gene synthesis, not long-read sequencing." | SCAN-20261121-02 | high (fetched) |
| 3 | segments[core].scores.price.note | (current; mail-in $15 vs core recharges) | Add Purdue as another ONT-equipped core above mail-in price: "Purdue Genomics Core WideSeq full plasmid $21 internal (rate page last modified Sep 2025)." Supports the expert-led framing; no score change. | SCAN-20261121-03 | medium (fetched, but page date is 2025 and platform not explicit) |
| 4 | serviceProviders.directory | 44 listings; US figure footnoted per 11-19 item 2 | Re-confirmed 44 on 2026-11-21 (3 US + Plasmidsaurus Americas, 5 Canada). No change needed beyond 11-19 item 2. | SCAN-20261121-04 | high |
| 5 | segments[biopharma].scores.target.note | ONT BioPharma +30.4% FY2025 to £18.1m, 8.1% of revenue | Optionally update with H1 2026: £9.5m (8%) vs £7.6m H1 2025, only after confirming on ONT's H1 2026 RNS. | SCAN-20261121-05 | low (paywalled snippet) |
| 6 | segments[core].scores.compete.note | (current) | Optional context: "Element VITARI ($689k, H2 2026 shipping) adds another short-read option competing for core capital budgets." | SCAN-20261121-06 | low (snippet) |

**Status note:** nothing earlier is superseded. Item 1 strengthens 11-18 item 5 and balances 11-19 item 4 (Yale): Sanger is cheap where it survives, but total Sanger demand is falling.

### Proposed content blocks (data, not code)

- **Plasmid price table:** add {Purdue Genomics Core WideSeq, $21.00 internal, external not shown, platform not stated (core runs ONT GridION/PromethION 2 Solo), last modified 2025-09-08, SCAN-03}.
- **Core-adoption timeline / platform choice:** add {Purdue Genomics Core, ONT GridION + PromethION 2 Solo + Element AVITI, no Sanger on rate card, not in ONT provider directory, SCAN-03}.
- **Market signals:** add {Azenta FY2026 Q4, Sanger revenue declining at GENEWIZ parent; investing in gene synthesis, 2026-11-10, SCAN-01/-02}.

## 2026-11-22

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | marketSignals (NIH funding entry) | CR at FY26 levels to Dec 11; FY27 unresolved; House roughly flat | Add: "Senate FY27 Labor-HHS draft (Nov 16): NIH $48.99bn, about $500m above FY26; indirect-cost restrictions kept; out-year obligations for multiyear awards capped at FY25 level, which may mean fewer new grants. Draft only; CR still ends Dec 11." | SCAN-20261122-01, -02 | medium (secondary summary, fetched; bill text not read) |
| 2 | segments[core].scores.target.note | (current; grant pressure on core budgets) | Soften the funding-pressure wording: "Senate draft would keep NIH flat-to-up and protect indirect costs; the risk shifts to fewer new awards rather than budget cuts." No score change until Dec 11 outcome. | SCAN-20261122-01 | low–medium |
| 3 | segments[core].gaps (vendor content mix, from 11-18/11-19) | ONT Nov content: methylation, biopharma, oncology; none for cores | Extend: "ONT's new CMCO (Oct 2026) frames the opportunity as Research, Clinical, BioPharma; recent newsroom items are clinical/rare disease. No sign yet of ONT marketing investment in core services." | SCAN-20261122-04, -05 | medium (fetched; newsroom items undated) |
| 4 | recommendation (first move) / serviceProviders | (current) | Add: "ONT has a new US-based Chief Business Development Officer for strategy and partnerships from Jan 4, 2027: the natural owner of a US core provider-programme push." | SCAN-20261122-03 | medium (fetched brief; remit beyond 'partnerships' not stated) |
| 5 | segments[core].scores.whole.note (or evidence) | (current; includes UCSD CMI, Dartmouth, MGH) | Add: "NCI's CCR Genomics Core runs ONT whole-plasmid sequencing with its own DNAnexus QC app built on ONT's wf-clone-validation: the bioinformatics piece of the core whole product exists in practice." | SCAN-20261122-06 | high on the facts (fetched); one site |
| 6 | segments[biopharma].scores.compete.note | (current) | Optional context: "PacBio–Verily (Oct 2026) adds a data/AI platform layer to HiFi for clinico-genomic datasets." | SCAN-20261122-07 | medium (fetched mirror of vendor release) |
| 7 | serviceProviders.providers (GENEWIZ note) | (current, plus 11-21 synthesis item) | Add: "GENEWIZ sells long-read WGS on both PacBio and ONT." | SCAN-20261122-09 | low (snippet) |

**Status note:** nothing earlier is superseded. Item 2 qualifies (does not reverse) earlier funding-pressure items (11-15, 11-16) pending the Dec 11 outcome.

### Proposed content blocks (data, not code)

- **Plasmid price table:** add {Plasmidsaurus ZeroPrep (colony/culture input), $20/sample, E. coli only, ≤25 kb, snippet, SCAN-08}.
- **Core-adoption timeline / platform choice:** add {NCI CCR Genomics Core, ONT whole-plasmid + DNAnexus QC app (wf-clone-validation), undated, SCAN-06}.
- **Market signals:** add {Senate FY27 Labor-HHS draft, NIH $48.99bn, 2026-11-16, SCAN-01}; {ONT hires US CBDO for partnerships, starts 2027-01-04, SCAN-03}.

## 2026-11-23

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[methyl].scores.compete.note | Illumina 5-base announced Aug 2025, shipping status unconfirmed | Update: "Illumina's 5-Base DNA Prep with Enrichment is now listed as an orderable RUO catalogue product (24- and 96-sample kits) on NextSeq 1000/2000, NovaSeq X/X Plus and NovaSeq 6000 with DRAGEN analysis, so methylation plus variants is available on instruments cores already own. Shipping volume and price are still unknown." | SCAN-20261123-01 | medium (vendor page, partial fetch, no launch date) |
| 2 | marketSignals (Illumina 5-base status) | "promised early 2026 / H1 2026, status unconfirmed" | Change to: "catalogue-listed as of Nov 2026; price and shipping status not public." | SCAN-20261123-01 | medium |
| 3 | segments[core].scores.whole.note | (current; ONT whole product gaps for cores) | Add: "ONT's May 2026 compatible-ecosystem release names eleven partners (Agilent, Werfen, Genomize, Golden Helix, Lucid, Volta Labs, Hologic Diagenode, OnQ, Sapio, BugSeq) across oncology, transplant, pathogen and LIMS workflows, and no plasmid, core or provider-programme partner. The partner whole product is being built for clinical and translational throughput, not for core service menus." | SCAN-20261123-02 | high on the facts (fetched in full) |
| 4 | segments[core].gaps (mail-in parity checklist) | Price-led comparison ($15 vs core recharges) | Extend to a deliverable checklist: Eurofins EU ONT Lite returns an HTML report with plasmid map and coverage, consensus FASTA/FASTQ, annotated GenBank, per-base clonal purity CSV, feature table and aligned raw reads, on 1-2 days for 2.5-25 kbp, with plate or tube submission, a stab-culture option and free drop-box pickup; pod5 only on a plate-only Premium add-on. A core must match the deliverables, not only the price. | SCAN-20261123-03 | medium (service detail came from a summarised portion of the fetch) |
| 5 | core-adoption timeline / platform choice | (current list) | Add: {Texas A&M Molecular Genomics Core, ONT GridION + PromethION 2 Solo alongside Illumina, PacBio Revio, 10x, Bionano; single-plasmid isolation and sequencing offered; no Sanger listed; no public prices; page © 2025, SCAN-04}. | SCAN-20261123-04 | medium (page undated, prices behind iLab) |
| 6 | segments[biopharma].scores.reason.note | (current; AAV/vector QC evidence) | Add: "A peer-reviewed Indiana University method (Viruses, Mar 2026) uses PCR-free Cas9-targeted nanopore sequencing for AAV integration sites: about five hours of library prep versus over twenty for hybridisation capture, consistent with Illumina probe capture, and finding one site capture missed." | SCAN-20261123-05 | medium-high (peer-reviewed; partial fetch, one study, old basecaller) |
| 7 | serviceProviders (channel-inside-academia note) | (current; mail-in services embedded in academic workflows) | Add a concrete instance: "the Indiana AAV-integration paper bought its confirmation Sanger sequencing from Plasmidsaurus, i.e. the mail-in channel appears inside published academic methods." | SCAN-20261123-05 | high on the fact |
| 8 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-21 | Re-confirmed again 2026-11-23: still 44, same 3 US tags plus Plasmidsaurus (Americas), 5 Canada. No change needed. | SCAN-20261123-07 | high |

**Status note:** nothing earlier is superseded. Item 1 updates (does not contradict) the 11-14/11-21 "5-base status unconfirmed" items. Item 3 strengthens 11-18 item (vendor content tally) and 11-22 item 3 (CMCO framing): three independent lines now say ONT's marketing and partner investment skips cores. Item 4 extends, rather than replaces, the price-parity items of 11-16/11-21.

### Proposed content blocks (data, not code)

- **Plasmid price table:** add {Eurofins EU ONT Lite, from €15 (2.5-25 kbp, 1-2 days), Large 25-125 kbp and XL 125-300 kbp at 5-7 days, plate or tube, stab cultures accepted, SCAN-03}.
- **Whole-product comparison (mail-in vs core):** add a deliverables row listing Eurofins' outputs (HTML report, consensus FASTA/FASTQ, annotated GenBank, per-base clonal purity, feature table, aligned raw reads; pod5 only on Premium), SCAN-03.
- **Market signals:** add {Illumina 5-Base with Enrichment catalogue-listed, RUO, NovaSeq X / NextSeq, 2026-11 check, SCAN-01}; {ONT partner ecosystem release names 11 partners, none for plasmid or cores, 2026-05-18, SCAN-02}.
- **Evidence (AAV/vector QC):** add {Viruses 18(3):315, Indiana University, PCR-free Cas9 nanopore AAV integration detection, cross-checked vs Illumina capture, 2026-03-03, SCAN-05}; {Molecular Therapy: Advances, Roche, ~30% full-length encapsidated genomes unchanged by DNase, 2026-06, snippet, SCAN-06}.

## 2026-11-24

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[small].scores.compete.note | Mail-in ($15) beats core Sanger for plasmid checks | Qualify: "For a single-primer junction check, core Sanger is still cheaper (Virginia Tech: $5.35 per reaction, $350 per plate, 48 h). Mail-in wins when the job is whole-construct verification, not every check." | SCAN-20261124-02 | high on the fact (full read; one core) |
| 2 | segments[core].scores.compete.note | (current; mail-in services and other long-read platforms) | Add: "Cores have non-ONT routes to whole-plasmid work: UMMC sequences plasmids on Illumina DNA Prep at $50 per sample. Long-read cores are multi-platform by default: NCI Frederick, Clemson and UF all run PacBio Revio alongside ONT." | SCAN-20261124-03, -04, -05, -06 | medium-high (full reads except UF partial) |
| 3 | segments[core] pricing evidence / proposed core-recharge table | No public core recharge for an ONT flow cell recorded | Add: {NCI Frederick CCR Sequencing Facility, ONT flow cell $1,092 NCI / $2,184 non-NCI, library $188 / $376 plus sequencing, wash and reload $32 / $64, undated}. Shows cores resell ONT runs to outside users at a 2x markup (core as channel). | SCAN-20261124-04 | high on the numbers (full read; page undated) |
| 4 | core-adoption timeline / platform choice | (current list) | Add: {Clemson CHG Genomics Core, ONT P2i + NovaSeq X+ + Revio + 10x, no Sanger/plasmid listed, SCAN-05}; {UF ICBR, PromethION 24 + MinION Mk1c + Revio + NovaSeq X Plus, SCAN-06}; {Virginia Tech GSC, no ONT sequencer, nanopore library prep only, Sanger retained, SCAN-02}. | SCAN-20261124-02, -05, -06 | medium (undated pages) |
| 5 | segments[core].gaps (vendor content mix) | ONT marketing skips cores (11-18 tally, 11-22, 11-23) | Add: the Nov 12 space-anniversary release is another newsroom item with no research-services content. | SCAN-20261124-07 | high on the fact; low weight |
| 6 | marketSignals (competition / Illumina) | (none on litigation) | Add: {Element v. Illumina, N.D. Cal., Section 2 monopolisation claims allowed to proceed Nov 20, 2026, allegations incl. coercive discounting; pleading stage only}. | SCAN-20261124-01 | medium (paywalled partial read) |
| 7 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-23 | Re-confirmed 2026-11-24: still 44, same US/Americas/Canada set. No change. | SCAN-20261124-08 | high |
| 8 | marketSignals (NIH funding) | CR to Dec 11; Senate FY27 draft | Add note: another short-term CR into March is expected by advocates (prediction, snippet-only); revisit after Dec 11. | SCAN-20261124-09 | low (snippet-only) |

**Status note:** nothing earlier is superseded. Item 1 qualifies (does not reverse) earlier "Sanger draining to mail-in" items (11-19 Michigan State, 11-21): the drain applies to whole-construct verification. Item 2 extends 11-22 item on multi-platform providers to cores.

### Proposed content blocks (data, not code)

- **Plasmid price table:** add {Virginia Tech core Sanger, $5.35/reaction, $350/plate, 48 h, eff. 2025-11-01, SCAN-02}; {UMMC core, Illumina DNA Prep plasmid, $50/sample, SCAN-03}.
- **Core recharge table (new):** {NCI Frederick, ONT flow cell $1,092 internal / $2,184 external, SCAN-04}, to set against mail-in per-sample prices.
- **Market signals:** add {Element v. Illumina antitrust claims proceed, 2026-11-20, SCAN-01}.

## 2026-11-25

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.whole.note | Core whole product for plasmids argued from Guelph/NC State/Michigan exits and mail-in benchmarks | Add a working example: "UBC CMMT keeps Sanger for single-primer checks and runs an in-house MinION whole-plasmid line at CAD $18–19 (<24 kb), results in a few business days: a core can match mail-in on price without dropping Sanger." | SCAN-20261125-01 | high on the facts (full read; one core, undated page) |
| 2 | nextPins (order: constructs/AAV first, then methylation) | Plasmid/construct and AAV checks first (V071) | Add evidence note: "MGH CCIB walked this order inside one core: ONT plasmid 2022 → amplicon 2025 → AAV genome 2025 → full-length amplicon 2026." | SCAN-20261125-02 | medium-high (full read; launch years from the core's own page) |
| 3 | segments[core].scores.reason.note | Compelling reason: Sanger volume draining to mail-in | Qualify further: "Not every core feels it: UChicago is still Sanger-only and reports high-demand delays (2026 guide v3.1)." Pairs with 11-24 item 1 (Virginia Tech). | SCAN-20261125-03 | medium (full read, no volume data) |
| 4 | segments[core].gaps | (reference stories not listed as a gap) | Add: "Peer reference stories for US cores: PacBio publishes them (Miami/Vega); the scans have found none from ONT. ONT's directory also omits cores already selling ONT services (UBC CMMT, MGH CCIB)." | SCAN-20261125-05, -06, -07 | medium-high |
| 5 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-24 | Re-confirmed 2026-11-25: still 44, unchanged. Add note: directory under-counts ONT-running cores. | SCAN-20261125-07 | high |
| 6 | positioning / segments[methyl].scores.whole.note | (accuracy doubts from I1) | Add: "ONT's own channel frames it as the cheaper, ~Q20 option vs PacBio Q30+ (Novogene AMEA promo, 2026)." | SCAN-20261125-08 | low-medium (expired regional promo; vendor claim) |
| 7 | marketSignals (competitor health) | Element v. Illumina litigation (11-24) | Add: {Illumina Q3 FY2026 revenue $1.13B, +4.2%, FY guidance raised to $4.64–4.66B, NovaSeq X placements strong, 2026-10-29}. | SCAN-20261125-04 | medium (partial read) |
| 8 | segments[core].gaps (vendor content mix) | ONT marketing skips cores (11-18, 11-22, 11-23, 11-24) | Add: newest newsroom items (NHS brain-tumour pilot, Health Summit survey) are clinical; no research-services content through Nov 25. | SCAN-20261125-06 | high on the fact; low weight |

**Status note:** nothing earlier is superseded. Item 1 complements 11-24 item 1 (core Sanger cheaper for single-primer checks): UBC shows a core keeping both. Item 3 extends 11-24 item 1 rather than reversing the core hypothesis.

### Proposed content blocks (data, not code)

- **Plasmid price table:** add {UBC CMMT core, ONT MinION whole plasmid, CAD $18.00–19.00 (<24 kb), $25–27 (25–100 kb), $56–60 (>100 kb), few business days, SCAN-01}; {UBC CMMT core Sanger, CAD $8.50–11.50 standard, SCAN-01}.
- **Core-adoption timeline:** add {MGH CCIB: ONT plasmid 2022, amplicon 2025, AAV genome 2025, full-length amplicon 2026; 16S dropped 2026, SCAN-02}; {UChicago: Sanger-only, 2026, SCAN-03}.
- **Reference-gap callout:** {PacBio Miami Vega story vs no ONT US core story found; cores selling ONT services absent from ONT directory, SCAN-05, -07}.

## 2026-11-26

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.compete.note | Cores multi-platform by default (11-24 item 2) | Add: "In US cores ONT is mostly sold as a PacBio alternative for genome-scale long reads, not as a plasmid/Sanger replacement: Northwestern prices a PromethION flow cell and a Revio SMRT Cell at the same $1,850 internal; Illinois prices a GridION flow cell at $1,470 vs Revio $2,200. Neither offers an ONT whole-plasmid line." | SCAN-20261126-01, -02 | high on the facts (full reads; two cores) |
| 2 | segments[core].scores.reason.note | Compelling reason: Sanger volume draining to mail-in (qualified 11-24, 11-25) | Add Illinois to the "core Sanger still cheap for single-primer checks" qualifier: $6.70 per sample, $3.70 ready-to-load (eff. Aug 1, 2026). | SCAN-20261126-02 | high (full read) |
| 3 | segments[core].scores.whole.note / segments[biopharma] channel note | UBC example of core at near mail-in price (11-25 item 1) | Add: "MGH CCIB sells rapid nanopore plasmid/amplicon sequencing to for-profit customers at $15.88 per sample, the same as mail-in, so a core can also serve research-stage biopharma." Flag: a sister rates page snippet shows $23.85; confirm before citing. | SCAN-20261126-03 | medium (full read of one page; conflicting snippet) |
| 4 | positioning (ONT as the cheaper long read) | 11-25 item 6: channel frames ONT as cheaper ~Q20 option | Qualify: "Inside some US cores there is no price gap to sell on: Northwestern charges the same for a PromethION flow cell as a Revio SMRT Cell. Choice falls to accuracy, yield and application." | SCAN-20261126-01 | medium-high (one core) |
| 5 | core-adoption timeline | (current list) | Add: {Northwestern NUSeq, ONT MinION + PromethION + Revio + NovaSeq X, no Sanger/plasmid, FY27, SCAN-01}; {Illinois Carver, ONT GridION + Revio, Sanger kept, eff. 2026-08-01, SCAN-02}; {Whitehead GTC, Illumina only, SCAN-04}; {EPFL GECF, ONT-only (MinION, P2), SCAN-05}; {UC Riverside IIGB, ONT whole-plasmid service announced ~June 2026, snippet-only, SCAN-10}; {Case Western, Sanger ended July 2024, snippet-only, SCAN-07}. | SCAN-20261126-01, -02, -04, -05, -07, -10 | medium (two snippet-only rows marked) |
| 6 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-25 | Re-confirmed 2026-11-26: still 44, unchanged (sixth check). | SCAN-20261126-06 | high |
| 7 | segments[methyl].scores.whole.note | Accuracy doubts (I1); Kulkarni benchmark | Hold: a 2026 nanopore vs EM-seq vs EPIC comparison (Brooks et al.) reportedly favours nanopore on coverage evenness and 5mC/5hmC separation. Do not cite until read. | SCAN-20261126-08 | low (snippet-only) |

**Status note:** nothing earlier is superseded. Item 1 extends 11-24 item 2 (multi-platform cores). Item 4 qualifies 11-25 item 6 (cheaper-long-read framing) rather than reversing it. Item 3 complements 11-25 item 1 (UBC).

### Proposed content blocks (data, not code)

- **Core recharge table:** add {Northwestern NUSeq FY27: ONT MinION $1,000 / PromethION $1,850 internal ($2,312.50 external); PacBio Revio $1,850 ($2,220 external), SCAN-01}; {Illinois Carver eff. 2026-08-01: ONT GridION flow cell $1,470; Revio $2,200; +30.8% external, SCAN-02}; alongside NCI Frederick ($1,092 / $2,184) and Dartmouth ($1,264).
- **Plasmid price table:** add {Illinois core Sanger $6.70, ready-to-load $3.70, SCAN-02}; {MGH CCIB for-profit rapid nanopore plasmid $15.88 (conflicting $23.85 snippet), SCAN-03}.

## 2026-11-27

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | marketSignals (competitor health) / segments[core].scores.compete.note | PacBio: 35 Vega placements, guidance cut, "academic capital constraints" (11-14, AI summary) | Replace with primary figures: "PacBio Q3 2026: revenue $40.6M; 15 Revio, 35 Vega; Revio pull-through ~$204k (from ~$236k); FY2026 guidance $155–160M (from $155–165M); cash $199.4M." Drop the "academic capital constraints" clause unless another source supports it. | SCAN-20261127-01 (R18) | high (full read of the release) |
| 2 | plasmid price table / segments[biopharma] channel note | MGH for-profit $15.88 flagged with conflicting $23.85 snippet (11-26 item 3) | Confirm $15.88 for-profit rapid plasmid/amplicon; drop the $23.85 flag (not on the for-profit rate card). Add MGH ladder: $9.99 MGB / $14.39 external academic (R72) / $15.88 for-profit. | SCAN-20261127-02 | high (full read) |
| 3 | nextPins (plasmid → AAV) | MGH launch sequence plasmid 2022 → AAV 2025 (11-25 item 2) | Add price point: "MGH sells AAV genome sequencing at $278.25 per sample to for-profit customers, full-length amplicon $47.70." | SCAN-20261127-02 | high (full read; one core) |
| 4 | segments[core].gaps (vendor content mix) / positioning | ONT marketing skips cores (11-18 to 11-25) | Add: "ONT sells construct QC direct to biopharma (Basel 'What You're Missing Matters' day on plasmid/AAV/mRNA QC, Nov 10) and pitches benchtop PromethION 2 Integrated to small and translational labs (sponsored The Scientist piece). Neither routes through cores." | SCAN-20261127-03, -05 | medium (event snippet-only; sponsored piece full read) |
| 5 | segments[methyl].scores.compete.note | Illumina 5-Base price listed as an open gap | Add: "UCLA TCGB lists Illumina 5-Base library prep at $144.61 per sample (prep only)." | SCAN-20261127-06 | low (snippet-only, undated) |
| 6 | plasmid price table / core-adoption timeline | (current list) | Add {Université de Sherbrooke RNomics, plasmid sequencing CAD $15 (UdS rate), platform unverified, snippet-only}. | SCAN-20261127-04 | low (snippet-only) |
| 7 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-26 | Re-confirmed 2026-11-27: still 44, unchanged (seventh check). | SCAN-20261127-07 | high |

**Status note:** item 1 supersedes the "academic capital constraints" wording in 11-14's PacBio item (SCAN-20261114-02) and refines the guidance figures; the Vega placement count (35) stands. Item 2 resolves the open flag in 11-26 item 3.

### Proposed content blocks (data, not code)

- **Plasmid price table:** add {MGH CCIB for-profit rapid plasmid/amplicon $15.88, SCAN-02}; {Sherbrooke RNomics CAD $15, snippet-only, SCAN-04}.
- **Core service ladder (MGH, for-profit):** {plasmid/amplicon $15.88; full-length amplicon $47.70; AAV genome $278.25; SCAN-02}, shown next to the MGH launch years (2022 / 2026 / 2025).
- **Competitor health row:** {PacBio Q3 2026: Revio 15, Vega 35, Revio pull-through ~$204k vs ~$236k, guidance $155–160M, SCAN-01}.

## 2026-11-28

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note | Qualifier: core Sanger ($3.70–6.70) still beats $15 mail-in for single-primer checks (11-24 to 11-26) | Hold, then add if confirmed: "Mail-in nanopore amplicon checks now reach about $5 a sample with overnight turnaround (Quintara AmpValue, Apr 2026), so the core's price edge on amplicon checks is gone; it keeps only convenience and single-primer Sanger reads." | SCAN-20261128-01 | low (secondary write-up, no primary release) |
| 2 | serviceProviders.providers | Quintara: price unverified (11-18 gap) | Add {Quintara Biosciences: nanopore full-length amplicon "AmpValue" $4.99/sample, overnight, Boston/SF/LA/San Diego/Houston, Apr 2026, secondary source}; {Macrogen Europe: ONT whole-plasmid alongside Sanger, 20% bundle promo, no list price}. | SCAN-20261128-01, -06 | low–medium (one full read of a secondary site; one snippet) |
| 3 | segments[core].scores.compete.note | US cores sell ONT as a PacBio alternative (11-26 item 1: Northwestern, Illinois) | Add Salk: "Salk IGC (rates eff. July 2025) prices a PromethION flow cell at $2,850 vs a Revio SMRT Cell at $3,040 (external nonprofit) and offers no Sanger or plasmid line." | SCAN-20261128-02 | high on the facts (full read; rates 16 months old) |
| 4 | segments[biopharma].scores.whole.note / scope note | ONT sells construct QC direct to biopharma (11-27 item 4) | Add caution: "ONT's Basel QC day was described as covering GMP-aligned QC processes; the biopharma segment's whole product may be judged against GMP expectations, which this project's research-use scope excludes." | SCAN-20261128-03 | low (snippet-only; page 404) |
| 5 | plasmid price table (Guelph row) | Guelph $19.50 academic / $25 commercial | Verify; a snippet of the services page shows $22 commercial. Do not change until the page is read. | SCAN-20261128-04 | low (snippet-only) |
| 6 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-27 | Re-confirmed 2026-11-28: still 44, unchanged (eighth check). | SCAN-20261128-07 | high |

**Status note:** nothing earlier is superseded. Item 1 would qualify the 11-24/11-26 "core Sanger still cheap" items only if Quintara's price is confirmed from a primary source. Item 3 extends 11-26 item 1. Item 4 extends 11-27 item 4.

### Proposed content blocks (data, not code)

- **Core recharge table:** add {Salk IGC eff. 2025-07-01, external nonprofit/for-profit: ONT GridION flow cell $1,710 / $2,138; PromethION flow cell $2,850 / $3,563; Revio SMRT Cell $3,040 / $3,800; no Sanger, SCAN-02}; {UCLA TCGB ONT DNA library prep $216.15 external eff. 2026-07-01, snippet}; {Iowa ONT rapid prep $220 (1 sample) / $45 per sample (2–24) eff. 2026-03-01, snippet, SCAN-05}.
- **Amplicon/plasmid price table:** add {Quintara AmpValue nanopore amplicon $4.99, overnight, secondary source, SCAN-01}.

## 2026-11-29

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note | Qualifier: core Sanger ($3.70–6.70) beats $15 mail-in for single-primer checks; 11-28 item 1 held pending a primary source | Add: "Mail-in nanopore amplicon checks now cost $4.99 with overnight turnaround (Quintara AmpValue, Apr 2026), so cores lose their price edge on amplicon checks. Whole-plasmid mail-in is still about $15, where core prices ($15–25) match it." | SCAN-20261129-01 | medium (primary release, full read; vendor claim; sites offering it unclear) |
| 2 | serviceProviders.providers (Quintara) | 11-28 item 2: AmpValue $4.99, secondary source | Replace the source with Quintara's release (PR Newswire, Apr 16, 2026) and add the qualifier "linear amplicons only; plasmids not mentioned; platform not named". | SCAN-20261129-01 | high (on what the release says) |
| 3 | plasmid price table (Guelph row) | $19.50 academic / $25 commercial; 11-28 item 5 flagged a $22 snippet | Keep $25 (confirmed on both Guelph pages); add "$17 each for 48+ batched; next-day; currency presumably CAD, undated". | SCAN-20261129-02 | high (full read of both pages) |
| 4 | core-adoption timeline / plasmid price table | (current list) | Add {CHU de Québec–Université Laval: ONT whole-plasmid $20, runs every 1–2 weeks, 1–2 week turnaround, EPI2ME clone-validation report, Sanger kept, launched ~late 2025}. | SCAN-20261129-03 | high on facts (full read); launch date inferred |
| 5 | segments[core].gaps | Whole-product gaps list | Add: "Turnaround depends on core volume: a low-volume core batches runs (Laval: every 1–2 weeks), so it can match mail-in on price but not on speed." | SCAN-20261129-03, -02 | medium (two cores) |
| 6 | core-adoption timeline (Sanger exits) | NC State, UC Davis, Michigan exits | Add {Tufts University Core Facility: Sanger shut down, page updated June 9, 2026; no nanopore line shown}. Optional, low: {UCSF Genomics Core: Sanger reportedly discontinued, third-party listing, verify}. | SCAN-20261129-04, -05 | high (Tufts, full read) / low (UCSF) |
| 7 | positioning / segments[core].gaps (ONT partner model) | ONT marketing goes around cores (11-27 item 4) | Add: "In November investor talks ONT called its plan partner-led, partnering where others bring validation, regulatory or market access, and said it will own research workflows itself. Named partners: Lonza, MyOme/Natera, a diagnostics licensee. No core or service provider was named." | SCAN-20261129-06, -07 | medium (one full read, one partial and likely AI-assisted) |
| 8 | segments[biopharma].scores.whole.note / marketSignals | Biopharma QC pitch (11-27, 11-28) | Add: "ONT puts biopharma at about 8% of revenue, prices QC tests at about $1,000–2,000, and says biopharma could be its largest segment by 2030." | SCAN-20261129-06 | low (partial read of an AI-assisted transcript summary; verify against an RNS or results deck) |
| 9 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-28 | Re-confirmed 2026-11-29: still 44, unchanged (ninth check). | SCAN-20261129-08 | high |

**Status note:** item 1 supersedes 11-28 item 1 (now backed by a primary source, and narrowed to amplicons). Item 2 supersedes 11-28 item 2's Quintara source. Item 3 resolves 11-28 item 5 (no change to the Guelph price; drop the $22 flag). Items 7–8 extend 11-27 item 4 and 11-28 item 4.

### Proposed content blocks (data, not code)

- **Mail-in vs core price ladder:** {amplicon: Quintara nanopore $4.99 overnight (SCAN-01) vs core Sanger $3.70–6.70}; {whole plasmid: Eurofins/Plasmidsaurus ~$15, 1–2 days vs Guelph $19.50/$25 next-day ($17 at 48+), Laval $20 at 1–2 weeks, MGH $9.99–15.88}.
- **Sanger exits row:** add {Tufts, June 2026, no nanopore replacement, SCAN-04}.

## 2026-11-30

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note / core-adoption timeline | Sanger exits row (NC State, UC Davis, Michigan, Tufts) | Add a "cores that skip long-read and plasmid work" row: "UT Austin GSAF (rates eff. July 2026) sells Illumina, single-cell and spatial services to internal users only, with no ONT, PacBio or Sanger line." Use as a counterexample: not every large core wants routine construct work back. | SCAN-20261130-01 | medium (full read of one page; a second GSAF page did not load) |
| 2 | segments[core].gaps (turnaround bar) | 11-29 item 5: low-volume cores batch runs, can't match mail-in speed | Extend: "The mail-in bar is same-day: Eurofins claims over 90% of plasmid results by 5 pm ET on the day of receipt (vendor claim, via its Blue Heron storefront)." | SCAN-20261130-02 | medium (full read; vendor claim, not measured) |
| 3 | serviceProviders.providers (Eurofins) | Eurofins $15 / $30 / $60, 1–2 business days (R10, R64) | Add: "Sells through a second storefront (Blue Heron Biotech) and prepaid 'Nanocoins' (1 / 2 / 4 per tier); advertises a free-plasmid trial. Not in ONT's provider directory." | SCAN-20261130-02, -03, -04 | medium (one full read, one partial; promo terms not read) |
| 4 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-29 | Re-confirmed 2026-11-30: still 44, unchanged (tenth check). | SCAN-20261130-04 | high |

**Status note:** nothing earlier is superseded. Item 1 extends 11-29 item 6; item 2 extends 11-29 item 5. Item 3 partly answers the open "Eurofins tier prices" gap for the US site (tiers match R64; EU per-tier euro prices are still open).

### Proposed content blocks (data, not code)

- **Core landscape row "Cores without ONT or Sanger":** {UT Austin GSAF, rates eff. 2026-07-01, internal-only Illumina/single-cell/spatial, SCAN-01}.
- **Turnaround ladder:** {Eurofins mail-in: >90% same day by 5 pm ET (vendor claim, SCAN-02)} → {Guelph / MGH core: next day} → {Laval core: 1–2 weeks (SCAN-20261129-03)}.

## 2026-12-01

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | serviceProviders.providers[Angstrom Innovation].price / .services | "Not checked; same-day drop-box pickup" / "Nanopore DNA, microbial" | price: "Whole plasmid and amplicon from $7; no-miniprep culture $15; bacterial genome from $75; results by 8 am next day (vendor page, © 2026)". services: "Whole plasmid, amplicon, bacterial and yeast genomes, microbial detection; drop box Bay Area and San Diego, mail-in elsewhere". | SCAN-20261201-01 | high on what the page lists (full read); "from" conditions unknown |
| 2 | plasmid price table / segments[core].scores.reason.note | Mail-in whole plasmid ~$15 (Eurofins, Plasmidsaurus); core near parity (11-29) | Add a low anchor: "Cheapest ONT-listed US mail-in: $7 (Angstrom). Cores at $15.88–25 are 2–3× the floor, so core price parity holds only against the $15 tier." | SCAN-20261201-01; SCAN-20261129-02, -03 | medium (vendor claim, "from" price) |
| 3 | segments[small] ownership note ("Owning loses to per-sample outsourcing at low volume; a MinION starter kit and flow cells only pay off at steady volume") | as quoted | Add a counterpoint: "A Sept 2026 preprint (PICARD-seq) describes a same-day in-house MinION workflow for pooled plasmids, aimed at individual labs; its claimed per-sample cost is a few US dollars (unverified, excludes labour)." Don't change the score until the full text is verified. | SCAN-20261201-02 | low (partial read; cost from summary; preprint) |
| 4 | serviceProviders.providers (Eurofins) | 11-30 item 3: "advertises a free-plasmid trial" | Specify: "$30 one-time promo code ('2 free plasmids') open to every customer; no end date shown." | SCAN-20261201-03 | medium (terms from model summary of page) |
| 5 | serviceProviders.providers (Microsynth) | (in directory list; no service detail) | Add: "Full PlasmidSeq accepts E. coli liquid cultures without miniprep from Oct 5, 2026." | SCAN-20261201-05 | medium (newsletter landing page; no price) |
| 6 | segments[methyl] evidence (accuracy doubt from interview I1) | Interviewee doubts methylation accuracy | Add an independent counterweight: "MethylBench (Saarland/Tübingen preprint, 2026) found ONT concordant with short-read methods once coverage is filtered, though it needs higher, more uniform coverage; authors favour ONT for phasing/multimodal work, not genome-wide discovery." Keep the next-pin order unchanged. | SCAN-20261201-04 | low–medium (abstract only; preprint) |
| 7 | serviceProviders.directory | 44 listings, re-confirmed 2026-11-30 | Re-confirmed 2026-12-01: still 44, unchanged (eleventh check). | SCAN-20261201-06 | high |

**Status note:** item 2 qualifies 11-29's claim that "the core's whole-plasmid price parity holds" (parity holds against $15 providers only, not the $7 floor). Item 4 refines 11-30 item 3. Nothing else is superseded.

### Proposed content blocks (data, not code)

- **Mail-in vs core price ladder (update of 11-29 block):** {whole plasmid: Angstrom $7 next-morning (SCAN-01) → Eurofins/Plasmidsaurus ~$15 → MGH $15.88 for-profit → Laval $20 (1–2 wk) → Guelph $19.50/$25}; add an "in-house MinION (PICARD-seq preprint, claimed, unverified)" marker below the ladder.
- **No-miniprep options row:** {Angstrom CulturePrep $15; Microsynth culture submission from Oct 2026; Plasmidsaurus ZeroPrep (price not checked)}. That's an augmented-product feature no core page in the register offers.

## 2026-12-02

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | marketSignals (new entry) | (none on DZNE) | "Dec 2, 2026: DZNE picked ONT for a 25,000-genome neurodegeneration study (structural variants, repeats, DNA modifications incl. 5hmC) after weighing PacBio. A contested long-read win in research, at institute scale." | SCAN-20261202-01, -02 | high on the announcement (full read); medium on "contested" (GenomeWeb snippet) |
| 2 | segments[methyl].scores.compete.note / references | Methylation is an add-on after interview I1's accuracy doubt (V071) | Add as a reference, not a score change: "Large research programmes now buy ONT partly for modifications in the same run (DZNE, Dec 2026). This is an institute flagship, not proof that pragmatist methylation labs will switch." Keep methylation as next-pin #2. | SCAN-20261202-01, -05; SCAN-20261201-04 | medium |
| 3 | segments[biopharma].scores.reason.note | (construct/AAV verification) | Add: "A May 2026 NEJM case of AAV integration in a tumour, with authors calling for multiple integration-detection methods, raises the stakes for research-stage vector characterisation. One case; platform not named; post-dosing analysis is out of scope." | SCAN-20261202-06 | medium (release full read; paper not read) |
| 4 | recommendation.call (risk note) or segments[core].partners note | "ONT should bring US cores that already run its platform into its service-provider programme" | Add a risk: "ONT's newsroom since October features only population-scale programmes (DZNE, NIRBA), not providers, cores or construct QC, so the provider-programme push for US cores is our proposal, not a visible ONT priority." | SCAN-20261202-03, -04; SCAN-20261202-10 | medium (emphasis inferred from four releases) |
| 5 | segments[core].scores.target.note; marketSignals (NIH funding) | 11-14 item 5: FY27 request proposes NIH cuts; CR to Dec 11 | Update: "As of Dec 1, no stopgap agreed for Dec 11. A Senate FY27 Labor-HHS draft (Nov 16) reportedly adds ~$274M for NIH but caps upfront multi-year funding (snippet)." Replace after Dec 11 with the outcome. | SCAN-20261202-07a, -07b | medium (Fortune full) / low (Senate draft snippet-only) |
| 6 | segments[small] ownership note / gaps | 12-01 item 3 (PICARD-seq counterpoint) | Add "R2C2/Chopper (bioRxiv 2025) is a second published in-house plasmid workflow" as supporting context only. | SCAN-20261202-11 | low (snippet-only) |
| 7 | serviceProviders.providers[Plasmidsaurus] | ZeroPrep listed as separate service | Re-confirmed 2026-12-02: $15/$30/$60 tiers, ZeroPrep culture $20, "1,300+" drop boxes. | SCAN-20261202-08 | high |
| 8 | serviceProviders.directory | 44 listings, re-confirmed 2026-12-01 | Re-confirmed 2026-12-02: still 44 (twelfth check). | SCAN-20261202-10 | high |

**Status note:** nothing earlier is superseded. Item 5 updates 11-14 item 5 (still pending the Dec 11 outcome). Item 6 supports 12-01 item 3. Item 2 pairs with 12-01 item 6 (MethylBench) as a second counterweight to the I1 methylation doubt.

### Proposed content blocks (data, not code)

- **"Where ONT is winning now" strip (marketSignals):** {DZNE 25,000 genomes, Dec 2 2026, research, beat PacBio for the bid (SCAN-01/02)}; {NIRBA 2,200 direct-RNA samples, Nov 30 2026 (SCAN-03)}. Caption: flagships in population-scale research; none are cores or plasmid users.

## 2026-12-03

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note / core-adoption timeline (Sanger exits row) | Sanger exits (NC State, UC Davis, Michigan, Tufts…); 11-30 "cores that skip long-read and plasmid work" row | Add a third pattern, "core as broker": "NYU Biology GenCore outsources Sanger to GENEWIZ ('primary and sole provider') and offers whole-plasmid sequencing only through a Plasmidsaurus drop box, paid by card or university PO (iBuy)." Treat as kill-criterion evidence (cores outsource rather than produce). | SCAN-20261203-01, -02 | high on what the pages say (full reads); one core |
| 2 | serviceProviders (role note) / STRATEGY.serviceProviders | Providers = ONT's won customer, its channel and a rival to cores (V065) | Add: "Some cores already act as the providers' channel: they host drop boxes and set the provider up as a vendor on the university purchasing system (NYU: Plasmidsaurus listed as 'SNPsaurus' in iBuy)." | SCAN-20261203-01 | medium (one example) |
| 3 | recommendation.call (alternative framing) or segments[core].alternative | Core facilities as the beachhead that wins back plasmid/Sanger volume with in-house ONT | Consider a variant for the team to weigh: "Cores may be the *whole-product integrator* (drop-off, billing, local support) rather than the sequencer; ONT wins either way when the provider runs ONT." Do not change scores on one example; look for more cores hosting provider drop boxes. | SCAN-20261203-01, -02; SCAN-20261130-01 | low–medium |
| 4 | core Sanger price anchor (plasmid price table) | Core Sanger ~$3.70–6.70 per reaction | Add UAB: "$6 internal / $7 external per reaction, $408/$475 per plate, 1–2 days; no whole-plasmid service (© 2026)." | SCAN-20261203-03 | high (full read) |
| 5 | core long-read price table | Salk PromethION flow cell $2,850 (external nonprofit) | Add UGA GGBC: "MinION $1,020 / $1,204 / $1,275; PromethION $1,410 / $1,663 / $1,762 per flow cell (UGA / non-UGA / commercial), library prep on inquiry." | SCAN-20261203-04 | high (full read) |
| 6 | segments[core].scores.target.note; marketSignals (NIH funding) | 12-02 item 5: no stopgap agreed as of Dec 1 | Update: "Dec 3: Senate cloture filed on H.R.2913 as the CR vehicle; talks aim to extend into 2027 (end date not confirmed)." Replace after Dec 11 with the outcome. | SCAN-20261203-06a, -06b | medium (floor log full; end date snippet-only) |
| 7 | serviceProviders.directory | 44 listings, re-confirmed 2026-12-02 | Re-confirmed 2026-12-03: still 44 (thirteenth check). | SCAN-20261203-07 | high |

**Status note:** item 6 updates 12-02 item 5. Item 1 extends 11-30 item 1. Nothing earlier is superseded.

### Proposed content blocks (data, not code)

- **"Three things cores do with routine sequencing" strip:** {produce in-house on ONT: Guelph, Laval, MGH (existing rows)}; {keep Sanger: UAB $6–7/reaction (SCAN-03)}; {broker to mail-in providers: NYU GenCore → GENEWIZ for Sanger, Plasmidsaurus drop box for plasmids (SCAN-01/02)}. Caption: only the first makes the core ONT's direct customer; the third still feeds ONT via the provider.

## 2026-12-04

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[core].scores.reason.note (pricing sentence) | "Busy cores match mail-in on plasmids (MGH $14.39, Fred Hutch $15)…" | Add a caveat: "Parity isn't universal. Some universities charge the F&A-loaded rate to users on federal grants (Utah: 54%), so in-house plasmids can cost about twice mail-in ($30.80 vs $15) for the labs that drive demand." | SCAN-20261204-01, -03 | medium on the rate rule (full read); low on the $30.80 price (snippet-only, table 404) |
| 2 | segments[core].gaps (whole product) | Accuracy users can compare, flow-cell reliability, documented error profiles (V071) | Add a gap: "A guaranteed run schedule. Cores that wait for a full batch (Utah: 20 samples; ANU: weekly) can't promise next-day results." | SCAN-20261204-02 | medium (one page, dated 2024) |
| 3 | core-response insight (strategy.js: "Cores answer the Sanger decline three ways…") | Drop box (Warwick, Iowa) / weekly batch (ANU) / mail-in speed (MGH, Dartmouth) | Add NYU (12-03) to the drop-box group and Utah (batch of 20) to the batch group. The categories don't change. | SCAN-20261203-01; SCAN-20261204-02 | high (full reads) |
| 4 | serviceProviders (channel note) / segments[small] turnaround | Mail-in "under one day" | Add: "Some campus drop boxes are collected only weekly (Rochester, Cornell and Iowa on Thursdays), so the bench-to-result time there can be up to a week. NYU's box is collected every weekday." Use as context only until the Rochester and Cornell pages are read. | SCAN-20261204-04; R46 | low–medium (Rochester and Cornell snippet-only; Iowa confirmed) |
| 5 | segments[core] adoption list / core long-read table | (Utah absent) | Add Utah HSC: "Kept Sanger (3730xl), recently added an ONT P2 Solo, in-house full-plasmid service since Mar 2024; not in ONT's provider directory." | SCAN-20261204-01, -02, -05 | high on what the pages say; P2 Solo arrival date unknown |
| 6 | segments[core].scores.target.note; marketSignals (NIH funding) | 12-03 item 6: cloture filed on H.R.2913 | Update: "Procedural vote reported for the week of Dec 7; end date still unconfirmed." Replace after Dec 11 with the outcome. | SCAN-20261204-07 | low (aggregator snippet) |
| 7 | serviceProviders.directory | 44 listings, re-confirmed 2026-12-03 | Re-confirmed 2026-12-04: still 44 (fourteenth check). | SCAN-20261204-05 | high |

**Status note:** item 6 updates 12-03 item 6. Item 3 **revises 12-03 items 1–3**. "Core as broker" was presented there as a new third pattern, but V071 already has it as the drop-box group (Warwick, Iowa). Treat 12-03 item 1 as adding NYU to that group, not as a new category. 12-03 item 2 (the iBuy/PO detail) and item 3 (the low-confidence alternative framing) stand. Item 1 qualifies the 11-29 and 12-01 price-parity notes for US cores with F&A-loaded recharge.

### Proposed content blocks (data, not code)

- **"Who actually pays what" row for the plasmid price ladder:** {Utah HSC internal funds $20.00; external or federal funds $30.80 (+54% F&A; snippet, verify)} next to {Plasmidsaurus $15; MGH for-profit $15.88; Angstrom from $7}. Caption: a core's list price can hide a second, higher rate for grant-funded users.
- **Turnaround reality strip:** {Mail-in at NYU: daily weekday pickup → ~1 day}; {mail-in at Rochester, Cornell, Iowa: weekly Thursday pickup → up to ~1 week}; {core batch of 20 (Utah) → variable}; {core at mail-in speed (MGH) → next day}.

## 2026-12-05

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | segments[small] (counterexample note) / segments[small].scores.reason.note | Mail-in services (Plasmidsaurus, $15, ~1 day) already do the job | Add: "Some small labs can get plasmids sequenced free: GetGenome (UK charity) with Full Circle Labs runs free whole-plasmid sequencing in ~100 countries, sponsored by Plasmidsaurus and Genewiz (Jul 2026)." This strengthens the counterexample. It doesn't change the score. | SCAN-20261205-01 | medium (full read; capacity and US eligibility unknown) |
| 2 | core-response insight (drop-box/broker group) / segments[core] Sanger-exit list | Drop box: Warwick, Iowa (+ NYU, 12-04 item 3) | Add UMN: "Sanger outsourced since July 2022 to ACGT, Azenta and Eurofins; users hold their own vendor accounts; ~20 campus drop-off boxes." The category doesn't change. | SCAN-20261205-02 | high (full read) |
| 3 | segments[core] adoption list / segments[core].gaps | Cores with ONT are treated as possible in-house plasmid producers | Add a caution: "Owning ONT ≠ selling a plasmid service. UMN's PromethION 2 Solo is self-service only (bring your own reagents) and isn't listed for plasmid sequencing." Consider separating "ONT instrument on site" from "ONT-based service offered" in the adoption list. | SCAN-20261205-03 | high on the page; one core |
| 4 | serviceProviders.providers[Source Genomics] | Plasmid, methylation WGS, RNA, microbial; quote only (R67) | Add the plasmid detail: "Nanopore30/150/300 tiers (up to 300 kb), ~12 h from receipt, 96-plex, RCA from overnight culture; methylation in the same run (vendor claim); quote only." Cite as a new source alongside R67. | SCAN-20261205-04 | high on the page (vendor claim) |
| 5 | serviceProviders (Plasmidsaurus reach) | Plasmidsaurus: $15, ~1 day, campus drop boxes | Add, labelled as a vendor claim: "Claims 1,000+ drop-off locations and 70,000+ scientists (undated landing page, © 2025)." | SCAN-20261205-05 | low–medium (vendor marketing, undated) |
| 6 | segments[core].scores.target.note; marketSignals (NIH funding) | 12-04 item 6: procedural vote reported for the week of Dec 7 | Update: "As of Dec 4, no deal yet; a ~1-week stopgap and an NDAA attachment were being discussed." Replace after Dec 11 with the outcome. | SCAN-20261205-07a, -07b | low (snippets only) |
| 7 | serviceProviders.directory | 44 listings, re-confirmed 2026-12-04 | Re-confirmed 2026-12-05: still 44 (fifteenth check). | SCAN-20261205-06 | high |

**Status note:** item 6 updates 12-04 item 6. Item 2 extends 12-04 item 3. Item 3 qualifies the 12-04 item 5 Utah entry and earlier adoption rows: record whether each core sells a plasmid *service*, not just whether it owns ONT. Nothing earlier is superseded.

### Proposed content blocks (data, not code)

- **"Plasmid price ladder" floor row:** {Free: GetGenome / Full Circle Labs programme, sponsored by Plasmidsaurus and Genewiz (SCAN-01)} under {Angstrom from $7; Plasmidsaurus and Eurofins $15; MGH $14.39–23.85; Utah $20 / $30.80 (snippet)}. Caption: price alone can't be a core's reason to buy for small labs.
- **Core role split:** columns {produces plasmid results on ONT: Guelph, MGH, Dartmouth, Utah}, {owns ONT, self-service only: UMN P2 Solo}, {brokers to mail-in: NYU, Warwick, Iowa, UMN for Sanger}.

## 2026-12-06

| # | Field path | Current value (short) | Proposed value | Supporting scan IDs | Confidence |
|---|---|---|---|---|---|
| 1 | serviceProviders.providers[GENEWIZ] | Colony/Plasmid/PCR-EZ on ONT, same day or next morning, six labs; no list price (R66) | Add: "Colony-EZ $19.99 and Colony-EZ Plus $24.99 per sample (from colony or culture, no miniprep); Plasmid-EZ unpriced, varies with volume and institutional discounts (FAQ, read Dec 6, 2026)." | SCAN-20261206-01 | high on the page (vendor list price; discounts unknown) |
| 2 | Plasmid price ladder (content block) / segments[core].scores.reason.note | Plasmidsaurus $15; MGH $14.39–23.85; Utah $20/$30.80 (snippet); Angstrom from $7; free programme (12-05) | Add a GENEWIZ row: "$19.99 from a colony (no miniprep)". Caption: several well-distributed mail-in rivals sit at or below many core prices, not just Plasmidsaurus. | SCAN-20261206-01 | medium |
| 3 | serviceProviders.directory (note) | Directory = 44 listings; opt-in (R63 limit) | Add: "GENEWIZ advertises ONT-based services (PCR-EZ Max on native barcoding) but isn't listed; treat the directory as a floor, not a census of ONT channels." Also re-check R66 on the service page, since today's FAQ names no platform for Plasmid-EZ. | SCAN-20261206-02, -04; R66 | medium |
| 4 | Core long-read recharge table (content block) | Dartmouth PromethION $1,264 internal (incl. sequencing); Northwestern FY27 | Add: "UConn CGI: PromethION DNA flow cell $895 each (consumable resale, effective Jul 2025; user category unstated)." Use it to show consumable cost vs full-service core rate. | SCAN-20261206-03 | medium (one catalogue, category unknown) |
| 5 | segments[core].scores.target.note; marketSignals (NIH funding) | 12-05 item 6: no deal as of Dec 4; ~1-week stopgap discussed | Update: "Text expected the weekend of Dec 6, using a Ukraine bill as the vehicle; a grants-software firm's forecast (Nov 22) rates a CR to March as most likely, with NIH non-competing awards possibly below NoA meanwhile." Replace after Dec 11 with the outcome. | SCAN-20261206-06, -07 | low (forecast plus snippet) |
| 6 | serviceProviders.directory | 44 listings, re-confirmed 2026-12-05 | Re-confirmed 2026-12-06: still 44 (sixteenth check). | SCAN-20261206-04 | high |

**Status note:** item 5 updates 12-05 item 6. Item 1 refines R66's "no prices". Nothing earlier is superseded.
