# Challenge: Crossing the chasm for Oxford Nanopore

**MKTG 555 Project Checkpoint**

**Alex Kim and Jayson R. Sumabat**

**Submission deadline:** November 16, 2026, noon

**Scope:** Research-use DNA sequencing; targeting and segmentation combined with removing adoption barriers.

## Problem statement

Oxford Nanopore Technologies (ONT) makes DNA sequencing portable and provides long reads, real-time data, and native modification detection. Those capabilities can excite researchers without making ONT the routine choice for a cautious laboratory buyer. ONT itself identifies easier adoption, integration, and scaling into routine use as priorities [1]. Our problem is not simply low awareness or insufficient accuracy: it is deciding where those capabilities solve a pressing enough problem to justify changing an established workflow.

We will compare institutional sequencing cores with recurring plasmid and long-read service demand, research-stage biopharma teams verifying constructs and vectors, and epigenetics teams needing native or phased methylation information. Small laboratories doing routine plasmid checks will serve as a counterexample: an outsourced nanopore service may already solve their job without instrument ownership [2].

Our working hypothesis is that a narrowly defined core-facility segment could be the first beachhead. Guelph's published service demonstrates one workable model, not market-wide demand [3]. The unresolved questions are who approves the purchase, whether recurring volume supports the total workflow cost, and which integrations and references make switching acceptable. Our agent will compare the candidates, recommend one defensible first segment and its minimum whole product, and identify what would overturn that choice. We exclude clinical diagnosis and regulated lot release to keep the decision research-focused.

## Five-lens strategy audit

### 1. Entrepreneurship and innovation - Drucker

ONT's opportunity connects new knowledge with process need. Reading native molecules enables long-read sequencing and modification detection; the commercial opportunity depends on whose existing process this improves [4], [5]. A core serving laboratories that need complete plasmid sequences may face an incongruity between selling individual Sanger reads and delivering the whole answer researchers want. Guelph reports replacing Sanger with a nanopore service that includes annotation and contamination analysis [3]. That example suggests customer value in a usable result, not merely more sequence. It does not establish that every core has the same unmet need. Following Drucker's focused approach, we should start with a recurring workflow problem and test its consequences, rather than build a strategy around everything nanopore technology can do. Purchasing episodes must establish whether the opportunity is consequential and reachable.

### 2. Value proposition - Levitt

ONT's generic product is a sequencing platform that converts DNA molecules into sequence data. For a pragmatic core, the expected product extends to dependable sample handling, interpretable reports, predictable turnaround, support, and an affordable operating workflow. ONT's clone-validation software supplies assembly, annotation, and per-base quality information, but requires computing resources and a configured software environment [6]. These pieces are not automatically a turnkey service. Augmented value could be combining long-read and native modification applications when that exceeds the particular buyer's normal expectations [4], [5]. A potential product is a packaged core-service offering with integrated reporting, billing, training, and reference cases; we propose it rather than claim it exists. Plasmidsaurus illustrates the competitive standard: customers can purchase an annotated result instead of assembling the whole product themselves [2].

### 3. Adoption and diffusion - Moore

We should locate the chasm by application, not declare ONT universally pre- or post-chasm. Its portable, real-time proposition suits users willing to explore new capabilities [4]. Guelph's routine service shows adoption in one institutional setting, while ONT's stated routine-use priority indicates that wider operational adoption remains a strategic task [1], [3]. Neither observation measures the adoption stage of all sequencing customers. Our candidate beachhead is cores with recurring demand for complete plasmid and selected long-read results, not all academic laboratories. Pragmatists need comparable operating references, an identifiable buyer, and a whole product that removes implementation risk. Biopharma and epigenetics remain competing hypotheses. Small laboratories may rationally stay with a nanopore service. A successful crossing therefore need not mean selling a sequencer to every end user.

### 4. Unpacking innovation - Christensen and Drucker

Nanopore sequencing is technically radical, but that does not automatically make every ONT application disruptive. MinION's portability and real-time output suggest a new-market foothold where centralized instruments were impractical [4]. Establishing disruption would require evidence about previously unserved customers and a trajectory into incumbent markets, not just a different scientific mechanism. In an established core, better long-read performance may instead sustain existing researchers' pursuit of more informative sequencing. Native modification detection adds another valued dimension, but PacBio also markets methylation alongside HiFi long reads [5], [7]. Our agent must specify the customer, performance measure, and alternative before classifying innovation. Drucker's practical implication is to test a small, present opportunity: whether a complete workflow improves a buyer's actual job enough to change purchasing behavior. Technical novelty alone cannot answer that question.

### 5. Positioning - Ries and Trout

The broad category is research sequencing, where Illumina remains the incumbent in one independent revenue-based market estimate [8]. That does not prove it leads every customer's mental ladder. ONT should not rely on a generic claim to be better sequencing or uniquely able to measure methylation: Illumina's 5-base offering and PacBio's current proposition contest that territory [7], [9]. A possible creneau is a dependable in-house service for complete constructs and selected long-read questions that existing workflows handle awkwardly. This is a positioning hypothesis, not an established association. Against outsourcing, the argument must explain when local control and service fit outweigh a ready-made report; against PacBio, it needs a specific whole-product distinction. Relevant buyer interviews and comparable operating evidence must support the position before we treat it as credible.

## Draft agent instructions - full text

**First draft - November 14, 2026.**

### 1. Challenge and course ideas

You are our marketing strategy adviser for ONT. Identify one research-use beachhead where nanopore sequencing solves a pressing problem for pragmatic buyers. Explain what whole product would make switching worthwhile, rather than assume better technology sells itself.

Compare cores with recurring plasmid and long-read service demand, research-stage biopharma construct-verification teams, and epigenetics teams needing native or phased modification information. Treat small-lab plasmid checks as a counterexample: outsourcing may already solve the job.

Use Drucker to identify the opportunity source; Levitt to distinguish generic, expected, augmented, and potential value; Moore to assess adoption, buyers, references, and whole-product gaps; Christensen to separate technical novelty from disruption; and Ries and Trout to test the category, incumbent, and credible opening.

### 2. Pushback and boundaries

Reject segments defined only by demographics, field, or company size. Require a job, buying situation, user, evaluator, and economic buyer. Challenge unsupported claims of disruption, chasm crossing, demand, or superiority, and positions competitors can credibly claim.

Include retaining the current workflow and outsourcing. A nanopore service can be ONT's channel while competing with in-house ownership. Exclude clinical diagnosis, GMP lot release, and advertising creative.

### 3. Context, research, and evidence

Use our problem brief, the five research notes in `agent_sources`, and `beachhead_map.html`. The notes contain unverified and snippet-only claims; the map contains placeholder scores, roles, and recommendations, not evidence.

Research beyond these files: current ONT, Illumina, PacBio, and sequencing-service pages; core-service menus; independent benchmarks; and customer accounts. Seek disconfirming evidence. Compare equivalent applications and versions, including total workflow cost rather than instrument price alone.

Cite material claims using IEEE-style numbers in order of first appearance and provide a References section with titles, URLs or filenames, and dates. Distinguish facts, vendor claims, independent views, customer accounts, inferences, and proposals. Preserve conflicts and unknowns; never invent numbers, sources, or interviews. One customer account is not market prevalence.

### 4. Outputs and weak answers

Return:

1. A sourced comparison of the three segments: job, buyers, alternatives, reason to switch, whole-product readiness, channel, cost, and uncertainties.
2. One recommended beachhead, why not the strongest alternative, its positioning, and a justified next segment. Screen fatal buyer, demand, whole-product, or competitive barriers before ranking; withhold a firm choice if none is defensible.
3. Required whole-product components and owners: ONT, a named partner, the customer, or an unresolved gap.
4. A first validation action, responsible role, proposed success/stop conditions, and evidence that would change the recommendation.

When evidence supports numerical presentation, fill the template's complete `STRATEGY` object without changing its structure or rendering code. Keep scores tagged `assumption` because they are judgments; cite their basis and do not turn missing evidence into neutral scores. The template's thresholds are project conventions, not measured market facts.

After we supply a permission-based, anonymized interview, rerun the same decision prompt and explain what changed. Weak answers are generic segments, benefit-only positioning, unsupported scores, or recommendations that ignore purchasing barriers and alternatives.

## References

[1] Oxford Nanopore Technologies, "Francis Van Parys outlines our priorities for customers in Oxford Nanopore's next phase of growth," 2026. Accessed: Nov. 14, 2026. [Online]. Available: [https://nanoporetech.com/news/francis-van-parys-outlines-our-priorities-for-customers-in-oxford-nanopore-s-next-phase-of-growth](https://nanoporetech.com/news/francis-van-parys-outlines-our-priorities-for-customers-in-oxford-nanopore-s-next-phase-of-growth)

[2] Plasmidsaurus, "Whole plasmid sequencing." Accessed: Nov. 14, 2026. [Online]. Available: [https://plasmidsaurus.com/plasmid](https://plasmidsaurus.com/plasmid)

[3] University of Guelph Advanced Analysis Centre, "Plasmid & PCR amplicon sequencing." Accessed: Nov. 14, 2026. [Online]. Available: [https://www.uoguelph.ca/aac/node/407](https://www.uoguelph.ca/aac/node/407)

[4] Oxford Nanopore Technologies, "MinION." Accessed: Nov. 14, 2026. [Online]. Available: [https://nanoporetech.com/products/sequence/minion](https://nanoporetech.com/products/sequence/minion)

[5] Oxford Nanopore Technologies, "Modified basecalling," Dorado documentation. Accessed: Nov. 14, 2026. [Online]. Available: [https://software-docs.nanoporetech.com/dorado/latest/basecaller/mods/](https://software-docs.nanoporetech.com/dorado/latest/basecaller/mods/)

[6] Oxford Nanopore Technologies, "Clone validation," EPI2ME documentation. Accessed: Nov. 14, 2026. [Online]. Available: [https://epi2me.nanoporetech.com/epi2me-docs/workflows/wf-clone-validation/](https://epi2me.nanoporetech.com/epi2me-docs/workflows/wf-clone-validation/)

[7] Pacific Biosciences, "Vega benchtop system." Accessed: Nov. 14, 2026. [Online]. Available: [https://www.pacb.com/vega/](https://www.pacb.com/vega/)

[8] S. Baker, "The state of the DNA sequencing market: Incredibly boring excitement," SanDiegOmics, Jun. 1, 2026. Accessed: Nov. 14, 2026. [Online]. Available: [https://sandiegomics.com/the-state-of-the-dna-sequencing-market-incredibly-boring-excitement/](https://sandiegomics.com/the-state-of-the-dna-sequencing-market-incredibly-boring-excitement/)

[9] Illumina, "Go big and go ome," Oct. 21, 2025. Accessed: Nov. 14, 2026. [Online]. Available: [https://www.illumina.com/company/news-center/feature-articles/go-big-and-go-ome-ASHG-2025.html](https://www.illumina.com/company/news-center/feature-articles/go-big-and-go-ome-ASHG-2025.html)