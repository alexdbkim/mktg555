# Customer evidence and adoption barriers by segment
Researched 2026-11-04 by a research subagent for the agent's source pack. Not yet human-verified.

**How to read this file.** "Fetched" sources were opened and read. Sources marked "(snippet)" in the table were seen only as search-result text because the page blocked automated access. Treat those as lower confidence. Forum material is anecdotal: one person's experience, not market data. Almost no source here reports on who signs the purchase order. Statements about decision-makers are mostly **[Inference]**.

## Segment by segment

### 1. Sequencing core facilities (academic/institutional)
- **Job:** Run a menu of services that cost-recovers, keeps the core's instruments busy, and keeps internal users from going to outside vendors. [Inference, partly supported by SEG-21 on cost-recovery pressure (2020, possibly stale)]
- **Trigger to switch:** Sanger volume is falling as users send plasmids to commercial nanopore services. The University of Guelph core says it has phased out Sanger in favor of long-read sequencing on a PromethION 24. It now sells whole-plasmid/amplicon sequencing at $19.50 for academic users with next-day turnaround [Fact: SEG-1] (the page gives no year). Search snippets say Michigan State's core ended Sanger, citing demand lost to Plasmidsaurus and similar companies [Fact, snippet only: SEG-7]. A trade-press snippet quotes a core director: very few cores still offer Sanger, and pressure from commercial providers is spreading to RNA-seq [Independent view, snippet only: SEG-6].
- **Current alternative:** Sanger capillary instruments, Illumina, and in some cores PacBio. Several cores announced PromethION services in 2025, including MD Anderson ATGC and Boston Children's [Fact, snippet: SEG-18, SEG-19].
- **Decision-makers:** Core director, with institutional capital approval and a faculty advisory committee. [Inference; not found in sources]
- **Barriers:** Commercial mail-in services undercut on price and speed. Data volume and basecalling can overwhelm a core's IT, and output varies between flow cells, which makes project quotes uncertain [Independent view, snippet: SEG-20, undated, likely before 2021 and possibly stale]. Bioinformatics staff are scarce and the hiring market is competitive [Independent view, snippet: SEG-21, 2020, stale].
- **Evidence strength:** Moderate for the trigger (Sanger collapse). Thin for decision process and budgets.

### 2. Biopharma: plasmid and viral-vector (AAV/CGT) verification
- **Job:** Confirm the identity and integrity of plasmids and AAV genomes (truncations, ITR integrity, contaminants) during development and, eventually, GMP release. [Vendor claim: SEG-9]
- **Trigger to switch:** Sanger and short reads miss structural problems such as backbone deletions, repeats, and mixtures [Vendor claim: SEG-3, SEG-9]. A 2023 academic paper estimated about 7 days for MinION whole-plasmid verification versus about 25 days for outsourced regulated Sanger [Independent view, snippet: SEG-12; 2023, older R10.3 chemistry]. ONT reports that BioPharma customers expanded QC use. Its BioPharma revenue grew 30.4% in FY2025 to £18.1m, only 8.1% of revenue. Customers are "beginning to consolidate multiple legacy assays" [Fact (company-reported): SEG-10].
- **Current alternative:** Sanger, Illumina, and PacBio HiFi. GENEWIZ posters report that ONT GridION and PacBio Revio give comparable AAV integrity results, with Revio sequencing deeper [Vendor claim (service provider that sells both), snippet: SEG-8]. A CDMO conference deck reported that the MinION costs under $5K to start and gives similar ssAAV percentages to other methods [Customer voice/Independent view, snippet: SEG-25].
- **Decision-makers:** Analytical development leads, QA/QC, and regulatory affairs. A GMP release method needs validation. [Inference; ONT sells IQ/OQ packages and Part 11-compliant software for the GridION Q, which implies QA is a gatekeeper: Vendor claim, SEG-9]
- **Barriers:** A 2026 review says nanopore is not yet a validated standalone lot-release platform [Independent view, snippet via a mirror; official DOI link substituted, publisher page blocks automated access only: SEG-13]. CDMO GMP menus still list Sanger [Vendor claim, snippet: SEG-14]. HiFi's per-base accuracy is perceived as higher [Vendor claim, snippet: SEG-8]. Older studies found poor AAV basecalling accuracy, but they predate R10.4.1 and may be stale [Independent view, snippet: SEG-22, 2022]. Peer references are scarce: ONT's CEO reportedly said biopharma partners will not let ONT talk about their work [Independent view, snippet: SEG-11]. This directly undercuts Moore's pragmatist need for references.
- **Evidence strength:** Moderate. Growth and the job are documented. Head-to-head data is mostly vendor posters. Regulatory status comes from one review.

### 3. Methylation / epigenetics research labs
- **Job:** Measure 5mC (and 5hmC) genome-wide or at loci. Increasingly the job includes phased or long-range methylation and hard-to-map regions. [Independent view: SEG-15, SEG-16]
- **Trigger to switch:** A study needs things bisulfite cannot give: 5mC/5hmC separation, haplotype phasing, repeats, GC-rich regions. ONT uniquely captured certain loci in a 2025 comparison [Independent view, snippet: SEG-15].
- **Current alternative:** Illumina EPIC arrays, WGBS, and increasingly EM-seq. EM-seq showed the highest concordance with WGBS [Independent view, snippet: SEG-15]. A 2024 comparison found that EM-seq and ONT both reduce GC bias, but ONT has "higher complexity" [Independent view, snippet: SEG-16].
- **Decision-makers:** The PI. Sequencing is usually bought through a core or vendor using grant money. [Inference]
- **Barriers:** Long reads cost more per sample than short reads at cohort scale [Vendor claim (CRO), snippet: SEG-16 context; no dollar figures found]. The pipeline is multi-step (Dorado, modkit, alignment). One forum thread describes getting no methylation tags because modified-base calling was not enabled at run setup [Customer voice, snippet: SEG-17]. EM-seq is a lower-risk drop-in for WGBS users [Inference from SEG-15/16].
- **Evidence strength:** Moderate on technical fit. Thin on customer voice and willingness to pay.

### 4. Small academic labs doing routine plasmid checks
- **Job:** Know cheaply and quickly that a construct is correct before spending weeks on experiments. [Independent view: SEG-2]
- **Trigger to switch:** No primer design. Whole-plasmid coverage catches unexpected deletions and mixtures. Repeats and GC-rich regions that are hard for Sanger can be read [Vendor claim: SEG-3]. Cost: about $15 per plasmid at Plasmidsaurus versus $4–5 per Sanger read [Independent view: SEG-2, eLife VOR April 2025, figures from the 2023 preprint].
- **Current alternative:** Sanger, or **mail-in nanopore services** (Plasmidsaurus, GENEWIZ, others). Plasmidsaurus reports more than 500 drop boxes and has had a formal ONT collaboration since July 2024 [Vendor claim: SEG-3].
- **Decision-makers:** Grad students and postdocs choose per order on a lab card. The PI sets the budget. [Inference]
- **Barriers to *ONT itself*:** The lab's job is already done through a service. In-house buying is not needed. A MinION flow cell was priced at about $800 on a 2025 lab purchase sheet [Fact, snippet: SEG-24]. Users still confirm with Sanger: one user found two false variant calls at Dcm sites that Sanger disproved. Users also report "no assembly" failures and falling read coverage per sample [Customer voice: SEG-4, about Nov 2025, single thread, mixed experiences]. The vendor acknowledges known error modes at homopolymers and Dam/Dcm sites [Vendor claim, snippet: SEG-23]. One forum user was confused about whether consensus accuracy exceeds raw-read accuracy [Customer voice, snippet: SEG-5, undated].
- **Evidence strength:** Strong that the job has moved to nanopore. Moderate on residual trust gaps.

## Cross-segment patterns
- **The adoption that worked went through service providers, not instrument sales.** Plasmid verification is the clearest case where nanopore displaced an incumbent (Sanger), and it happened through Plasmidsaurus-style mail-in services and core facilities that rebuilt around the PromethION [SEG-1, SEG-3, SEG-6, SEG-7]. [Inference] This is the closest thing to Moore's bowling-pin success in the evidence.
- **"Sanger confirmation" still acts as a safety net.** Users and the vendor both point to systematic error sites (Dam/Dcm, homopolymers) [SEG-4, SEG-23]. The whole product needs the error behavior explained clearly, not only a headline accuracy figure. [Inference]
- **Analysis burden shows up everywhere:** core IT load [SEG-20], methylation pipelines [SEG-17], and consensus interpretation [SEG-5]. Turnkey reports (as in service providers' outputs) remove it. [Inference]
- **The barrier specific to regulated biopharma is validation and references, not accuracy alone** [SEG-9, SEG-11, SEG-13].
- **Many accuracy complaints predate R10.4.1** (SEG-22 from 2022, SEG-12 on R10.3). Their current relevance is unverified.

## What this means for the beachhead decision (hypotheses)
- **H1:** Sequencing cores that offer whole-plasmid/amplicon service are a plausible beachhead. The job is proven, Sanger demand is collapsing, and each core serves many small labs (word of mouth). The whole product would be a turnkey plasmid workflow plus a pricing model that lets cores compete with mail-in services.
- **H2:** Small labs (segment 4) are already won *through intermediaries*. As a direct beachhead for ONT they add little, because their switching has happened and their vendor is Plasmidsaurus, not ONT.
- **H3:** Biopharma plasmid/AAV QC is attractive (willingness to pay, 30% growth), but pragmatist referenceability is blocked by confidentiality. It may suit a later bowling pin once a validated "QC test pack" is in place.
- **H4:** Methylation labs value unique capability but face a credible, cheaper incumbent in EM-seq. They may be a niche where the reason to buy is compelling, but they are unlikely to be the first domino.
- **H5:** Whatever the segment, the whole product must include analysis and reporting that removes the need for bioinformatics expertise, plus documented error-mode handling.

## Suggested interview questions
1. Walk me through the last time a construct turned out wrong. How did you find out, and what did it cost you in time?
2. When you get a nanopore plasmid result, what makes you still order a Sanger confirmation?
3. (Core directors) What happened to your Sanger volume over the last 2 years? What did you try in order to keep those users?
4. Who has to sign off before you add a new sequencing service or instrument? What evidence do they ask for?
5. (Biopharma) What would QA need to see before a nanopore result could appear in a release or IND filing?
6. (Methylation labs) Why did you pick your current method over EM-seq or long reads? What would make you change?
7. Who analyzes the data today, and what breaks when that person leaves?
8. Which peer lab or company would you call before switching platforms?

## Gaps and things we could not verify
- No survey data on what share of cores have dropped Sanger or adopted nanopore. The core examples are individual cases.
- Purchase decision-makers and approval processes were not documented for any segment.
- Full text was blocked for GenomeWeb (SEG-6), Bio-IT World (SEG-11), Biostars (SEG-5, SEG-17), PMC/Springer methylation papers (SEG-15, SEG-16), the GENEWIZ posters (SEG-8), and the 2026 CMC review (SEG-13). Those claims come from snippets only.
- No r/labrats threads were found directly, only one via a third-party snapshot mirror (SEG-4).
- No current per-sample cost comparison for methylation by ONT vs EM-seq.
- Current Plasmidsaurus pricing was not verified. The $15 figure dates from 2023–2025.
- No independent evidence of named biopharma QC adopters beyond one ONT-quoted academic vector facility (SEG-9).

## Sources
| ID | Title | Publisher | Published | Accessed | Type | URL | Why the agent needs it (one line) |
|---|---|---|---|---|---|---|---|
| SEG-1 | PromethION services (Genomics) | Univ. of Guelph Advanced Analysis Centre | Undated ("starts Sept 2") | 2026-11-04, fetched | Fact (core service page) | https://www.uoguelph.ca/aac/node/407 | Core that replaced Sanger with nanopore; price and turnaround |
| SEG-2 | Barcode-free multiplex plasmid sequencing using Bayesian analysis and nanopore sequencing (Uematsu & Baskin) | eLife | VOR 2025-04-25 (preprint Aug 2023) | 2026-11-04, fetched | Independent view (peer-reviewed) | https://elifesciences.org/articles/88794 | Cost comparison of Sanger vs nanopore; why labs stuck with Sanger |
| SEG-3 | Plasmidsaurus redefine the gold standard whole plasmid sequencing with Oxford Nanopore | Oxford Nanopore blog | 2024-07-25 | 2026-11-04, fetched | Vendor claim | https://nanoporetech.com/blog/plasmidsaurus-redefine-the-gold-standard-whole-plasmid-sequencing-with-oxford-nanopore | Switching triggers from Sanger; ONT–Plasmidsaurus collaboration |
| SEG-4 | "Has plasmidsaurus gotten worse?" (r/labrats, third-party snapshot) | Reddit via sentinel-team mirror | About Nov 2025 (snapshot 2026-05-04) | 2026-11-04, fetched | Customer voice | https://reddit.sentinel-team.org/posts/1t3okhq/snapshots/2026-05-04T22%3A10%3A08.855423Z | Residual trust gaps: assembly failures, Sanger confirmation |
| SEG-5 | Finding insert sequences using long reads | Biostars | Unknown | 2026-11-04, snippet | Customer voice | https://www.biostars.org/p/9589023 | User confusion over consensus vs raw accuracy |
| SEG-6 | Plasmidsaurus RNA-seq service sparks interest among researchers, unease among academic cores | GenomeWeb | About Nov 2025 (unverified) | 2026-11-04, snippet | Independent view (trade press) | https://www.genomeweb.com/sequencing/plasmidsaurus-rna-seq-service-sparks-interest-researchers-unease-academic-cores | Core director view of Sanger decline and service competition |
| SEG-7 | Sanger Sequencing Sample Requirements | Michigan State Univ. RTSF Genomics Core | Unknown | 2026-11-04, snippet | Fact (core page) | https://rtsf.natsci.msu.edu/genomics/sample-requirements/sanger-sequencing-sample-requirements.aspx | Core ending Sanger, citing Plasmidsaurus |
| SEG-8 | The Long and Short of It: Comparing NGS Methods for QC in AAV Development (and ASGCT 2026 poster) | GENEWIZ (Azenta) / Form Bio | 2025; 2026 | 2026-11-04, snippet | Vendor claim | https://web.genewiz.com/hubfs/Posters/2025/The%20Long%20and%20Short%20of%20It%20-%20Comparing%20Next%20Generation%20Sequencing%20Methods%20for%20Quality%20Control%20in%20AAV%20Development.pdf | ONT vs PacBio comparability for AAV QC |
| SEG-9 | BioPharma | Oxford Nanopore | Current page | 2026-11-04, fetched | Vendor claim | https://nanoporetech.com/biopharma | GMP whole-product elements (GridION Q, IQ/OQ, Part 11) |
| SEG-10 | Annual results for the year ended 31 Dec 2025 (RNS) | Oxford Nanopore via ticker.app | 2026-03-02 | 2026-11-04, fetched | Fact (company-reported) | https://www.ticker.app/lse/ONT/rns/2026-03-02/Annual-results-for-the-year-ended-31-December-2025/8911U | Segment revenue growth; biopharma QC consolidation; NIH headwinds |
| SEG-11 | Oxford Nanopore at JPM 2026: Passing the Baton on a 20-Year Journey | Bio-IT World | 2026-01-13 | 2026-11-04, snippet | Independent view (trade press) | https://www.bio-itworld.com/news/2026/01/13/oxford-nanopore-at-jpm-2026--passing-the-baton-on-a-20-year-journey | Biopharma partners won't be named, so references are scarce |
| SEG-12 | Complete sequence verification of plasmid DNA using the ONT MinION device (Brown et al.) | BMC Bioinformatics | 2023-03-24 (stale chemistry) | 2026-11-04, snippet | Independent view | https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10039527/ | Turnaround vs regulated Sanger for plasmid verification |
| SEG-13 | Review on nanopore sequencing for CMC/lot release (DOI 10.1177/10430342261454725) | SAGE journal (title not verified) | 2026 | 2026-11-04, snippet via a mirror; official DOI link substituted, publisher page blocks automated access | Independent view | https://doi.org/10.1177/10430342261454725 | Nanopore is not yet a validated lot-release method |
| SEG-14 | Plasmid GMP testing | Eurofins | Current page | 2026-11-04, snippet | Vendor claim (CDMO) | https://www.eurofins.com/biopharma-services/product-testing/testing-services-by-modality/gene-therapy/plasmid-gmp-testing/ | Sanger still in GMP release menus |
| SEG-15 | Comparison of current methods for genome-wide DNA methylation profiling | Epigenetics & Chromatin | 2025 | 2026-11-04, snippet | Independent view | https://link.springer.com/article/10.1186/s13072-025-00616-3 | EM-seq vs ONT trade-offs for methylation labs |
| SEG-16 | WGBS, EM-seq, EPIC and ONT comparison (s12864-024-10605-7) | BMC Genomics | 2024-07 | 2026-11-04, snippet | Independent view | https://link.springer.com/10.1186/s12864-024-10605-7 | ONT has "higher complexity"; less GC bias |
| SEG-17 | Not getting any modification calls in nanopore reads with dorado basecaller | Biostars | About 2024 (unverified) | 2026-11-04, snippet | Customer voice | https://biostars.org/p/9590730 | Workflow pitfall in methylation calling |
| SEG-18 | Nanopore Long Read Sequencing (ATGC) | MD Anderson Cancer Center | Current page | 2026-11-04, snippet | Fact (core page) | https://www.mdanderson.org/research/research-resources/core-facilities/advanced-technology-genomics-core/services-and-fees/nanopore-sequencing.html | Major core adds PromethION 24 with free consultation |
| SEG-19 | Launch of High-Throughput PromethION 24 Sequencing Platform Announced | IDDRC (Boston Children's) | 2025 | 2026-11-04, snippet | Fact (institutional news) | https://iddrc.org/?p=11654 | 2025 core adoption example |
| SEG-20 | Sequencing Complex Genomes with PromethION Technology in a Core Setting | CSHL Repository | Unknown, likely before 2021 (stale) | 2026-11-04, snippet | Independent view | https://repository.cshl.edu/id/eprint/38872/ | Core data-management and flow-cell variability burden |
| SEG-21 | ABRF Genomics Bioinformatics Research Group survey | J Biomol Tech (PMC) | 2020 (stale) | 2026-11-04, snippet | Independent view | https://pmc.ncbi.nlm.nih.gov/articles/PMC7192196 | Core cost-recovery and staffing pressures |
| SEG-22 | rAAV genome sequencing study (PMC9700346) | PMC | 2022 (stale chemistry) | 2026-11-04, snippet | Independent view | https://pmc.ncbi.nlm.nih.gov/articles/PMC9700346 | Source of older AAV accuracy complaints |
| SEG-23 | Frequently Asked Questions | Plasmidsaurus | Current page | 2026-11-04, snippet | Vendor claim | https://app.plasmidsaurus.com/faq | Known nanopore error modes (homopolymer, Dam/Dcm) |
| SEG-24 | 2025-06-16 purchasing (lab notebook) | Roberts Lab, Univ. of Washington | 2025-06-16 | 2026-11-04, snippet | Fact (price paid by one lab) | https://gannet.fish.washington.edu/kdurkin1/ravenbackups/Roberts-LabNotebook/docs/posts/projects/SIFP_2025/2025_06_16_purchasing.html | Real consumable prices a small lab pays |
| SEG-25 | ElevateBio CASSS 2025 presentation | ElevateBio | 2025-06 | 2026-11-04, snippet | Independent view (CDMO user) | https://elevate.bio/wp-content/uploads/2025/06/ElevateBio_Arnold_CASSS_2025.pdf | Biopharma user: low entry cost, comparable AAV results |
