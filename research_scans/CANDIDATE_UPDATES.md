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
