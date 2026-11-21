# Agent source pack: ONT crossing the chasm

Research notes to upload to the strategy agent as training files. Compiled 2026-11-04 by four research subagents and reviewed in the main session. **Not yet human-verified:** read each file before uploading, and spot-check the claims you will lean on.

## Training-material register

Final-package item 3 requires every file given to the agent, with one line on why it is there. Each research file contains its own full source table (92 sources in total), with a one-line "why the agent needs it" for every source.

| File | Sources | Why the agent needs it |
|---|---|---|
| [01_ont_company_strategy.md](01_ont_company_strategy.md) | CO-1 to CO-12 | ONT's own stated segments, revenue mix, growth trends, and financial constraints, so the agent tests its beachhead against what ONT says it is prioritizing and can afford. |
| [02_ont_whole_product.md](02_ont_whole_product.md) | WP-1 to WP-22 | What ONT, its partners, or nobody provides for each candidate segment (Levitt's whole product and Moore's whole-product gaps), with list prices. |
| [03_alternatives.md](03_alternatives.md) | ALT-1 to ALT-20 | The market and product alternatives each segment would compare ONT against (Illumina, PacBio, mail-in services, Sanger, EM-seq, Roche SBX). |
| [04_segment_evidence.md](04_segment_evidence.md) | SEG-1 to SEG-25 | Customer voice and adoption barriers per segment, plus suggested jobs-to-be-done interview questions. |
| [05_crossing_the_chasm_framework.md](05_crossing_the_chasm_framework.md) | CTC-1 to CTC-13 | Moore's framework as a decision method: his nine-point beachhead checklist (from two of his own slide decks), showstopper screening, whole product and next-pin logic, buyer roles mapped to life-science tools, critiques, and ready-made pushback rules for the instructions. |
| [06_market_scans_digest.md](06_market_scans_digest.md) | R10–R62 (map); SCAN IDs in `research_scans/` | Added Nov 18. What changed after Nov 4: how cores respond to the Sanger decline, the price to beat, what a core plasmid service must match, competitor moves, ONT's stated priority and the funding climate. |
| [07_service_providers.md](07_service_providers.md) | R63–R70 (map) | Added Nov 18. Who sells ONT-based services, ONT's 44-listing provider directory (only 4 in the US), and providers as ONT's won customer, its channel and a rival to cores. |
| [08_customer_evidence.md](08_customer_evidence.md) | R80–R97 (map) | Added Nov 20. Published customer voice (core directors, provider users, papers) mapped to the eight criteria. Not our interview. |
| [source_register.md](source_register.md) | every R# | Added Nov 20. What each source actually says, how well it was checked, and which map claims rest on it. Rules: [SOURCE_DOCUMENTATION.md](SOURCE_DOCUMENTATION.md). |

The full upload list for the agent, with a one-line reason for each file, is in [`final_package/training_materials_register.md`](../final_package/training_materials_register.md). Still to create: the anonymized interview transcript.

## How the evidence is labelled

Every finding carries one of: **Fact**, **Vendor claim** (a company describing itself, including its case studies), **Independent view**, **Customer voice** (an anecdote from one person or thread), or **Inference** (reasoning with no source). Source tables also say whether the page was read in full or only seen as a search snippet; snippet-only claims are lower confidence. The agent's instructions should tell it to respect these labels.

## Where the four files converge (hypotheses, not conclusions)

1. **Small labs doing routine plasmid checks have already switched, but to services, not to owning ONT.** Plasmidsaurus, Eurofins, and GENEWIZ run ONT for about $15 per plasmid with roughly one-day turnaround. ONT books this demand in a segment it is not prioritizing. Treat these services as ONT's channel, not as a beachhead or a rival.
2. **Sequencing core facilities look like the strongest research-use head pin.** ONT's own H1 2026 investor deck names genome centres, biobanks, and core labs as its research target. Some cores have dropped Sanger for in-house nanopore plasmid services, and each core reaches many labs. **Against it:** research-segment growth fell to 5.4% because of grant-funding pressure; Illumina is adding methylation and long-range products to the NovaSeq X machines cores already own; and the core whole product depends heavily on partners (automation, LIMS).
3. **Biopharma plasmid and AAV QC is the bigger prize, but probably a later pin.** ONT's BioPharma revenue grew about 30% in FY2025, and ONT has free analysis workflows for both jobs. But pragmatists cannot find peer references because partners keep their work confidential, GMP-ready documentation is unverified, and PacBio leads the accuracy argument (although its finances are weak).
4. **Methylation looks like a differentiator, not a beachhead.** Native modification calling is real and independently supported, but EM-seq is a cheaper, credible incumbent, and ONT itself presents methylation as a feature across segments.
5. **Every segment needs analysis and reporting that do not require a bioinformatician.**

This points away from the placeholder call in `beachhead_map.html` (biopharma first). The agent should make that call from the evidence; the map's placeholder data was invented only to demonstrate the layout.

## Framework check on the beachhead map

File 05 finds that `beachhead_map.html` only partly matches Moore. Compelling reason to buy, whole-product readiness, and next-pin leverage are faithful. "Weakness of the current alternative" covers only half of Moore's competition item. "Reachability and references" merges target customer with distribution, and "word of mouth" is not one of his criteria. Partners and allies, and pricing, are missing. Most importantly, a weighted average lets a fatal weakness be averaged away, whereas Moore screens first on four showstoppers (target customer, compelling reason to buy, whole product, competition; per book summaries). Revise the map's criteria before the agent fills it.

## Verify before relying on these

- **Moore details from summaries only:** the showstopper split, the "whole product deliverable in about 90 days" test, the "win about half of new orders" size rule, and the scenario steps come from book summaries, not the book itself (file 05). Check them against the course reading.

- **Accuracy claims:** ONT's Q20+/Q30 figures come from a 2022 document. ONT announced new chemistry shipping May-July 2026 (WP-3); confirm what actually shipped.
- **MinION price conflict:** a snippet shows a US$1,999 starter pack; the price page read in full lists US$5,150 (WP-1).
- **Q-Line / GMP documentation:** the 2026 brochure blocked automated access, so the 21 CFR Part 11 and GMP claims are unverified (WP-13, WP-14).
- **Dead links:** WP-18 (ONT certification page) and WP-21 (Plasmidsaurus results guide) returned 404 on 2026-11-04; their claims rest on search snippets.
- **SEG-13** (2026 review on nanopore for lot release) was only seen through a mirror; the official DOI link is substituted, but the title and content still need checking.
- **Biggest shared gap:** no evidence anywhere on **who approves sequencing purchases, and how**, in any segment. That is the interview's job.
