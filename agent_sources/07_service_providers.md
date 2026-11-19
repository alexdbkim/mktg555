# 07. Nanopore service providers: customer, channel and rival

**Purpose for the agent:** who sells sequencing services built on ONT, how they fit Moore's model, and what that means for the "cores as next pin" hypothesis. The research was done on Nov 18, 2026. A research agent did a first pass, and ONT's directory was re-read by hand. Map source numbers (R#) refer to `V067/assets/strategy.js`.

**Labels:** Fact, Vendor claim, Independent view, Customer voice, Inference. Each source row says whether it was fetched or snippet-only.

## 1. ONT's own provider directory (Fact, fetched in full Nov 18, 2026)

https://nanoporetech.com/about/partners/sequencing-service-providers (R63)

- **44 listings:**
  - **21 are academic, hospital or public institutes:** CNAG, FGCZ Zurich, EPFL, Genome Institute of Singapore, McGill, Monash, QIMR, two QUT units, UCSD, Guelph, Alberta, Bern, Birmingham, Edinburgh, Nottingham, UZH, Murdoch, HES-SO, King Faisal hospital and the Zurich blood service.
  - **The rest are companies:** Plasmidsaurus (3 regional listings), Novogene (3), Source Genomics, MicrobesNG, Microsynth, IGATech, Nonacus, ProtaGene, Angstrom Innovation, Renew Biotechnologies, Flow Genomics, Next Level Genomics, Longseq, Apical Scientific, PT Genetika, Benagen, Biomarker Technologies, Xi'an Haorui and MPGI (classification unclear).
- **Only 4 listings are in the US:** Plasmidsaurus Americas, Angstrom Innovation, Renew Biotechnologies and the UCSD Center for Microbiome Innovation. That's one US academic unit. Seven listings are in Switzerland.
- **Not listed, though they sell nanopore services:** Eurofins, GenScript, GENEWIZ/Azenta, Macrogen, Quintara and CD Genomics. **The directory is opt-in, not a census.**
- **Programme features:** researchers can filter by region, technique and service type, or ask ONT to match them with a provider. Providers can buy advanced workflow training and show a "Workflow-Trained" badge. Certification is per lab plus per instrument; prices aren't public, and the old store certification page returns 404.

## 2. Providers (selection)

| Provider | Where | Nanopore services | Price / turnaround | Other platforms | In ONT directory | Status |
|---|---|---|---|---|---|---|
| Plasmidsaurus | US, EU, APAC | Plasmid, linear, bacterial genome, RNA-seq | ~$15 plasmid; overnight claim | None found | Yes (3) | Vendor claim; tech doc fetched |
| Eurofins Genomics | Global | Plasmid ($15/$30/$60 up to 300 kb), culture/colony ($20), linear, PCR, bacterial genome, AAV | 1–2 business days | Sanger, short-read | No | Fetched |
| GenScript | US, China | Plasmid ($15–$60) | 2 business days | Short-read plasmid from $10 | No | Fetched |
| GENEWIZ / Azenta | US, global | Colony-EZ, Plasmid-EZ, PCR-EZ | No list price; same day or next morning, 6 labs | Sanger, Illumina | No | Fetched |
| Novogene | China, UK, Singapore | Long-read WGS, methylation, transcripts, plasmid (UK £12) | 1 day (UK plasmid) | PacBio, short-read | Yes (3) | Plasmid page spot-checked; others snippet |
| Source Genomics | UK | Plasmid, methylation WGS, RNA, microbial | Quote; plasmid data within 12 h (claim) | Illumina, AVITI | Yes; states ONT certification | Fetched |
| Angstrom Innovation | US (Bay Area) | Nanopore DNA, microbial | Same-day drop-box pickup | Not checked | Yes | Directory text only |
| Flow Genomics | Canada | Nanopore DNA, microbial | National drop-box network | Not checked | Yes | Directory text only |
| MicrobesNG | UK | Microbial genomes, metagenomics | Not checked | Short-read, hybrid | Yes | Directory text only |

No ONT service was found for Psomagen, Admera, MedGenome or Full Circle Labs.

## 3. Scale and ONT's statements

- **ONT FY2025 results (2 Mar 2026; Fact, fetched; R70):** Applied Industrial revenue was £27.5m (12.3% of total), up 27.2%, credited to synthetic-biology workflows.
- **ONT H1 2026 (Fact; R30):** Industrial was £13.7m, up 6.2%. ONT defines the segment as customers using sequencing in an industrial or service setting.
- **ONT management, March 2026 conference (snippet):** tied Industrial growth to synthetic-biology users and service providers, and named Plasmidsaurus as a success.
- **FY2024 baseline (snippet):** a multi-year contract expansion with Plasmidsaurus.
- **Plasmidsaurus (Vendor claim via the ASeq newsletter, Jan 2025; R68):** $40M ARR. The newsletter estimates 73–100 staff. PitchBook lists about $29M raised and a Primordium merger; sources disagree on the date (snippet).
- **Plasmidsaurus RNA-seq (Independent news, GenomeWeb Nov 2025, snippet only; R69):** core heads are uneasy about losing routine volume and expertise. A co-founder called the service barely profitable.

## 4. Risks to the provider channel

- **Multi-platform providers:** the largest outsourcers run several platforms and can shift volume. GenScript already sells a cheaper short-read plasmid option.
- **PacBio:** it keeps cutting Vega run time and cost, and runs its own certified service-provider directory (snippet).
- **MGI CycloneSEQ:** blocked in 8 European territories for now; not blocked in the US or Asia.
- **Thin margins:** roughly $15 per plasmid. Slowing Industrial growth suggests the routine-plasmid pin is maturing.
- **Unknowns:** no ONT supply problems or provider complaints were found, but absence of evidence isn't evidence of satisfaction.

## 5. Analysis (Inference; the team's reading, not sourced fact)

1. **Two roles at once.** For routine plasmid checks, the provider is the customer ONT has already won: a B2B buyer whose business runs on ONT's whole product. For bench labs, it's the channel that integrates and delivers that whole product. Plasmidsaurus, with its Addgene partnership, is the reference account.
2. **The same providers are a rival to cores.** They're expanding into RNA-seq and bacterial genomes. "Cores as next pin" only works if cores do work that mail-in can't, rather than $15 plasmids.
3. **ONT's directory already treats cores as providers**, but mostly outside the US. A sharper next-pin framing: enroll US cores as certified ONT providers for non-routine work (methylation WGS, ultra-long reads, full-length RNA). This matches ONT's Jefferies priority.
4. **Concentration risk.** Growth depends on a few large providers, and the biggest outsourcers aren't in the directory and keep alternatives in hand.
5. **Proposed tiers of outreach:**
   - Directory listing and workflow training for cores and small providers.
   - Strategic-account management for the multi-platform outsourcers.
   - Provider success stories as references in core outreach.

## Gaps

- Certification prices.
- Plasmidsaurus's sample volume (its official price is $15 for <25 kb, checked Nov 18).
- What was said at the Jefferies talk (check the replay).
- Prices for Quintara, Macrogen and SeqCenter.
- How many US cores run ONT services without being listed.
