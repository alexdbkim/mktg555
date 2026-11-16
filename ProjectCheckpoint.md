# Challenge: Crossing the chasm for Oxford Nanopore

**MKTG 555 Project Checkpoint**

**Alex Kim and Jayson R. Sumabat**

**Submission deadline:** November 16, 2026, noon

**Challenge (our own, combining targeting/segmentation with removing adoption barriers):** Which research-use pragmatist segment should Oxford Nanopore win next, and what whole product does that segment need before it switches?

**Scope:** Research-use DNA sequencing. Clinical diagnosis and regulated lot release are excluded.

## Problem statement

Oxford Nanopore Technologies (ONT) makes DNA sequencing portable and offers long reads, real-time data, and native modification detection. Where ONT has reached routine, pragmatist use, a partner usually packaged the whole product. Mail-in services built on ONT turned whole-plasmid sequencing into a standard check at about $15 a sample [1], [2]. ONT itself names easier adoption, integration, and scaling into routine use as priorities [3]. What ONT is missing is a whole product for the in-house buyer. A lab or core that buys ONT directly must still assemble analysis, reporting, billing, and support, and often concludes that outsourcing is simpler. When NC State's genomics lab closed its Sanger service in 2026, it referred users to outside vendors, not to an in-house nanopore service [4].

We will compare three candidate next segments: institutional sequencing cores with recurring plasmid and long-read demand, research-stage biopharma teams verifying constructs and vectors, and epigenetics teams needing native or phased methylation. Small labs doing routine plasmid checks are a counterexample: buying a result may beat owning a sequencer. Our working hypothesis is cores, which ONT lists among its research targets [5], but only cores that can hold users against $15 mail-in results; Guelph's core charges $19.50 [6]. The open questions are who approves the purchase, whether recurring volume covers the total workflow cost, and whether ONT should equip cores to compete with its own mail-in channel.

## Five-lens strategy audit

### 1. Entrepreneurship and innovation - Drucker

ONT's clearest source of opportunity is a **process need**: a weak step in a researcher's existing workflow. Checking a plasmid with Sanger means designing primers, ordering several reads, and still possibly missing deletions or mixtures. Whole-plasmid nanopore sequencing replaces that step with one complete answer, and mail-in services have made it a routine $15 purchase [1], [2]. New knowledge, reading native molecules, makes the solution possible [7], but the process need gives it value. Drucker also argues that innovations succeed by starting small and focused. For a core, the focused opportunity is the same need served locally: Guelph replaced Sanger with a nanopore plasmid service that includes annotation and contamination analysis [6]. One example does not prove that every core shares this need. Purchasing conversations must test whether it is pressing and reachable.

### 2. Value proposition - Levitt

ONT's generic product is a sequencer and flow cells that turn DNA into reads [7]. For a pragmatic core, the expected product is what its users already get from mail-in services: an annotated whole-plasmid result in about a day for roughly $15–20, with easy drop-off [2], [6]. A core also needs internal billing and user support. ONT's clone-validation software supplies assembly and annotation but requires compute and configuration [8], so these pieces are not yet a turnkey service. Augmented value is what mail-in cannot easily match: consultation on failed constructs, bundling plasmid checks with long-read or methylation work on the same instrument [9], and data that stays on campus. A potential product, which we propose rather than claim exists, is an ONT-supplied core service kit with validated prep, reports the core can brand, billing hooks, and peer references.

### 3. Adoption and diffusion - Moore

Whether ONT has crossed the chasm depends on the application. It has crossed where a partner packaged the whole product: routine plasmid checks through mail-in services [1], [2], and outbreak sequencing in decentralized settings [10]. In both, the partner, not ONT, owns the customer. Population-scale genomics and methylation remain in the chasm, with strong references but project-based revenue [11]. Moore's bowling-alley logic therefore asks which pin to knock down next. Cores are our candidate. They already run plasmid services, serve the biobank and structural-variant users ONT targets [5], and could turn lumpy project revenue into recurring consumables. Pragmatist cores need comparable operating references, an identifiable economic buyer, and a whole product that removes implementation risk. Biopharma and epigenetics remain competing hypotheses.

### 4. Unpacking innovation - Christensen and Drucker

Nanopore sequencing is technically radical, but that does not make every application disruptive. In decentralized field and outbreak work, MinION's portability created a new-market foothold where centralized instruments were impractical [7], [10]. That fits Christensen's new-market disruption: serving people who previously could not sequence at all. In an established core, nanopore is instead a sustaining innovation. It helps existing customers get more complete answers than Sanger or short reads, against incumbents who are also improving. PacBio cut its benchtop run price to $995 in August 2026 [12] and markets methylation alongside long reads [13], and Illumina now offers methylation on short-read instruments [14]. Our agent must name the customer, performance measure, and alternative before calling any application disruptive. Drucker's practical lesson is the same: test whether the complete workflow improves a buyer's actual job enough to change purchasing behavior.

### 5. Positioning - Ries and Trout

The broad category is research sequencing, where Illumina leads on revenue in one independent estimate [15]. That does not mean Illumina holds the top rung of every buyer's mental ladder. ONT should not claim to be generically better sequencing or uniquely able to measure methylation, because Illumina's 5-base offering and PacBio contest that position [13], [14]. For plasmid checks, the top rung in a researcher's mind is already "send it to a mail-in service." A core cannot win by claiming to be cheaper. A credible creneau is the in-house long-read service: local consultation, bundling with other core work, and internal billing that mail-in services cannot offer. This is a positioning hypothesis, not an established association. Against PacBio, it needs a specific whole-product difference, and buyer interviews must confirm the position before we treat it as credible.

## Draft agent instructions - full text

**First draft - November 14, 2026; revised November 16, 2026.**

### 1. Challenge and course ideas

You are our marketing strategy adviser for ONT. ONT has already crossed the chasm in some applications, mostly where a partner packaged the whole product, such as mail-in plasmid services. Identify the next research-use segment where nanopore sequencing solves a pressing problem for pragmatic buyers, and explain what whole product would make switching worthwhile. Do not assume better technology sells itself.

Compare cores with recurring plasmid and long-read service demand, research-stage biopharma construct-verification teams, and epigenetics teams needing native or phased modification information. Treat small-lab plasmid checks as a counterexample: outsourcing may already solve the job.

Use Drucker to identify the opportunity source; Levitt to distinguish generic, expected, augmented, and potential value; Moore to assess where ONT has crossed by application, then buyers, references, whole-product gaps, and the next pin; Christensen to separate technical novelty from disruption; and Ries and Trout to test the category, incumbent, and credible opening.

### 2. Pushback and boundaries

Reject segments defined only by demographics, field, or company size. Require a job, buying situation, user, evaluator, and economic buyer. Challenge unsupported claims of disruption, chasm crossing, demand, or superiority, and positions competitors can credibly claim. Do not treat ONT as either "before" or "after" the chasm as a whole; ask which application.

Include retaining the current workflow and outsourcing. A nanopore mail-in service can be ONT's channel while competing with in-house ownership. Exclude clinical diagnosis, GMP lot release, and advertising creative.

### 3. Context, research, and evidence

Use our problem brief, the five research notes in `agent_sources`, the daily market scans in `research_scans`, and the beachhead map (`V063/beachhead_map_single.html`). The notes and scans contain unverified and snippet-only claims, and the map's scores are our judgments, not evidence.

Research beyond these files: current ONT, Illumina, PacBio, and sequencing-service pages; core-service menus and prices; ONT's results announcements; independent benchmarks; and customer accounts. Seek disconfirming evidence. Compare equivalent applications and versions, including total workflow cost rather than instrument price alone.

Cite material claims using IEEE-style numbers in order of first appearance and provide a References section with titles, URLs or filenames, and dates. Distinguish facts, vendor claims, independent views, customer accounts, inferences, and proposals. Preserve conflicts and unknowns; never invent numbers, sources, or interviews. One customer account is not market prevalence.

### 4. Outputs and weak answers

Return:

1. A sourced comparison of the three segments: job, buyers, alternatives, reason to switch, whole-product readiness, channel, cost, and uncertainties.
2. One recommended next segment, why not the strongest alternative, its positioning, and a justified next pin after it. Screen fatal buyer, demand, whole-product, or competitive barriers before ranking; withhold a firm choice if none is defensible.
3. A position on the channel question: should ONT equip cores to compete with its own mail-in partners, or back those partners instead?
4. Required whole-product components and owners: ONT, a named partner, the customer, or an unresolved gap.
5. A first validation action, responsible role, proposed success/stop conditions, and evidence that would change the recommendation.

When evidence supports numerical presentation, fill the map's complete `STRATEGY` object without changing its structure or rendering code. Keep scores tagged `assumption` because they are judgments; cite their basis and do not turn missing evidence into neutral scores. The map's thresholds are project conventions, not measured market facts.

After we supply a permission-based, anonymized interview, rerun the same decision prompt and explain what changed. Weak answers are generic segments, benefit-only positioning, unsupported scores, recommendations that ignore purchasing barriers and alternatives, or a verdict on the whole company where the answer depends on the application.

## References

[1] Plasmidsaurus, "Whole plasmid sequencing." Accessed: Nov. 14, 2026. [Online]. Available: [https://plasmidsaurus.com/plasmid](https://plasmidsaurus.com/plasmid)

[2] Eurofins Genomics, "Whole plasmid sequencing." Accessed: Nov. 14, 2026. [Online]. Available: [https://eurofinsgenomics.com/en/products/nanopore-sequencing/whole-plasmid-sequencing](https://eurofinsgenomics.com/en/products/nanopore-sequencing/whole-plasmid-sequencing)

[3] Oxford Nanopore Technologies, "Francis Van Parys outlines our priorities for customers in Oxford Nanopore's next phase of growth," 2026. Accessed: Nov. 14, 2026. [Online]. Available: [https://nanoporetech.com/news/francis-van-parys-outlines-our-priorities-for-customers-in-oxford-nanopore-s-next-phase-of-growth](https://nanoporetech.com/news/francis-van-parys-outlines-our-priorities-for-customers-in-oxford-nanopore-s-next-phase-of-growth)

[4] NC State University Genomic Sciences Laboratory, "Sunsetting Sanger sequencing and fragment genotyping," effective Feb. 2, 2026. Accessed: Nov. 14, 2026. [Online]. Available: [https://research.ncsu.edu/gsl/?p=1471](https://research.ncsu.edu/gsl/?p=1471)

[5] Oxford Nanopore Technologies, "H1 2026 results presentation," Aug. 2026. Accessed: Nov. 14, 2026. [Online]. Available: [https://nanoporetech.com/api/assets/f/196663/x/3eb76db2d2/ont-h1-26-results-presentation-final.pdf](https://nanoporetech.com/api/assets/f/196663/x/3eb76db2d2/ont-h1-26-results-presentation-final.pdf)

[6] University of Guelph Advanced Analysis Centre, "Plasmid & PCR amplicon sequencing." Accessed: Nov. 14, 2026. [Online]. Available: [https://www.uoguelph.ca/aac/node/407](https://www.uoguelph.ca/aac/node/407)

[7] Oxford Nanopore Technologies, "MinION." Accessed: Nov. 14, 2026. [Online]. Available: [https://nanoporetech.com/products/sequence/minion](https://nanoporetech.com/products/sequence/minion)

[8] Oxford Nanopore Technologies, "Clone validation," EPI2ME documentation. Accessed: Nov. 14, 2026. [Online]. Available: [https://epi2me.nanoporetech.com/epi2me-docs/workflows/wf-clone-validation/](https://epi2me.nanoporetech.com/epi2me-docs/workflows/wf-clone-validation/)

[9] Oxford Nanopore Technologies, "Modified basecalling," Dorado documentation. Accessed: Nov. 14, 2026. [Online]. Available: [https://software-docs.nanoporetech.com/dorado/latest/basecaller/mods/](https://software-docs.nanoporetech.com/dorado/latest/basecaller/mods/)

[10] E. Bastug et al., "Utilization of Oxford Nanopore Technologies for infectious disease detection and surveillance in Africa: a scoping review," Access Microbiology, Jul. 15, 2025. Accessed: Nov. 14, 2026. [Online]. Available: [https://pmc.ncbi.nlm.nih.gov/articles/PMC12263285/](https://pmc.ncbi.nlm.nih.gov/articles/PMC12263285/)

[11] Oxford Nanopore Technologies, "Interim results for the six months ended 30 June 2026," Aug. 19, 2026. Accessed: Nov. 14, 2026. [Online]. Available: [https://www.directorstalkinterviews.com/wp-content/uploads/2026/08/ont-interim-results-for-the-six-months-ended-30-june-2026-rns.pdf](https://www.directorstalkinterviews.com/wp-content/uploads/2026/08/ont-interim-results-for-the-six-months-ended-30-june-2026-rns.pdf)

[12] Pacific Biosciences, "PacBio announces faster runs, up to 50% more HiFi data, and new compliance controls for the Vega system," Aug. 5, 2026. Accessed: Nov. 14, 2026. [Online]. Available: [https://www.pacb.com/press_releases/pacbio-announces-faster-runs-up-to-50-more-hifi-data-and-new-compliance-controls-for-the-vega-system/](https://www.pacb.com/press_releases/pacbio-announces-faster-runs-up-to-50-more-hifi-data-and-new-compliance-controls-for-the-vega-system/)

[13] Pacific Biosciences, "Vega benchtop system." Accessed: Nov. 14, 2026. [Online]. Available: [https://www.pacb.com/vega/](https://www.pacb.com/vega/)

[14] Illumina, "Go big and go ome," Oct. 21, 2025. Accessed: Nov. 14, 2026. [Online]. Available: [https://www.illumina.com/company/news-center/feature-articles/go-big-and-go-ome-ASHG-2025.html](https://www.illumina.com/company/news-center/feature-articles/go-big-and-go-ome-ASHG-2025.html)

[15] S. Baker, "The state of the DNA sequencing market: Incredibly boring excitement," SanDiegOmics, Jun. 1, 2026. Accessed: Nov. 14, 2026. [Online]. Available: [https://sandiegomics.com/the-state-of-the-dna-sequencing-market-incredibly-boring-excitement/](https://sandiegomics.com/the-state-of-the-dna-sequencing-market-incredibly-boring-excitement/)

