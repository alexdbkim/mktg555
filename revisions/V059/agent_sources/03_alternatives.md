# Alternatives to owning ONT, by segment
Researched 2026-11-04 by a research subagent for the agent's source pack. Not yet human-verified.

Scope: research-use sequencing only. "Market alternative" = what the segment uses today. "Product alternative" = the competing technology a pragmatist would benchmark ONT against. Where a page was opened directly it is marked as such in the Sources table; anything taken only from a search-engine summary is flagged lower confidence.

## Summary matrix
| Alternative | Strongest at | Competes for which segment(s) | Source IDs |
|---|---|---|---|
| Illumina short-read (NovaSeq X, NextSeq) + 5-base, TruPath Genome | Installed base, high-throughput short-read, DRAGEN analysis; now adding methylation (5-base) and long-range info (TruPath) on existing hardware | Sequencing cores; methylation labs | ALT-1, ALT-2, ALT-3, ALT-4 |
| PacBio Revio / Vega (HiFi) | Per-read accuracy (99.9% HiFi claim) with native 5mC; benchtop Vega for smaller labs | Cores; AAV/vector QC; methylation labs | ALT-5, ALT-6, ALT-7 |
| Mail-in whole-plasmid services (Plasmidsaurus, Eurofins, GENEWIZ Plasmid-EZ) | ~$15/plasmid, ~1-day turnaround, no capital, no bioinformatics | Small labs doing plasmid checks; biopharma construct QC | ALT-8, ALT-9, ALT-10 |
| Long-read AAV genome services (Plasmidsaurus AAV, GENEWIZ) | Full-length vector genomes without owning an instrument | Biopharma AAV/vector teams | ALT-11, ALT-12 |
| Sanger | Cheapest single-insert check (~$2-15/reaction) | Small labs; routine construct checks | ALT-13, ALT-14 |
| Bisulfite / EM-seq (on short-read) | Concordance with the WGBS "gold standard", uniform coverage | Methylation/epigenetics labs | ALT-15, ALT-16 |
| Roche AXELIOS 1 (SBX) | Speed (same-day WGS claim), ~1,500 bp reads | Cores (future) | ALT-17 |
| Element AVITI / AVITI24 | Low-cost benchtop short-read | Cores; mid-size labs | ALT-18 |

## Alternative by alternative

**Illumina (incumbent, market alternative for most labs).**
- Illumina's share of sequencing instrument-plus-reagent revenue fell from about 84% (2021) to about 77% (2025). Over the same period long-read platforms combined rose from about 6% to just under 9% [Independent view: ALT-1]. That is one analyst's revenue-based estimate. Other share figures we saw (70-80%) came from low-quality pages and are excluded.
- **5-base solution** went commercial in October 2025. It converts methylated C to T so that one NovaSeq/NextSeq run yields both variant calls and methylation through DRAGEN, and more than 50 early testers were using it [Vendor claim: ALT-2].
- **TruPath Genome** (formerly "constellation mapped reads") launched in February 2026 at AGBT. It needs no library prep and adds long-range proximity information on NovaSeq X, aimed at phasing, structural variants and hard-to-map regions. Illumina claims 16 genomes/day and ~10 min hands-on [Vendor claim: ALT-3, ALT-4]. A $395 list price appeared only in a search summary of a Japanese page (low confidence).
- [Inference] Illumina is building "good-enough long-range + methylation" into hardware cores already own. That directly undercuts ONT's two research-use differentiators in cores and in methylation labs that already run NovaSeq.

**PacBio (direct long-read product alternative).**
- **Products:** Revio (high throughput) and Vega (benchtop). Vega launched at a $169,000 US list price [Fact: ALT-6, from a Q3 2024 release, a search-summary figure]. PacBio claims 99.9% HiFi accuracy, 90-95% Q30+ bases, up to 60 Gb/run, and methylation calling included [Vendor claim: ALT-6]. A secondary buyer's guide reports Vega at $189,000 from Oct 2026. That is unverified.
- **Pricing:** In Q2 2026 PacBio fully rolled out SPRQ-Nx chemistry at a $345 list price per human genome and announced enhanced methylation detection [Vendor claim: ALT-5].
- **Financial health:** Q2 2026 revenue was $39.0M, against $39.8M in Q2 2025. The company shipped 20 Revio and 26 Vega systems. GAAP net loss was $44.7M, cash was $236.9M (down from $279.5M at end-2025), and FY2026 guidance is $155-165M [Fact: ALT-5]. Search summaries also reported cash-flow breakeven now expected in 2028 and a restructuring (lower confidence for the breakeven date, which is not in the release text we read).
- **Vega customers:** About 65% of 2025 Vega placements went to customers new to PacBio [Vendor claim: ALT-7, search summary].
- **Methylation roadmap:** PacBio licensed CUHK methylation IP and plans 5hmC, hemi-methylated 5mC and 6mA calling via software updates [Vendor claim: ALT-7, search summary; shipping status unverified].
- [Inference] PacBio is the accuracy benchmark, especially for AAV and vector QC, but it is cash-constrained and flat on revenue. Pragmatists may hesitate over vendor viability, a point Moore says pragmatists weigh heavily.

**Mail-in whole-plasmid services (strongest market alternative for small labs).**
- **Plasmidsaurus:** $15 standard plasmid (<25 kb), $30 (25-125 kb), $60 (125-300 kb). Target turnaround is 1 day. It runs on Oxford Nanopore with Super Accurate basecalling and no PCR. It has expanded into amplicons, bacterial WGS, microbiome and RNA-seq [Vendor claim: ALT-8].
- **Eurofins:** Same price tiers ($15/$30/$60), ~1 business day, on Oxford Nanopore [Vendor claim: ALT-9]. The page is undated (2024 copyright).
- **GENEWIZ/Azenta Plasmid-EZ:** Nanopore-based, same price for all plasmids, as fast as next business day, and accepts colonies, culture or glycerol stock. No list price is posted; promos seen include $10/sample for switchers [Vendor claim: ALT-10].
- [Inference] The dominant small-lab alternative to owning ONT is **ONT itself, consumed as a service**. ONT already wins this demand without device sales. A "buy a MinION/Flongle" pitch competes against $15 and a FedEx label.
- **Academic cores are copying the service model.** The University of Guelph facility states it phased out Sanger in favor of long-read sequencing on a PromethION 24, and charges about $17-25 per plasmid with next-day turnaround [Fact: ALT-14]. The fee table is ambiguously labeled with an old year.
- GenomeWeb reported unease among academic cores about Plasmidsaurus expanding into RNA-seq [Independent view: ALT-19, headline only; paywalled, 403 on fetch].

**AAV / viral vector services.**
- **Plasmidsaurus AAV** (May 2025): full-length AAV genomes in 3 days from 1e11 vector genomes, enabled by Oxford Nanopore, with no second-strand synthesis [Vendor claim: ALT-11].
- **GENEWIZ** offers PacBio, ONT or Illumina for AAV. It claims PacBio has superior per-base accuracy, yet its own GridION-vs-Revio comparison found comparable trends [Vendor claim: ALT-12, search summary].
- [Inference] Biopharma vector teams can already get ONT data without owning ONT. When owning makes sense, PacBio HiFi is the accuracy-led product alternative.

**Sanger.**
- **Price:** Core facility Sanger costs about $2-5 per reaction for internal users and $8.56-14.99 for external commercial users (UChicago, July 2025 schedule) [Fact: ALT-13, search summary]. One reaction yields roughly 900-1,000 high-quality bases [Independent view: ALT-20, eLife, 2023-24, possibly stale on pricing].
- [Inference] For a single insert check Sanger is still cheapest. Whole-plasmid nanopore wins once more than one or two reactions would be needed.

**Bisulfite / EM-seq (methylation market alternative).**
- **Head-to-head evidence:** A 2025 comparison of WGBS, EPIC arrays, EM-seq and ONT found EM-seq most concordant with WGBS. ONT agreed less but captured some loci uniquely and worked in challenging regions [Independent view: ALT-15, search summary of PubMed abstract]. Other 2024 benchmarks disagree on ONT vs EM-seq, depending on coverage and sample.
- **Vendor positioning:** NEB says EM-seq v2 works from inputs as low as 100 pg, but, like bisulfite, does not distinguish 5mC from 5hmC [Vendor claim: ALT-16].
- [Inference] ONT's methylation pitch (native 5mC/5hmC, long-range phasing) has to beat an entrenched, cheap, short-read workflow that is now bundled by Illumina (5-base).

**Emerging: Roche AXELIOS 1 (SBX), Element.**
- **Roche AXELIOS 1** launched for research use on 29 June 2026. It claims same-day WGS and reads up to ~1,500 bp. Partners are Broad Clinical Labs, Hartwig, 10x Genomics and Google DeepVariant. Methylation is only "proof of principle", and no accuracy or cost figures are published [Vendor claim: ALT-17].
- **Element AVITI/AVITI24:** A University of Minnesota core reported AVITI costs per read down 33% versus FY2025 (Sept 2025) [Independent view: ALT-18, search summary].
- [Inference] Both compete for core-facility capital budgets, not for long-read-specific jobs.

## What this means for the beachhead decision
(Hypotheses for the team to test, not conclusions.)
- **H1:** Small plasmid-check labs are already "won" by ONT via services. Converting them to device owners fights a $15 / 1-day alternative and may be the wrong beachhead. Treat services companies as ONT's channel, not as competitors.
- **H2:** Biopharma AAV/vector QC is the segment where the whole product (validated workflow, QC report, accuracy evidence vs PacBio HiFi) matters most. ONT faces PacBio's accuracy claim there, but PacBio's weak finances could favor ONT on vendor-viability grounds.
- **H3:** Sequencing cores are the most contested segment. Illumina TruPath and 5-base now offer long-range and methylation data on NovaSeq X with "a software update and a few reagents", and Roche/Element are fighting for the same budgets.
- **H4:** For methylation labs, ONT's differentiation (native 5hmC, long-range haplotype methylation) is real but is benchmarked against EM-seq/WGBS concordance. ONT likely needs independent concordance data as part of its whole product.
- **H5:** Cores that switch from Sanger to in-house nanopore plasmid services (e.g., Guelph) may be a bridge: ONT sells devices to cores, and cores serve the small labs.

## Gaps and things we could not verify
- **Pricing:** No current Plasmidsaurus/Eurofins price outside their own pages, no GENEWIZ list price, and the Vega $189k price is unverified.
- **Illumina TruPath:** Price ($395) seen only in a search summary. No post-launch adoption data. The 5-base launch date conflicts with an Illumina roadmap page saying "1H 2026".
- **Market share:** No credible PacBio vs ONT share split found. ONT no longer reports the relevant revenue line separately, per ALT-1.
- **PacBio:** Cash-flow breakeven "2028" is from search summaries only. Shipping status of the CUHK methylation features is unknown.
- **Services and cores:** GenomeWeb article (ALT-19) content unread (paywall). No data on what share of mail-in services run ONT versus other platforms.
- **Primordium:** We did not find a current Primordium-type offering and did not research it.
- **Methylation and Roche:** No 2026 independent benchmark of ONT methylation vs Illumina 5-base. No independent AXELIOS performance data.

## Sources
| ID | Title | Publisher | Published | Accessed | Type | URL | Why the agent needs it (one line) |
|---|---|---|---|---|---|---|---|
| ALT-1 | The State of the DNA Sequencing Market: Incredibly Boring Excitement | SanDiegOmics (Shawn Baker) | 2026-06-01 | 2026-11-04 (opened) | Independent analysis | https://sandiegomics.com/the-state-of-the-dna-sequencing-market-incredibly-boring-excitement/ | Best available share estimate: Illumina ~77%, long-read ~9% |
| ALT-2 | Go big and go ome (ASHG 2025) | Illumina | 2025-10-21 | 2026-11-04 (opened) | Vendor | https://www.illumina.com/company/news-center/feature-articles/go-big-and-go-ome-ASHG-2025.html | 5-base launch; constellation roadmap on NovaSeq X |
| ALT-3 | Illumina launches TruPath Genome | Illumina | 2026-02-25 | 2026-11-04 (search summary) | Vendor | https://www.illumina.com/company/news-center/press-releases/press-release-details.html?newsid=7366 | Illumina's long-range answer to long reads |
| ALT-4 | Illumina launches TruPath Genome (PR Newswire copy) | Barchart | 2026-02 | 2026-11-04 (search summary) | Vendor (syndicated) | https://www.barchart.com/story/news/393734/illumina-launches-trupath-genome-setting-a-new-standard-in-genomic-insight | Early-access customers for TruPath |
| ALT-5 | PacBio Q2 2026 earnings release (8-K Ex. 99.1) | PacBio / SEC | 2026-08-05 | 2026-11-04 (opened) | Primary filing | https://www.sec.gov/Archives/edgar/data/0001299130/000129913026000117/exhibit991-earningsrelease.htm | PacBio revenue, cash, placements, $345 genome |
| ALT-6 | Vega specification sheet / Vega launch pricing | PacBio | 2024 (possibly stale) | 2026-11-04 (search summary) | Vendor | https://pacb.com/wp-content/uploads/Vega-specification-sheet.pdf | Vega accuracy/throughput/price claims |
| ALT-7 | PacBio 2025 quarterly results (Q1-Q4 coverage) | PacBio / MarketBeat | 2025-2026 | 2026-11-04 (search summary) | Vendor + transcript | https://www.marketbeat.com/earnings/reports/2026-2-12-pacific-biosciences-of-california-inc-stock/ | 2025 placements, Vega new-customer mix, methylation licensing |
| ALT-8 | Whole plasmid sequencing | Plasmidsaurus | undated (live 2026) | 2026-11-04 (opened) | Vendor | https://plasmidsaurus.com/plasmid | Price/turnaround of the leading ONT-based service |
| ALT-9 | $15 Whole Plasmid Sequencing | Eurofins Genomics | undated (c. 2024) | 2026-11-04 (opened) | Vendor | https://eurofinsgenomics.com/en/products/whole-plasmid-sequencing/whole-plasmid-sequencing/ | Price-matched second ONT-based service |
| ALT-10 | Plasmid-EZ Sequencing | GENEWIZ (Azenta) | undated | 2026-11-04 (opened) | Vendor | https://www.genewiz.com/public/services/whole-plasmid-sequencing/plasmid-ez-sequencing | Third major ONT-based plasmid service |
| ALT-11 | Plasmidsaurus launches fast, low-input AAV genome sequencing service | BioSpace (PR Newswire) | 2025-05-14 | 2026-11-04 (opened) | Vendor | https://www.biospace.com/press-releases/plasmidsaurus-launches-fast-low-input-aav-genome-sequencing-service-to-accelerate-gene-therapy-r-d | AAV QC available as ONT service |
| ALT-12 | AAV sequencing FAQ | GENEWIZ | undated | 2026-11-04 (search summary) | Vendor | https://web.genewiz.com/faqs/aav-sequencing | PacBio vs ONT positioning in AAV QC |
| ALT-13 | Sanger Sequencing Core fees | University of Chicago | 2025-07-01 | 2026-11-04 (search summary) | Core facility price list | https://voices.uchicago.edu/dnaseq/fees | Sanger price benchmark |
| ALT-14 | Genomics facility fees | University of Guelph AAC | undated | 2026-11-04 (opened) | Core facility price list | https://www.uoguelph.ca/aac/facilities/genomics/fees | Core that replaced Sanger with PromethION |
| ALT-15 | Comparison of current methods for genome-wide DNA methylation profiling | PubMed (journal article) | 2025 | 2026-11-04 (search summary) | Peer-reviewed | https://pubmed.ncbi.nlm.nih.gov/40855329/ | Independent EM-seq vs WGBS vs ONT comparison |
| ALT-16 | Enzymatic conversion methylation (EM-seq) | New England Biolabs | undated | 2026-11-04 (search summary) | Vendor | https://www.neb.com/en/products/epigenetics/methylation-analysis/enzymatic-conversion-methylation | EM-seq capabilities and limits |
| ALT-17 | Roche announces the launch of AXELIOS 1 | Roche | 2026-06-29 | 2026-11-04 (opened) | Vendor | https://www.roche.com/media/releases/med-cor-2026-06-29 | New SBX entrant, RUO |
| ALT-18 | AVITI upgrade complete: sequencing costs drop again | University of Minnesota Genomics Center | 2025-09 | 2026-11-04 (search summary) | Core facility | https://genomics.umn.edu/news/aviti-upgrade-complete | Element cost trend at a core |
| ALT-19 | Plasmidsaurus RNA-seq service sparks interest, researchers' unease, academic cores | GenomeWeb | unknown | 2026-11-04 (headline only; 403) | Trade press | https://www.genomeweb.com/sequencing/plasmidsaurus-rna-seq-service-sparks-interest-researchers-unease-academic-cores | Signal that services threaten cores |
| ALT-20 | Barcode-free multiplex plasmid sequencing using Bayesian analysis and nanopore sequencing | eLife | 2023-24 (possibly stale) | 2026-11-04 (search summary) | Peer-reviewed | https://elifesciences.org/articles/88794 | Sanger vs nanopore plasmid economics |
