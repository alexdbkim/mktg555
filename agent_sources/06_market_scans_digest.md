# 06. Market scan digest: Nov 14–18, 2026

**Purpose for the agent:** what changed in the market after the original source pack (Nov 4), condensed from five daily scans. Full findings, URLs and confidence levels are in `research_scans/YYYY-MM-DD.md`; proposed map changes and their applied/skipped status are in `research_scans/CANDIDATE_UPDATES.md`. Map source numbers (R#) refer to `V067/assets/strategy.js`.

**Labels:** Fact, Vendor claim, Independent view, Customer voice, Inference (as in files 01–05). "Spot-checked" means the page was re-fetched by hand on Nov 18. "Snippet-only" means only a search result was seen.

## 1. How cores respond when Sanger declines

Sanger exits continue, but they aren't the same thing as nanopore adoption. Cores respond in four ways:

| Response | Examples | Evidence |
|---|---|---|
| **Refer users to outside Sanger vendors** | NC State GSL (Feb 2026): cited cheaper outside providers, referred users to Eton and GENEWIZ | Fact, fetched (R12) |
| **Host a mail-in drop box instead of sequencing** | Warwick (Plasmidsaurus PO + daily drop box; page from 2024); Iowa IIHG (weekly drop box, beside its own ONT service) | Fact, spot-checked (R45, R46) |
| **Run ONT in-house, batched weekly** | ANU JCSMR: AUD $30, samples in Wednesday, results Monday | Fact, spot-checked (R48) |
| **Run ONT in-house at mail-in speed** | MGH CCIB: usually next business day, up to 25 kb, Sanger still listed. Dartmouth GSR: 1–2 days, ONT-only core. Guelph: next day, $19.50 academic | Fact, spot-checked (R47, R50, R3) |

**Inference:** only the last group looks like a beachhead customer. Volume, which lets a core run often enough to match mail-in speed, may be the condition that qualifies a core.

Other closures: OHSU Vollum Sanger core (June 2025, snippet); Edinburgh Genomics folded into a single university core (Jan 2026, snippet only).

## 2. Price to beat

| Provider | Price | Turnaround | Status |
|---|---|---|---|
| Eurofins (mail-in, ONT) | $15 (2.5–25 kb) | 1 business day | Vendor claim, fetched |
| Plasmidsaurus (mail-in, ONT) | $15 (<25 kb) | Under 1 day (claim) | Vendor claim, fetched Nov 18 |
| Novogene PlasmidGo (UK, ONT) | £12 | 1 day | Vendor claim, spot-checked |
| GenScript (ONT) | $15–$60 | 2 business days | Vendor claim, fetched |
| MGH CCIB core | $14.39 external academic ($9.99 MGB members) | Usually next business day | Fact, spot-checked Nov 18 |
| Fred Hutch Genomics core (Seattle) | $15 internal / $26.35 external | Not captured | Fact, spot-checked Nov 18 |
| Guelph core | $19.50 academic / $25 commercial | Next day | Fact |
| ANU core | AUD $30 | Weekly | Fact, spot-checked |
| Sanger read (contrast) | $3.50–$5 per read (GENEWIZ bulk; UTHSC core $5) | n/a | Fact / vendor claim |

**Update, Nov 18:** high-volume cores now price at or below mail-in (MGH, Fred Hutch). Price parity is achievable at volume; the gap for low-volume cores (ANU, Guelph) remains.

Unverified listings below $15 (Quintara $2.99, GenScript $10 for ≤5 kb, Bakar Labs $5) were not confirmed on vendor sites. **Don't rely on them.**

## 3. What a core service must match (Levitt: expected product)

Plasmidsaurus's technical document (v1.2, Sept 22, 2026; spot-checked) sets the benchmark:
- Plasmids up to 300 kb.
- GenBank, AB1 chromatogram, FASTA and per-base data, plus an *E. coli* contamination estimate.
- Colony and culture input via a separate ZeroPrep service. The standard service takes purified DNA.

MGH accepts purified DNA only, up to 25 kb. Dartmouth returns FASTA, GenBank and an HTML summary. A core that misses these outputs doesn't meet the expected product, so its consultation and bundling advantages never get a hearing.

## 4. Competitors

- **PacBio Vega:**
  - Run price cut to $995 (Aug 2026).
  - Over 90% of Q3 2026 shipments went to new customers. Cash fell from $279.5M to $199.4M in nine months. (Fact, 8-K)
  - Added a 5hmC caller (Aug 2026, vendor claim via trade press). Native 5hmC is no longer ONT-only on benchtop long-read systems.
  - Cores adding long reads in 2026 sometimes pick Vega instead of ONT. Emory lists Vega only (spot-checked). Miami University uses it self-service.
- **Roche AXELIOS:** $750k list price, about 100 research placements targeted in year one. Its first buyers are large genome centres, and Roche is steering toward clinical use. Not yet a mid-size core competitor. (Independent news, snippet for the clinic point)
- **MGI CycloneSEQ:** ONT won a preliminary injunction blocking it in 8 European territories (Sept 2026). This doesn't apply in the US or Asia, and a permanent-injunction trial is set for Oct 2027.
- **Illumina 5-base and Ultima's falling short-read costs:** these contest methylation uniqueness and price, not long-range or phased work.

## 5. ONT's own priorities

- **Jefferies talk (Nov 17, 2026):** ONT names research WGS with methylation as its research priority. Cores and plasmid work are not mentioned. (Vendor claim; the third-party transcript has wrong speaker names, so check the replay.)
- **ONT's document repository (Oct 19–Nov 12):** new protocols and app notes cover methylation WGS and biopharma, with nothing for core plasmid services. (Vendor content, first page only)
- **H1 2026:** Industrial growth, which includes plasmid service providers, slowed to 6.2%, from 27.2% in FY2025. (Fact)

**Inference:** if cores are the next pin, ONT would have to build their whole product (workflow, recharge template, mail-in parity), and nothing shows it is doing so yet. Framing the core as the place where methylation WGS gets delivered fits ONT's own priority better.

## 6. Funding environment

- **NIH stopgap:** NIH is on a continuing resolution at FY26 levels through Dec 11, 2026. Upward award adjustments wait for FY27 appropriations, and the House bill is roughly flat. (Fact, snippets)
- **Forward funding:** policy analysts say forward funding cut the number of new NIH awards in 2026 and expands in 2027. (Independent view)
- **Inference:** core capital purchases are likely slow this quarter. A first move that needs no new capital (reagent or service-programme terms) is safer.

## 7. What would weaken the core hypothesis

- More cores choosing Vega, or referring users out rather than running ONT.
- ONT continuing to put its whole-product effort into methylation WGS and biopharma, not core services.
- Mail-in prices falling further below core costs.
- Interviews showing that end-user labs, not core directors, choose the platform.

## Gaps still open

- **Who approves core instrument and service purchases, and how?** No source answers this. It's the interview's job.
- **Missing prices:** Dartmouth's plasmid price (cost calculator not checked); turnaround for Fred Hutch's plasmid service.
- **Core adoption rates:** how many US cores run an ONT plasmid service. Only examples are known, not prevalence.
