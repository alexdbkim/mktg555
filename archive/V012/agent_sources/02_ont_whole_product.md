# ONT whole product by candidate segment
Researched 2026-11-04 by a research subagent for the agent's source pack. Not yet human-verified.

How to read this file: "fetched" means the page was opened and read directly. "Snippet" means the claim comes only from a search-result summary, so treat it as lower confidence. Most product specs are ONT describing itself, so they are labelled [Vendor claim].

## Core offering (all segments)

**Instruments and list prices (US store, page undated, © 2008–2026; fetched)**
- MinION Mk1D: US$3,150 as a CapEx unit with 12 months of Standard Support. The "MinION Mk1D Pack" is US$5,150. [Vendor claim: WP-1] A search snippet showed a separate "MinION Starter Pack" at US$1,999 that the fetched page did not price. Treat this as an unresolved conflict.
- GridION, PromethION 24/48 and P2 Integrated (P2i) are priced on request. P2 Solo has support plans listed, but no device price appeared on the fetched page. [Vendor claim: WP-1]
- Flow cells: MinION/GridION DNA flow cell (FLO-MIN114, R10.4.1) is US$840 each. The PromethION DNA flow cell pack (FLO-PRO114M) is US$4,160. [Vendor claim: WP-1]
- Barcoding kits (V14): Rapid Barcoding 24 is US$840 and Rapid Barcoding 96 is US$1,160. Native Barcoding 24 is US$840 and Native Barcoding 96 is US$950. [Vendor claim: WP-1]
- Support plans are a recurring cost. Examples: P2 Solo Standard Support is US$2,100/yr, GridION Standard is US$7,250/yr, and P24 Standard is US$42,000/yr. Enhanced tiers cost more. [Vendor claim: WP-1]

**Chemistry and accuracy**
- Kit 14 / R10.4.1 is the current flow-cell generation in the store (FLO-MIN114). ONT positions it as simplex Q20+ (>99%) and duplex around Q30. [Vendor claim: WP-2, a 2022 document, possibly stale]
- One independent preprint (2025, D. melanogaster) reports a median duplex Q of 29.1 against 17.9 for simplex. Its simplex result is below ONT's Q20 headline. [Independent view: WP-12, snippet, not peer-reviewed]
- At London Calling (21 May 2026), ONT announced improved accuracy and speed, a "PromethION Plus Flow Cell" for higher output, new chemistry and workflows expected to ship May–July 2026, and work on consistency for regulated settings. [Vendor claim: WP-3, from an aggregator summary] I could not confirm whether the new chemistry has shipped or replaced R10.4.1/Kit 14. **Every accuracy figure in this file may already be outdated.**

**Software**
- Dorado (basecaller) supports modified-base calling for DNA 5mC, 5hmC, 4mC and 6mA, in both all-context and CpG-motif models. It also supports several RNA modifications. The docs make no accuracy claims, and not every model is available for every speed or version. [Vendor claim: WP-9, fetched]
- EPI2ME provides free Nextflow workflows, including wf-clone-validation and wf-aav-qc (see segments). [Fact: WP-4, WP-7]

**Ecosystem**
- Automation: Hamilton (pre-configured system for up to 24 libraries; NGS STAR for up to 96) is listed in ONT's compatible-products programme. [Vendor claim: WP-15, snippet]
- Tecan and ONT announced a walkaway LSK114-XL protocol on DreamPrep NGS in Feb 2023. At announcement it was a proof-of-concept tech note. [Fact: WP-16, fetched, 2023, possibly stale]
- Opentrons describes an ONT partnership for the OT-2. [Vendor claim: WP-17, snippet]
- Certified service providers: labs pay for lab certification plus per-instrument certification on GridION and PromethION. [Vendor claim: WP-18, snippet] A Service Provider Programme brochure dated Sep 2025 gives no pricing or LIMS details. [Vendor claim: WP-19, fetched]
- LIMS: QLIMS (commercial, compatible-products listing) and minoTour (open-source, academic) are available. I found no evidence of integration with Illumina Clarity or Benchling. That is "not found", not "does not exist". [Vendor claim: WP-20, snippet]
- Q-Line (regulated/applied line): ONT says it has ISO 9001:2015-certified manufacturing, version-locked kits, flow cells and software, and IQ/OQ/PQ support. Q-Line products are still RUO. [Vendor claim: WP-13, snippet; PDF returned 403] The Feb 2024 brochure said downstream analysis and modified-base detection were *not* covered by the ISO 9001 process. [Vendor claim: WP-14, snippet, may be stale] A 21 CFR Part 11 / GMP Annex 11 claim appeared only on a Chinese-language page. **Unverified.**

## Segment by segment

### 1. Sequencing core facilities
| Element | Status | Source |
|---|---|---|
| High-throughput instruments (GridION, P2i, P24/P48) | ONT provides (price on request) | WP-1 |
| Paid support tiers (Standard/Enhanced) | ONT provides | WP-1 |
| Service-provider certification and programme | ONT provides | WP-18, WP-19 |
| Library-prep automation | Partner provides (Hamilton, Tecan, Opentrons) | WP-15, WP-16, WP-17 |
| LIMS | Partner provides (QLIMS, minoTour); integration with Clarity/Benchling not found | WP-20 |
| Published per-sample pricing/cost model for cores | Not found | — |

### 2. Biopharma plasmid / viral-vector (AAV) verification
| Element | Status | Source |
|---|---|---|
| Whole-plasmid assembly and annotation workflow (wf-clone-validation) | ONT provides | WP-4 |
| AAV QC workflow (genome structure, truncations, Rep-Cap/helper/host contamination, ITR coverage, consensus) | ONT provides | WP-7 |
| Independent AAV QC data on MinION/P2 Solo | Independent user (Univ. Innsbruck core, LC26, ONT-hosted) | WP-8 |
| Version-locked, ISO 9001 Q-Line, IQ/OQ/PQ | ONT provides (RUO) | WP-13 |
| Analysis software inside a validated scope | Apparently missing as of Feb 2024; current status not verified | WP-14 |
| 21 CFR Part 11 / GMP documentation package, quality agreement | Not found (unverified claim only) | WP-13 |
| Automation for plasmid/AAV preps | Partner (generic ligation-kit automation; plasmid-specific scripts not found) | WP-15–17 |

### 3. Methylation / epigenetics labs
| Element | Status | Source |
|---|---|---|
| Native 5mC/5hmC/6mA/4mC calling in Dorado | ONT provides | WP-9 |
| Independent accuracy evidence (CpG vs oxBS; high WGBS correlation) | Independent (2024 studies) | WP-10, WP-11 |
| Modified-base detection under Q-Line quality scope | Apparently missing (Feb 2024) | WP-14 |
| Downstream differential-methylation analysis and statistics | Not found in this search (EPI2ME has methylation tooling; not checked) | — |
| Third-party analysis tools (e.g., Rockfish caller) | Partner/academic | WP-11 |

### 4. Small labs, routine plasmid checks
| Element | Status | Source |
|---|---|---|
| Low-capex device (MinION Mk1D, $3,150) and $840 flow cell | ONT provides | WP-1 |
| Rapid barcoding kit; up to 96 plasmids per MinION flow cell | ONT provides | WP-1, WP-5, WP-6 |
| Free, GUI-accessible clone-validation workflow | ONT provides | WP-4 |
| Handling of known error modes (homopolymers >8–9 bp, Dam/Dcm sites) | Missing at the product level; service providers advise Sanger follow-up | WP-21, WP-22 |
| Mail-in alternative (whole-plasmid services built on ONT) | Partner/competitor provides | WP-21, WP-22 |
| Low-cost single-sample consumable (Flongle) | Not found on the fetched price list | WP-1 |

## What this means for the beachhead decision
- **Hypothesis:** The plasmid and AAV verification segment has the most complete *analysis* whole product: two dedicated free workflows (WP-4, WP-7), plus independent LC26 AAV evidence (WP-8). The weak link is biopharma QA documentation (Part 11, validated software, quality agreements), which I could not verify (WP-13, WP-14).
- **Hypothesis:** For small labs, ONT's own whole product competes with mail-in services that already run on ONT (WP-21, WP-22). A ~$840 flow cell spread over up to 96 plasmids may lose to per-sample outsourcing when weekly volume is low. [Inference]
- **Hypothesis:** Cores have the most "partner-dependent" whole product (automation, LIMS). That fits Moore's warning that a pragmatist needs the integrations already done, so ONT may have to orchestrate partners before cores switch. [Inference]
- **Hypothesis:** Methylation labs get a unique *core* product (native modification calls, independently supported in WP-10 and WP-11). The surrounding analysis and validation pieces look thinner, so this may suit early adopters better than pragmatists. [Inference]
- **Hypothesis:** The May 2026 announcement of new chemistry and a focus on regulated settings (WP-3) may change the accuracy and QA picture. Re-check before finalising.

## Gaps and things we could not verify
- Current price of the P2 Solo device and the MinION Starter Pack. The $1,999 snippet conflicts with the $5,150 Mk1D Pack on the fetched page.
- Whether the May 2026 chemistry or flow cells shipped, and any new accuracy specs. Only an aggregator summary of the RNS was read.
- Q-Line 2026 brochure details (fetch blocked, HTTP 403). Part 11 / GMP claims are unverified. Whether ONT offers quality agreements or audit support to biopharma was not found.
- Current recommended plasmid kit. The docs link the older SQK-RBK004 protocol, while 2025 material says RBK114 (WP-4, WP-5).
- An independent, peer-reviewed nanopore-vs-Sanger plasmid accuracy study. The UNC multi-vendor comparison and the Bai et al. preprint were seen only through vendor summaries.
- Flongle availability and price, training course offerings, and a current list of certified service providers.
- Release versions and dates for EPI2ME workflows (not shown on the pages read).

## Sources
| ID | Title | Publisher | Published | Accessed | Type | URL | Why the agent needs it (one line) |
|---|---|---|---|---|---|---|---|
| WP-1 | Price List (US store) | ONT | Undated (© 2008–2026) | 2026-11-04 (fetched) | Vendor | https://store.nanoporetech.com/priceList.html | Device, flow cell, kit and support prices |
| WP-2 | Kit 14 sequencing and duplex basecalling | ONT | 2022-06-29 (stale) | 2026-11-04 (snippet) | Vendor | https://nanoporetech.com/document/kit-14-device-and-informatics | Basis for the Q20+/Q30 accuracy claims |
| WP-3 | London Calling Technology Update (RNS) | ONT via Investegate | 2026-05-21 | 2026-11-04 (fetched, summary only) | Vendor | https://www.investegate.co.uk/announcement/rns/oxford-nanopore-technologies--ont/london-calling-technology-update-/9579075 | Latest roadmap: new chemistry, PromethION Plus flow cell |
| WP-4 | wf-clone-validation documentation | ONT EPI2ME | Undated | 2026-11-04 (fetched) | Vendor | https://epi2me.nanoporetech.com/epi2me-docs/workflows/wf-clone-validation/ | Plasmid verification capabilities and limits |
| WP-5 | Plasmid validation data release | ONT EPI2ME | 2025-04 | 2026-11-04 (snippet) | Vendor | https://epi2me.nanoporetech.com/plasmid_2025.04/ | RBK114 kit for multiplexed plasmids |
| WP-6 | Plasmid sequencing workflow doc (po_1252 v2) | ONT | 2025-05-20 | 2026-11-04 (snippet) | Vendor | https://nanoporetech.com/api/assets/f/196663/x/099fb054c6/po_1252-en-_v2_20may2025_faw_digital.pdf | Up to 96 plasmids per MinION flow cell |
| WP-7 | wf-aav-qc (GitHub) | ONT epi2me-labs | Undated | 2026-11-04 (fetched) | Vendor | https://github.com/epi2me-labs/wf-aav-qc | AAV QC analysis scope |
| WP-8 | Scalable end-to-end QC of rAAV vectors (LC26 talk) | ONT site; presenter from Univ. Innsbruck | 2026-05-19 | 2026-11-04 (fetched) | Independent (ONT-hosted) | https://nanoporetech.com/resource-centre/nanopore-sequencing-enables-scalable-end-to-end-quality-control-and-capsid-library-profiling-of-recombinant-aav-vectors-lc26 | User evidence for the AAV segment |
| WP-9 | Dorado modified-base basecalling docs | ONT | Undated (© 2020–2025) | 2026-11-04 (fetched) | Vendor | https://software-docs.nanoporetech.com/dorado/latest/basecaller/mods | Which modifications are called natively |
| WP-10 | Comparison of long-read methylation detection methods (Genome Biology) | Genome Biology | 2024-03 | 2026-11-04 (snippet) | Independent | https://doaj.org/article/3a4e0a5518454358a898c2f417057ccb | Nanopore CpG calls agree with oxBS |
| WP-11 | Rockfish 5mC model (Nature Communications) | Nat Commun / PMC | 2024-07 | 2026-11-04 (snippet) | Independent | https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11222435/ | R10.4.1 5mC correlates highly with WGBS |
| WP-12 | R10.4.1 mitogenome assembly preprint | Research Square | 2025 | 2026-11-04 (snippet) | Independent (preprint) | https://www.researchsquare.com/article/rs-9835208/v1 | Independent simplex/duplex Q values |
| WP-13 | Q-Line brochure 2026 | ONT | 2026 | 2026-11-04 (snippet; 403) | Vendor | https://a.storyblok.com/f/196663/x/5361e15edf/q-line-brochure-2026.pdf | ISO 9001, version lock, IQ/OQ/PQ |
| WP-14 | Q-Line brochure Feb 2024 | ONT | 2024-02 | 2026-11-04 (snippet) | Vendor | https://a.storyblok.com/f/196663/x/cf3f1fc762/q-line-brochure_feb2024.pdf | Analysis and mod-calling excluded from ISO scope |
| WP-15 | Hamilton – Compatible Products Programme | ONT | Undated | 2026-11-04 (snippet) | Vendor | https://nanoporetech.com/about/partners/nanopore-compatible-products-programme/hamilton-company | Automation partner capacity |
| WP-16 | ONT and Tecan alliance | ONT | 2023-02-27 (stale) | 2026-11-04 (fetched) | Vendor | https://nanoporetech.com/news/news-oxford-nanopore-and-tecan-build-alliance-create-automated-seamless-and-fully | Walkaway library-prep automation |
| WP-17 | ONT partner spotlight | Opentrons | Undated | 2026-11-04 (snippet) | Partner | https://opentrons.com/our-partners/oxford-nanopore-technologies-partner-spotlight | Low-cost automation for small labs and cores |
| WP-18 | Nanopore Certification | ONT | Undated | 2026-11-04 (snippet) | Vendor | https://nanoporetech.com/products/services/certification | How service labs get certified |
| WP-19 | Service Provider Programme brochure | ONT | 2025-09-12 | 2026-11-04 (fetched) | Vendor | https://nanoporetech.com/resource-centre/core-lab-brochure | Offer to cores and service labs |
| WP-20 | QLIMS – Compatible Products Programme | ONT | Undated | 2026-11-04 (snippet) | Vendor | https://nanoporetech.com/about/partners/nanopore-compatible-products-programme/onq-software | LIMS integration status |
| WP-21 | Results Interpretation Guide / ONT error modes | Plasmidsaurus | Undated | 2026-11-04 (snippet; 404 on fetch) | Competitor/partner | https://plasmidsaurus.com/results_interpretation | Known plasmid error modes; mail-in alternative |
| WP-22 | Nanopore service FAQ | Eton Bioscience | Undated | 2026-11-04 (snippet) | Service provider | https://etonbio.com/nanopore/faq_nanopore.php | Sanger follow-up for homopolymers |
