# Challenge: Crossing the chasm for Oxford Nanopore (revised brief, DRAFT)

> **Draft status (Nov 18, 2026, pre-interview).** This revises the Nov 16 checkpoint with the Nov 14–18 scans and the service-provider research. It is **not final**:
> - **Framing B chosen (Nov 20) and sharpened:** US cores in ONT's provider programme for *expert-led* long-read work. Plasmidsaurus now sells custom long-read projects ($500+) and human genomes ($1,750) by mail, so "work mail-in cannot do" in the last paragraph should become "expert-led work mail-in handles poorly (difficult samples, consultation, raw data, samples kept on campus)", and "certified" should become "in ONT's provider programme" (certification may be turning into a training menu). See `context_mds/score_changes_v069.md`. Sources R80–R97 are in `V069`.
> - **Interview placeholders:** sentences marked **[interview]** need the interview's evidence, or should be cut.
> - **Feedback:** fold in the instructor's checkpoint feedback before finalizing.
>
> Word counts are checked by `tools/count_brief_words.py`: problem statement 150–250 words; each lens 100–150 words, 500–750 in total.

**MKTG 555 Final Project. Alex Kim and Jayson R. Sumabat**

**Challenge:** which research-use pragmatist segment should Oxford Nanopore win next, and what whole product does that segment need before it switches?

**Scope:** research-use DNA sequencing. Clinical diagnosis and regulated lot release are excluded.

## Problem statement

Oxford Nanopore (ONT) reached routine, pragmatist use where a partner packaged the whole product. Mail-in providers made whole-plasmid sequencing a $15, next-day purchase [1], [2], and ONT's Industrial revenue, which includes these providers, grew 27% in 2025 [3]. But that growth slowed to 6% in the first half of 2026 [4], so the routine-plasmid pin is maturing.

The next pin is harder. Institutional cores serve the biobank and structural-variant users ONT targets [4], but many respond to the Sanger decline by referring users out or hosting a mail-in drop box rather than running ONT [5], [6]. Some cores adding long reads choose PacBio instead [7]. Only cores with enough volume run ONT at mail-in speed [8], [9].

ONT's whole product for these cores is thin. Its provider directory lists 44 providers, about half of them academic cores, but only one US academic unit [10]. Its newest technical content targets methylation and biopharma, not core services [11].

ONT is missing a reason for US cores to adopt it for work mail-in services cannot do. We propose testing whether enrolling cores as certified providers for methylation-enabled and long-read work, rather than $15 plasmids, closes that gap.

## Five-lens strategy audit

### 1. Entrepreneurship and innovation: Drucker

ONT's clearest opportunity source is a **process need**. Checking a plasmid with Sanger means several reads that can still miss deletions or mixtures, and a whole-plasmid nanopore read replaces that weak step with one complete answer [1]. New knowledge, reading native molecules with their methylation marks [12], makes the solution possible, but the process need gives it value.

Drucker warns that the innovator doesn't always capture the opportunity. Here, service providers captured the routine plasmid need, and ONT earns consumables rather than owning the customer [3]. A second opportunity is an **incongruity**: cores are asked to add long-read and methylation services while their routine Sanger volume leaves for mail-in [5], [6]. That is the opportunity a core-focused whole product could address. Whether it is pressing and reachable is the interview's question. **[interview]**

### 2. Value proposition: Levitt

**Generic:** ONT's generic product is a sequencer and flow cells [12].

**Expected:** for a core, the expected product is set by mail-in providers. Their published specification includes:
- plasmids up to 300 kb
- GenBank and chromatogram files users can open in existing tools
- a contamination estimate
- next-day results [13]

A core service that misses these outputs fails before its strengths count. MGH, for example, accepts plasmids only up to 25 kb [8].

**Augmented:** what mail-in cannot easily match: consultation on failed constructs, methylation or long-read work bundled on the same run, and internal billing.

**Potential (proposed, not existing):** an ONT core-provider kit with:
- a validated workflow
- a recharge template
- branded reports
- directory listing and training
- references from peer cores [10]

### 3. Adoption and diffusion: Moore

ONT has crossed the chasm by application, not as a company. It crossed in routine plasmid checks and outbreak surveillance, where partners owned the whole product and the customer [1], [14]. Population genomics and methylation remain in the chasm.

In Moore's bowling alley, the next pin should reuse a won pin's references. Plasmid users already trust nanopore results, so cores can inherit that reference. But cores are pragmatists who buy only with peer references and a reachable economic buyer. Neither is documented: no source in our research shows who approves core purchases **[interview]**, and few US cores appear in ONT's provider programme [10].

**Proposed path:**
1. Cores running methylation-enabled genome sequencing, ONT's named research priority [11].
2. Research construct teams.

**Main threat:** cores choosing PacBio's lower-cost benchtop instead [7].

### 4. Unpacking innovation: Christensen and Drucker

Nanopore is technically radical, but its markets differ.

**New-market disruption (field use):** in decentralized outbreak work, portability served people who previously couldn't sequence at all [14]. That fits Christensen's new-market disruption.

**A disruptive service model (plasmids):** for routine plasmids, the innovation is the business model. Mail-in providers turned a lab task into a cheap, next-day service that pulls volume away from cores [5], [6].

**Sustaining (cores):** inside a core, nanopore is a sustaining innovation, giving existing customers more complete answers. Incumbents improve too: PacBio cut its benchtop run price to $995 and added 5hmC calling [15], [16].

For cores, ONT's advantage therefore has to come from the whole product, not from disruption. The agent must name the customer, the performance measure and the alternative before calling anything disruptive.

### 5. Positioning: Ries and Trout

**Plasmid checks:** the top rung in a researcher's mind is already "send it to a mail-in service" [1], [2]. A core can't win that position by claiming to be cheaper.

**Generic superiority:** ONT shouldn't claim to be generically better sequencing, or uniquely able to measure methylation, because PacBio and Illumina contest both claims [15], [16].

**A credible creneau:** *the on-campus long-read and methylation service*. Same-run methylation and long-range answers, local consultation, internal billing, and data that stays on campus, backed by ONT certification [10]. This is a positioning hypothesis, not an established association. Interviews must confirm that core users value these attributes enough to choose a core over mail-in or PacBio. **[interview]**

## References

[1] Plasmidsaurus, "Whole plasmid sequencing." Accessed: Nov. 14, 2026. [Online]. Available: https://plasmidsaurus.com/plasmid

[2] Eurofins Genomics, "Whole plasmid sequencing." Accessed: Nov. 14, 2026. [Online]. Available: https://eurofinsgenomics.com/en/products/nanopore-sequencing/whole-plasmid-sequencing

[3] Oxford Nanopore Technologies, "Annual results for the year ended 31 December 2025," Mar. 2, 2026. Accessed: Nov. 18, 2026. [Online]. Available: https://www.ticker.app/lse/ONT/rns/2026-03-02/Annual-results-for-the-year-ended-31-December-2025/8911U

[4] Oxford Nanopore Technologies, "H1 2026 results presentation," Aug. 2026. Accessed: Nov. 14, 2026. [Online]. Available: https://nanoporetech.com/api/assets/f/196663/x/3eb76db2d2/ont-h1-26-results-presentation-final.pdf

[5] NC State University Genomic Sciences Laboratory, "Sunsetting Sanger sequencing and fragment genotyping," effective Feb. 2, 2026. Accessed: Nov. 14, 2026. [Online]. Available: https://research.ncsu.edu/gsl/?p=1471

[6] University of Warwick School of Life Sciences, "Plasmid & microbe sequencing," rev. Aug. 29, 2024. Accessed: Nov. 18, 2026. [Online]. Available: https://warwick.ac.uk/fac/sci/lifesci/tic/genomics/plasmid_microbe/

[7] Emory University ENBRC Genomics Core, "Pricing overview," Aug. 3, 2026. Accessed: Nov. 18, 2026. [Online]. Available: https://enbrc.emory.edu/genomicscore/rates/index.html

[8] MGH CCIB DNA Core, "Rapid plasmid sequencing." Accessed: Nov. 18, 2026. [Online]. Available: https://dnacore.mgh.harvard.edu/new-cgi-bin/site/pages/rapid_plasmid_sequencing_main.jsp

[9] Dartmouth Geisel School of Medicine Genomics Shared Resource, "Sequencing," FY2027 rates. Accessed: Nov. 18, 2026. [Online]. Available: https://geiselmed.dartmouth.edu/gsr/sequencing/

[10] Oxford Nanopore Technologies, "Sequencing service providers." Accessed: Nov. 18, 2026. [Online]. Available: https://nanoporetech.com/about/partners/sequencing-service-providers

[11] Investing.com, "Oxford Nanopore at Jefferies Global Healthcare Conference: sharper focus" (third-party transcript), Nov. 17, 2026. Accessed: Nov. 17, 2026. [Online]. Available: https://www.investing.com/news/transcripts/oxford-nanopore-at-jefferies-global-healthcare-conference-sharper-focus-93CH-5032375

[12] Oxford Nanopore Technologies, "MinION." Accessed: Nov. 14, 2026. [Online]. Available: https://nanoporetech.com/products/sequence/minion

[13] Plasmidsaurus, "Whole plasmid sequencing technical documentation," PS-0002-E v1.2, Sep. 22, 2026. Accessed: Nov. 18, 2026. [Online]. Available: https://plasmidsaurus.com/technical-documentation/plasmid

[14] E. Bastug et al., "Utilization of Oxford Nanopore Technologies for infectious disease detection and surveillance in Africa: a scoping review," Access Microbiology, Jul. 15, 2025. Accessed: Nov. 14, 2026. [Online]. Available: https://pmc.ncbi.nlm.nih.gov/articles/PMC12263285/

[15] Pacific Biosciences, "PacBio announces faster runs, up to 50% more HiFi data, and new compliance controls for the Vega system," Aug. 5, 2026. Accessed: Nov. 14, 2026. [Online]. Available: https://www.pacb.com/press_releases/pacbio-announces-faster-runs-up-to-50-more-hifi-data-and-new-compliance-controls-for-the-vega-system/

[16] Diagnostics World News, "New CEO for PacBio, updated chemistry for Vega system," Aug. 7, 2026. Accessed: Nov. 16, 2026. [Online]. Available: https://www.diagnosticsworldnews.com/news/2026/08/07/new-ceo-for-pacbio--updated-chemistry-for-vega-system
