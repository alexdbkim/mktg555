// Saved research-use draft. Edit data only; null is unknown and all numerical scores are judgments.
const STRATEGY = {
  "title": "Oxford Nanopore: where to cross the chasm",
  "subtitle": "Which pragmatist segment should ONT win first in research sequencing, and what whole product does it need?",
  "recommendation": {
    "segmentId": "core",
    "call": "ONT has already crossed where partners package the whole product: routine plasmid checks via mail-in services and outbreak surveillance in decentralized settings. The next pin is institutional cores that are rebuilding plasmid and long-read service menus, matching ONT's own stated research target (genome centres, biobanks, core labs). But only cores that can hold users against $15 mail-in services qualify: NC State's 2026 Sanger exit sent users to outside vendors, not to nanopore. ONT's real choice is whether to equip cores to compete with its own mail-in channel. Research biopharma is the strongest alternative; this stays a hypothesis until a core purchasing episode is validated.",
    "short": "Next pin: institutional cores with enough plasmid and long-read volume to match mail-in speed. ONT has crossed only where partners package the whole product; the open choice is whether to equip cores to compete with its own mail-in channel."
  },
  "showstopperFloor": 1,
  "criteria": [
    {
      "id": "target",
      "label": "Target customer",
      "showstopper": true,
      "weight": 4,
      "help": "An identifiable, funded economic buyer who owns the problem."
    },
    {
      "id": "reason",
      "label": "Compelling reason to buy",
      "showstopper": true,
      "weight": 5,
      "help": "A broken workflow causing pain now, not a cool capability."
    },
    {
      "id": "whole",
      "label": "Whole product",
      "showstopper": true,
      "weight": 4,
      "help": "The minimum set of products and services to deliver the outcome is available soon."
    },
    {
      "id": "compete",
      "label": "Competition",
      "showstopper": true,
      "weight": 3,
      "help": "The market alternative is painful and no entrenched rival owns the niche."
    },
    {
      "id": "partners",
      "label": "Partners and allies",
      "showstopper": false,
      "weight": 3,
      "help": "Named partners can fill the whole-product gaps."
    },
    {
      "id": "channel",
      "label": "Distribution",
      "showstopper": false,
      "weight": 2,
      "help": "A channel this buyer already buys through."
    },
    {
      "id": "price",
      "label": "Pricing",
      "showstopper": false,
      "weight": 2,
      "help": "Whole-product cost is not an obstacle against the alternative."
    },
    {
      "id": "next",
      "label": "Next target customer",
      "showstopper": false,
      "weight": 3,
      "help": "Winning here knocks over adjacent pins."
    }
  ],
  "earlyMarket": [
    {
      "name": "Long-read genomics researchers",
      "note": "Visionary users; population-scale programmes are now pulling this toward routine use (in the chasm)."
    },
    {
      "name": "Field and outbreak sequencing",
      "note": "Crossed in decentralized and outbreak settings, largely through partner-built workflows (see By application)."
    }
  ],
  "segments": [
    {
      "id": "core",
      "name": "Institutional sequencing cores",
      "job": "Offer researchers a reliable menu of sequencing services, including plasmid and long-read work, at predictable cost and turnaround.",
      "roles": {
        "user": "Core staff scientist",
        "technical": "Core director",
        "economic": "Core director with institutional finance"
      },
      "alternative": "Illumina (and now Roche AXELIOS) for short reads; PacBio Revio or Vega for long reads; mail-in nanopore services or a neighboring core for plasmids",
      "scores": {
        "target": {
          "s": 4,
          "tag": "assumption",
          "note": "Core leadership may influence purchasing; the actual budget holder and approval chain need a recent purchasing episode. Nov 14, 2026 market scan: the FY27 budget request again proposes NIH cuts and a 15% indirect-cost cap; Congress and courts have resisted, but capital-approval uncertainty persists. Nov 15-17 scans: NIH is on a stopgap at FY26 levels through Dec 11, 2026, and analysts say forward funding cut new awards in 2026. Core capital decisions are likely slow this quarter. ONT's Nov 17 investor talk names research WGS with methylation as its research priority without naming cores, so the core is best framed as the place that priority gets delivered."
        },
        "reason": {
          "s": 3,
          "tag": "assumption",
          "note": "One published core service is a useful example; recurring demand and Sanger displacement across other cores are unverified. Nov 14, 2026 market scan: Sanger exits continue (NC State ended Sanger in Feb 2026, saying other providers are cheaper, and referred users to Sanger vendors Eton and GENEWIZ; a UC Davis facility closed in 2023). Neither pointed users to an in-house nanopore plasmid service. Sanger decline is not yet evidence of ONT adoption. Nov 15-18 scans: cores answer the Sanger decline three ways. Some host a mail-in drop box instead of sequencing (Warwick; Iowa, which also runs ONT in-house). Some run their own ONT plasmid service at mail-in speed (MGH, next business day, Sanger kept; Dartmouth, 1-2 days). Lower-volume cores batch weekly (ANU, AUD $30). Volume may be the condition that qualifies a core. OHSU's Vollum Sanger core also closed (June 2025, snippet). Fred Hutch (Seattle) runs a $15 in-house ONT plasmid service with a Eurofins drop box in the same building, so its users choose between the two daily."
        },
        "whole": {
          "s": 3,
          "tag": "assumption",
          "note": "Instruments and workflows exist; LIMS and billing fit are uneven."
        },
        "compete": {
          "s": 2,
          "tag": "assumption",
          "note": "Incumbent workflows, PacBio and outsourced results are credible alternatives; compare equivalent research questions and workflow versions. Nov 14, 2026 market scan: several cores run PromethION next to PacBio Revio (NYU, Missouri). PacBio cut Vega's run price to $995 and says over 90% of Q3 2026 Vega shipments went to new customers, while its cash fell from $279.5M to $199.4M in nine months. Nov 16-18 scans: cores adding long reads in 2026 sometimes choose PacBio Vega, not ONT (Emory lists Vega only; Miami University uses it self-service). Counter-example: Dartmouth's core is ONT-only. Roche AXELIOS lists at $750k and targets about 100 research placements in year one, with first buyers being large genome centres. ONT's European injunction removes MGI's low-price nanopore rival in 8 territories for now. The note now argues for a lower score; the team decides."
        },
        "partners": {
          "s": 3,
          "tag": "assumption",
          "note": "Automation and LIMS partners exist but need orchestrating. Example: Volta Labs automates PromethION library prep under ONT's Compatible Products Programme (May 2026), marketed to clinical labs, not cores. Nov 18 research: ONT's service-provider directory lists 44 providers, about half of them academic cores, so ONT already treats cores as providers. But only one US academic unit is listed, although US cores such as MGH, Dartmouth and Iowa run ONT services."
        },
        "channel": {
          "s": 4,
          "tag": "assumption",
          "note": "Concentrated buyers reachable by direct sales and user groups."
        },
        "price": {
          "s": 3,
          "tag": "assumption",
          "note": "Compare equivalent usable outputs and total workflow cost. Current local costs and volumes are unknown. Nov 14, 2026 market scan: mail-in whole-plasmid lists at $15 with same-day results (Eurofins, vendor claim) vs. $19.50 academic and $25 commercial at Guelph's core. Nov 16-17 scans: ANU charges AUD $30 per plasmid, weekly. Novogene's ONT-powered UK mail-in service lists £12, one day. Sanger stays cheap per read ($5 at UTHSC). Cornell's PromethION recharges run $2,900 / $3,625 / $4,750 (internal / academic / industry) per sample. Nov 18 check: high-volume cores now price at or below mail-in. MGH charges $14.39 per sample to external academics and Fred Hutch $15 internal ($26.35 external). Price parity is achievable at volume, so the price gap mainly hurts low-volume cores (ANU AUD $30, Guelph $19.50)."
        },
        "next": {
          "s": 5,
          "tag": "assumption",
          "note": "Each core exposes many labs; a working core playbook transfers to other cores."
        }
      },
      "gaps": [
        {
          "item": "High-throughput instruments and plasmid workflow",
          "status": "has"
        },
        {
          "item": "LIMS, billing, and automation integration",
          "status": "partner"
        },
        {
          "item": "References from comparable cores running it routinely",
          "status": "missing"
        },
        {
          "item": "Mail-in parity: AB1, GenBank and contamination estimate outputs, sizes above 25 kb, next-day results",
          "status": "missing"
        },
        {
          "item": "ONT-authored core plasmid workflow, recharge template and app notes (none in ONT's Nov 2026 uploads)",
          "status": "missing"
        },
        {
          "item": "US cores enrolled in ONT's service-provider programme (1 US academic unit among 44 listings)",
          "status": "missing"
        }
      ],
      "position": {
        "target": "sequencing core directors",
        "need": "have recurring demand for complete plasmid and selected long-read results",
        "category": "an in-house, ONT-based plasmid and long-read service",
        "benefit": "keeps routine plasmid and long-read work, and its recharge revenue, inside the institution",
        "alternative": "sending users to $15 mail-in services or a neighboring core",
        "difference": "offers what mail-in cannot: local consultation, bundling with other core services and internal billing. It cannot win on price alone"
      },
      "unlocks": [
        {
          "name": "Epigenetics teams served by a core",
          "via": "proposed application expansion; additional workflow validation needed"
        }
      ],
      "evidenceRefs": [
        "R3",
        "R2",
        "R6",
        "R7",
        "R10",
        "R12",
        "R13",
        "R14",
        "R16",
        "R17",
        "R30",
        "R37",
        "R47",
        "R50",
        "R45",
        "R46",
        "R51",
        "R54",
        "R55",
        "R56",
        "R63",
        "R69",
        "R71",
        "R72"
      ],
      "levitt": [
        {
          "text": "Flow cells, kits and a GridION or PromethION that turn plasmid and long-read samples into reads.",
          "refs": [
            "R4"
          ]
        },
        {
          "text": "What a core's users already get from mail-in: an annotated whole-plasmid result in about a day for roughly $15-20, easy drop-off and internal recharge billing. Miss any of these and users leave for a vendor.",
          "refs": [
            "R10",
            "R3",
            "R2"
          ]
        },
        {
          "text": "What mail-in can't easily match: consultation on failed or unusual constructs, bundling plasmid checks with long-read, methylation or RNA work on the same platform, and data that stays on campus.",
          "refs": [
            "R3",
            "R23"
          ]
        },
        {
          "text": "Proposed, not existing: an ONT-supplied core plasmid service kit with validated prep, EPI2ME reports the core can brand, LIMS and billing hooks, plain guidance on known error sites so users stop ordering Sanger confirmations, and a network of peer cores.",
          "refs": [
            "R6"
          ]
        }
      ]
    },
    {
      "id": "biopharma",
      "name": "Research-stage biopharma teams",
      "job": "Confirm a plasmid or viral vector is exactly right before it goes into an expensive downstream step.",
      "roles": {
        "user": "Molecular biology scientist",
        "technical": "Platform or analytical lead",
        "economic": "Department budget owner; exact approval path unverified"
      },
      "alternative": "Sanger primer walking, PacBio, or an outside whole-plasmid or AAV service",
      "scores": {
        "target": {
          "s": 3,
          "tag": "assumption",
          "note": "The research team's purchasing authority is unresolved; regulated QA approval is not assumed."
        },
        "reason": {
          "s": 4,
          "tag": "assumption",
          "note": "A wrong construct can waste weeks of downstream work."
        },
        "whole": {
          "s": 2,
          "tag": "assumption",
          "note": "Research analysis workflows exist, but local reporting, compute, turnaround and integration fit need validation."
        },
        "compete": {
          "s": 3,
          "tag": "assumption",
          "note": "PacBio's accuracy proposition and outsourced results require a job-specific comparison; no blanket accuracy leader is established here. Nov 14, 2026 market scan: GENEWIZ, which sells both platforms, again reports GridION and Revio comparable for AAV QC (2026 poster, snippet only). PacBio added compliance controls to Vega."
        },
        "partners": {
          "s": 3,
          "tag": "assumption",
          "note": "Some biopharma partners exist; they rarely allow public references."
        },
        "channel": {
          "s": 3,
          "tag": "assumption",
          "note": "Direct sales; long evaluation cycles."
        },
        "price": {
          "s": 4,
          "tag": "assumption",
          "note": "Avoided downstream rework may be valuable; willingness to pay and actual costs are not measured."
        },
        "next": {
          "s": 4,
          "tag": "assumption",
          "note": "Another research construct application might be adjacent; regulated lot release is outside scope."
        }
      },
      "gaps": [
        {
          "item": "Research construct analysis workflow",
          "status": "has"
        },
        {
          "item": "Research reporting and local compute integration",
          "status": "partner"
        },
        {
          "item": "Comparable research-team operating references",
          "status": "missing"
        }
      ],
      "position": {
        "target": "research-stage construct and vector teams",
        "need": "need a trustworthy construct result before a costly research step",
        "category": "an in-house construct verification workflow",
        "benefit": "could provide an interpretable in-house answer on a useful research timeline",
        "alternative": "Sanger primer walking or an outside service",
        "difference": "local control is a hypothesis to test against an outsourced usable result"
      },
      "unlocks": [
        {
          "name": "Other research construct workflows",
          "via": "proposed workflow reuse, not regulated release"
        }
      ],
      "evidenceRefs": [
        "R6",
        "R2",
        "R7",
        "R17",
        "R22"
      ],
      "levitt": [
        {
          "text": "Sequencer, kits and analysis software for plasmid and vector reads.",
          "refs": [
            "R4",
            "R6"
          ]
        },
        {
          "text": "A full-length construct or vector result the team trusts, with documented error behavior, fast enough to avoid weeks of downstream rework, and data that stays in-house.",
          "refs": [
            "R6"
          ]
        },
        {
          "text": "Structural detail Sanger misses (truncations, mixtures, ITR integrity for AAV) and same-day answers on the team's own bench.",
          "refs": [
            "R22"
          ]
        },
        {
          "text": "A research-grade construct QC pack that could later grow into validated QC. Regulated lot release stays outside this project.",
          "refs": [
            "R17"
          ]
        }
      ]
    },
    {
      "id": "methyl",
      "name": "Methylation and epigenetics labs",
      "job": "Measure DNA modifications without a separate conversion workflow.",
      "roles": {
        "user": "Postdoc or graduate researcher",
        "technical": "Lab bioinformatician",
        "economic": "PI, from grant budget"
      },
      "alternative": "Bisulfite or enzymatic (EM-seq) conversion on short-read platforms",
      "scores": {
        "target": {
          "s": 3,
          "tag": "assumption",
          "note": "Many independent PIs; no single buyer. Nov 17-18 scans: methylation-enabled WGS is ONT's named research priority, and its Nov 2026 uploads include a multiplex methylation WGS protocol and an application note. Vendor support is growing, which partly offsets PacBio's 5hmC parity."
        },
        "reason": {
          "s": 3,
          "tag": "assumption",
          "note": "Native calling is valued, but EM-seq is good enough for many."
        },
        "whole": {
          "s": 2,
          "tag": "assumption",
          "note": "Calling exists; analysis standards are still settling. Nov 14, 2026 market scan: an independent 2026 benchmark (Nature Communications, read via news summary) found newer default Dorado models miss more CpG calls than older ones, so labs need model-version guidance."
        },
        "compete": {
          "s": 2,
          "tag": "assumption",
          "note": "PacBio and conversion-based short-read methods are credible alternatives; compare the specific research question. Nov 16 scan: PacBio Vega added a 5hmC caller (Aug 2026), so native 5hmC is no longer ONT-only on benchtop long-read systems."
        },
        "partners": {
          "s": 2,
          "tag": "assumption",
          "note": "Few named analysis partners for this job."
        },
        "channel": {
          "s": 2,
          "tag": "assumption",
          "note": "Fragmented buyers; often reached through cores."
        },
        "price": {
          "s": 3,
          "tag": "assumption",
          "note": "Grant budgets are under pressure."
        },
        "next": {
          "s": 3,
          "tag": "assumption",
          "note": "Could lead to translational epigenetics."
        }
      },
      "gaps": [
        {
          "item": "Native modification detection",
          "status": "has"
        },
        {
          "item": "Agreed analysis and reporting standards",
          "status": "missing"
        },
        {
          "item": "Independent concordance data reviewers trust",
          "status": "partner"
        },
        {
          "item": "Model-version guidance for routine CpG calling",
          "status": "missing"
        }
      ],
      "position": {
        "target": "epigenetics PIs",
        "need": "need native or phased modification information for a specific research question",
        "category": "a native methylation sequencing method",
        "benefit": "reads sequence and modifications in the same run",
        "alternative": "bisulfite or EM-seq conversion",
        "difference": "native long-range context may matter for this job; competitors also offer methylation information"
      },
      "unlocks": [
        {
          "name": "Another epigenetics team with the same job",
          "via": "proposed relevant peer reference"
        }
      ],
      "evidenceRefs": [
        "R5",
        "R7",
        "R9",
        "R11",
        "R56",
        "R57",
        "R58"
      ],
      "levitt": [
        {
          "text": "Native reads with modification calls from the same run.",
          "refs": [
            "R5"
          ]
        },
        {
          "text": "Methylation calls that agree with bisulfite or EM-seq standards, with clear guidance on which model version to use: a 2026 benchmark found newer default models miss more CpG calls.",
          "refs": [
            "R11"
          ]
        },
        {
          "text": "Phased and long-range methylation, and 5mC versus 5hmC, from a single run without conversion.",
          "refs": [
            "R5",
            "R9"
          ]
        },
        {
          "text": "A standard analysis and reporting pipeline that reviewers and collaborators accept without debate.",
          "refs": [
            "R11"
          ]
        }
      ]
    },
    {
      "id": "small",
      "name": "Small labs with routine plasmid checks",
      "job": "Get a trustworthy plasmid sequence back quickly and cheaply.",
      "roles": {
        "user": "Graduate student",
        "technical": "Lab manager",
        "economic": "PI"
      },
      "alternative": "Mail-in whole-plasmid services, many of which already run ONT; ONT-powered mail-in now from several providers (Plasmidsaurus and Eurofins at $15, Novogene in the UK at £12); Sanger at $3.50-$5 per read for partial insert checks",
      "scores": {
        "target": {
          "s": 2,
          "tag": "assumption",
          "note": "Numerous but small, scattered budgets."
        },
        "reason": {
          "s": 1,
          "tag": "assumption",
          "note": "Mail-in services already solve the job well."
        },
        "whole": {
          "s": 2,
          "tag": "assumption",
          "note": "The lab would have to own prep, analysis, and upkeep."
        },
        "compete": {
          "s": 1,
          "tag": "assumption",
          "note": "Outsourced usable results may remove the need to own a device; current price and turnaround require checking."
        },
        "partners": {
          "s": 3,
          "tag": "assumption",
          "note": "ONT-powered services can be channels for ONT and alternatives to in-house instrument ownership. Nov 14, 2026 market scan: the channel keeps widening, with a Plasmidsaurus–Addgene partnership (Mar 2026) and an EU RNA-seq hub."
        },
        "channel": {
          "s": 3,
          "tag": "assumption",
          "note": "Easy to reach, low order value."
        },
        "price": {
          "s": 1,
          "tag": "assumption",
          "note": "Owning loses to per-sample outsourcing at low volume. An ONT MinION flow cell lists at $840 and a MinION Mk1D at $3,150, so ownership only pays off at steady volume."
        },
        "next": {
          "s": 2,
          "tag": "assumption",
          "note": "Wins here mostly grow the service providers."
        }
      },
      "gaps": [
        {
          "item": "Low-cost instrument",
          "status": "has"
        },
        {
          "item": "Someone in the lab to own the workflow",
          "status": "missing"
        },
        {
          "item": "A reason to stop outsourcing",
          "status": "missing"
        }
      ],
      "position": {
        "target": "small academic labs",
        "need": "need plasmid checks back fast",
        "category": "a benchtop sequencer",
        "benefit": "gives answers on their own schedule",
        "alternative": "mail-in plasmid services",
        "difference": "no shipping wait"
      },
      "unlocks": [],
      "evidenceRefs": [
        "R2",
        "R4",
        "R10",
        "R19",
        "R27",
        "R55",
        "R53",
        "R64",
        "R65",
        "R68"
      ],
      "levitt": [
        {
          "text": "A MinION and flow cells.",
          "refs": [
            "R4"
          ]
        },
        {
          "text": "A cheap, fast, correct plasmid answer with no instrument to maintain. Mail-in services already deliver this.",
          "refs": [
            "R10",
            "R2"
          ]
        },
        {
          "text": "Answers on their own bench and schedule, which only pays off at high, steady volume.",
          "refs": [
            "R26"
          ]
        },
        {
          "text": "Little beyond what services already provide, which is why small labs are the counterexample, not the beachhead.",
          "refs": [
            "R2"
          ]
        }
      ]
    }
  ],
  "firstMove": "First validate a recent purchase or outsourcing episode with a relevant core decision-maker. Establish who approved it, recurring demand, usable-result cost, integration barriers and the alternatives considered. A wider set of three to five conversations is proposed, not yet conducted. A second conversation with a nanopore service provider (or a core listed in ONT's directory) would test the channel side of the call.",
  "killCriteria": [
    "Core directors say users prefer mail-in services, so an in-house service cannot recover its cost.",
    "Funding pressure means cores are cutting, not adding, services this year.",
    "The interview shows end-user labs, not core directors, actually decide which platform gets used.",
    "Cores retiring Sanger send plasmid users to other cores or mail-in vendors (including on-site drop boxes) rather than launching an in-house nanopore service. NC State's 2026 exit (users sent to Sanger vendors) and drop boxes at Warwick and Iowa point this way; MGH and Dartmouth point the other way."
  ],
  "ignored": [
    "Clinical diagnosis and regulated GMP lot release: outside this research-use decision.",
    "Unsupported superiority, disruption, demand and chasm-crossing claims. Vendor descriptions can document an offering, not independently prove its value.",
    "Segments defined only by field, title, demographics or size, without a job and buying situation.",
    "Funding, press, shipment counts or technical novelty as proof of application-specific adoption.",
    "Market size as a substitute for a compelling reason to switch. Include current workflows and outsourcing."
  ],
  "sources": [
    {
      "id": "CO",
      "label": "ONT company strategy and market stage",
      "url": "agent_sources/01_ont_company_strategy.md",
      "date": "researched 2026-11-04",
      "type": "Research-note bundle",
      "verification": "Compiled 2026-11-04; unverified and snippet-only material included",
      "limitation": "A research lead is not an independently verified source or a market-wide finding.",
      "supports": "Background research leads, not proof of the draft score.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "WP",
      "label": "ONT whole product by segment",
      "url": "agent_sources/02_ont_whole_product.md",
      "date": "researched 2026-11-04",
      "type": "Research-note bundle",
      "verification": "Compiled 2026-11-04; unverified and snippet-only material included",
      "limitation": "A research lead is not an independently verified source or a market-wide finding.",
      "supports": "Background research leads, not proof of the draft score.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "ALT",
      "label": "Alternatives to owning ONT",
      "url": "agent_sources/03_alternatives.md",
      "date": "researched 2026-11-04",
      "type": "Research-note bundle",
      "verification": "Compiled 2026-11-04; unverified and snippet-only material included",
      "limitation": "A research lead is not an independently verified source or a market-wide finding.",
      "supports": "Background research leads, not proof of the draft score.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "SEG",
      "label": "Customer evidence and adoption barriers",
      "url": "agent_sources/04_segment_evidence.md",
      "date": "researched 2026-11-04",
      "type": "Research-note bundle",
      "verification": "Compiled 2026-11-04; unverified and snippet-only material included",
      "limitation": "A research lead is not an independently verified source or a market-wide finding.",
      "supports": "Background research leads, not proof of the draft score.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "CTC",
      "label": "Crossing the Chasm as a decision method",
      "url": "agent_sources/05_crossing_the_chasm_framework.md",
      "date": "researched 2026-11-04",
      "type": "Research-note bundle",
      "verification": "Compiled 2026-11-04; unverified and snippet-only material included",
      "limitation": "A research lead is not an independently verified source or a market-wide finding.",
      "supports": "Background research leads, not proof of the draft score.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "I1",
      "label": "Customer interview (anonymized)",
      "url": "",
      "date": "not yet conducted",
      "type": "Interview pending",
      "verification": "Not conducted",
      "limitation": "A research lead is not an independently verified source or a market-wide finding.",
      "supports": "Background research leads, not proof of the draft score.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R1",
      "label": "ONT customer adoption and integration priorities",
      "url": "https://nanoporetech.com/news/francis-van-parys-outlines-our-priorities-for-customers-in-oxford-nanopore-s-next-phase-of-growth",
      "type": "Vendor statement",
      "limitation": "Corporate priorities do not establish demand in a particular niche.",
      "segments": [
        "core",
        "biopharma",
        "methyl"
      ],
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Checkpoint reference; external claim not reverified in this design revision",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R2",
      "label": "Plasmidsaurus whole-plasmid service",
      "url": "https://plasmidsaurus.com/plasmid",
      "type": "Vendor offering",
      "limitation": "Service availability does not establish current local cost or that every customer should outsource.",
      "segments": [
        "core",
        "biopharma",
        "small"
      ],
      "date": "live, checked 2026-11-18",
      "verification": "Fetched 2026-11-18 by a research agent: $15 for standard whole plasmid (<25 kb), under one day",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R3",
      "label": "Guelph plasmid and PCR amplicon service",
      "url": "https://www.uoguelph.ca/aac/node/407",
      "type": "Institutional service account",
      "limitation": "One core's price list ($19.50 academic, $25 commercial, next day, runs Tue/Thu); not prevalence, authority or economics across cores.",
      "segments": [
        "core"
      ],
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Fetched and checked 2026-11-14 (primary source)",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R4",
      "label": "MinION research platform",
      "url": "https://nanoporetech.com/products/sequence/minion",
      "type": "Vendor offering",
      "limitation": "Device characteristics are not evidence of segment demand or superiority.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ],
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Checkpoint reference; external claim not reverified in this design revision",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R5",
      "label": "Dorado modified-base calling",
      "url": "https://software-docs.nanoporetech.com/dorado/latest/basecaller/mods/",
      "type": "Vendor documentation",
      "limitation": "A supported model does not ensure independent concordance, workflow acceptance or a suitable research result.",
      "segments": [
        "methyl",
        "core"
      ],
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Checkpoint reference; external claim not reverified in this design revision",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R6",
      "label": "EPI2ME clone-validation workflow",
      "url": "https://epi2me.nanoporetech.com/epi2me-docs/workflows/wf-clone-validation/",
      "type": "Vendor documentation",
      "limitation": "Software availability is not a turnkey service; compute, configuration, reporting and integration still matter.",
      "segments": [
        "core",
        "biopharma"
      ],
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Checkpoint reference; external claim not reverified in this design revision",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R7",
      "label": "PacBio Vega and methylation proposition",
      "url": "https://www.pacb.com/vega/",
      "type": "Competitor vendor offering",
      "limitation": "Competitor claims need application/version-matched comparison, not automatic equivalence or superiority.",
      "segments": [
        "core",
        "biopharma",
        "methyl"
      ],
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Checkpoint reference; external claim not reverified in this design revision",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R9",
      "label": "Illumina 5-base sequencing proposition",
      "url": "https://www.illumina.com/company/news-center/feature-articles/go-big-and-go-ome-ASHG-2025.html",
      "type": "Competitor vendor offering",
      "limitation": "Contests blanket methylation uniqueness, not every native or phased research requirement.",
      "segments": [
        "core",
        "methyl"
      ],
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Checkpoint reference; external claim not reverified in this design revision",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R8",
      "label": "The state of the DNA sequencing market",
      "url": "https://sandiegomics.com/the-state-of-the-dna-sequencing-market-incredibly-boring-excitement/",
      "date": "Jun. 1, 2026; cited in checkpoint Nov. 14, 2026",
      "type": "Independent market commentary",
      "verification": "Checkpoint reference; not independently reverified in this design revision",
      "limitation": "An independent revenue estimate does not establish leadership in every application's buyer category.",
      "supports": "Broad incumbent context, not the target buyer's mental ladder or a numerical segment score.",
      "segments": [
        "core",
        "biopharma",
        "methyl"
      ]
    },
    {
      "id": "R10",
      "label": "Eurofins $15 whole-plasmid sequencing",
      "url": "https://eurofinsgenomics.com/en/products/nanopore-sequencing/whole-plasmid-sequencing",
      "date": "undated page (footer 2024); checked 2026-11-14",
      "type": "Vendor offering",
      "verification": "Fetched and checked 2026-11-14 (primary source)",
      "limitation": "Standard 2.5–25 kb is $15; typical turnaround one business day from receipt. List price, not a quote.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R11",
      "label": "Comprehensive benchmarking of tools for nanopore-based detection of DNA methylation (Kulkarni et al., Nat Commun 17:8685)",
      "url": "https://doi.org/10.1038/s41467-026-75183-6",
      "date": "2026-07-15",
      "type": "Peer-reviewed paper",
      "verification": "Fetched and checked 2026-11-14 (primary source); abstract and CpG results read",
      "limitation": "Benchmark predates Dorado v6.0 models; tests callers, not whole lab workflows.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "methyl",
        "core"
      ]
    },
    {
      "id": "R12",
      "label": "NC State GSL: Sunsetting Sanger sequencing and fragment genotyping",
      "url": "https://research.ncsu.edu/gsl/?p=1471",
      "date": "effective 2026-02-02",
      "type": "Institutional notice",
      "verification": "Fetched and checked 2026-11-14 (primary source)",
      "limitation": "Says other providers are cheaper and refers users to Eton Biosciences and GENEWIZ for Sanger; no nanopore option mentioned.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R13",
      "label": "UC Davis: UCDNA Sequencing Facility closure (June 2023)",
      "url": "https://dnaseq.ucdavis.edu/news/ucdna-sequencing-facility-closure",
      "date": "2023-06-30",
      "type": "Institutional notice",
      "verification": "Snippet-only (page returned 403); corrected 2026-11-14 from an earlier misattribution to the DNA Technologies Core",
      "limitation": "A 2023 closure; older than the other signals and the destination of users is not confirmed.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R14",
      "label": "UC Riverside adds PromethION 24 and P2 services",
      "url": "https://lists.ucr.edu/pipermail/iigb_all/attachments/20260715/3a22e962/attachment-0001.pdf",
      "date": "2026-07-15",
      "type": "Institutional notice",
      "verification": "Snippet-only in the Nov 14 scan; page not fully read",
      "limitation": "Adding capacity is not evidence of plasmid-service volume or economics.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R15",
      "label": "NYU Langone Genome Technology Center",
      "url": "https://med.nyu.edu/research/scientific-cores-shared-resources/genome-technology-center",
      "date": "undated; checked 2026-11-14",
      "type": "Institutional service page",
      "verification": "Snippet-only in the Nov 14 scan; page not fully read",
      "limitation": "Lists platforms, not usage share between them.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R16",
      "label": "University of Missouri Genomics Core long-read sequencing",
      "url": "https://mugenomicscore.missouri.edu/long_read_sequencing.html",
      "date": "undated; checked 2026-11-14",
      "type": "Institutional service page",
      "verification": "Snippet-only in the Nov 14 scan; page not fully read",
      "limitation": "Lists platforms, not usage share between them.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R17",
      "label": "PacBio Vega: faster runs, more HiFi data, compliance controls",
      "url": "https://www.pacb.com/press_releases/pacbio-announces-faster-runs-up-to-50-more-hifi-data-and-new-compliance-controls-for-the-vega-system/",
      "date": "2026-08-05",
      "type": "Competitor vendor offering",
      "verification": "Fetched and checked 2026-11-14 (primary source)",
      "limitation": "Competitor claim: 60 to 90 Gb per run and run price $1,100 to $995 (about 40% lower cost per Gb); compare application-matched outputs.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core",
        "biopharma",
        "methyl"
      ]
    },
    {
      "id": "R18",
      "label": "PacBio Q3 2026 financial results (Form 8-K, Ex. 99.1)",
      "url": "https://www.sec.gov/Archives/edgar/data/0001299130/000129913026000133/earnings8-kxex991xq3x26.htm",
      "date": "2026-11-04",
      "type": "Company filing (competitor)",
      "verification": "Fetched and checked 2026-11-14 (primary source)",
      "limitation": "Company-reported results; Vega placements are not usage or share data.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core",
        "biopharma"
      ]
    },
    {
      "id": "R19",
      "label": "Addgene and Plasmidsaurus strategic partnership",
      "url": "https://www.globenewswire.com/news-release/2026/03/24/3261153/0/en/Addgene-and-Plasmidsaurus-Announce-Strategic-Partnership-to-Scale-Sequencing-for-Leading-Plasmid-Repository.html",
      "date": "2026-03-24",
      "type": "Vendor announcement",
      "verification": "Snippet-only in the Nov 14 scan; page not fully read",
      "limitation": "Partnership announcement, not volume data.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R20",
      "label": "NIH indirect costs policy: recent developments (CRS IN12516)",
      "url": "https://www.everycrsreport.com/reports/IN12516.html",
      "date": "2026-04-17",
      "type": "Policy report",
      "verification": "Snippet-only in the Nov 14 scan; page not fully read",
      "limitation": "Funding policy context, not a measure of core purchasing.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R21",
      "label": "Roche AXELIOS 1 rollout in Asia Pacific",
      "url": "https://macaubusiness.com/roche-opens-up-new-possibilities-for-genomic-research-in-asia-pacific-with-next-generation-sequencing-technology/",
      "date": "~2026-11",
      "type": "Competitor vendor announcement",
      "verification": "Snippet-only in the Nov 14 scan; page not fully read",
      "limitation": "Regional launch news; no US core placements shown.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R22",
      "label": "GENEWIZ ASGCT 2026 AAV NGS poster",
      "url": "https://web.genewiz.com/hubfs/05-2026%20ASGCT%20Posters/GENEWIZ%20Poster%20ASGCT%202026%20AAV%20NGS.pdf",
      "date": "~2026-05",
      "type": "Service-provider poster",
      "verification": "Snippet-only in the Nov 14 scan; page not fully read; PDF text not extracted",
      "limitation": "Provider sells both platforms; conclusions unverified.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "biopharma"
      ]
    },
    {
      "id": "R23",
      "label": "MD Anderson ATGC nanopore sequencing service",
      "url": "https://www.mdanderson.org/research/research-resources/core-facilities/advanced-technology-genomics-core/services-and-fees/nanopore-sequencing.html",
      "date": "current page; researched 2026-11-04",
      "type": "Institutional service page",
      "verification": "Snippet-only in the Nov 4 source pack (SEG-18)",
      "limitation": "Service listing, not usage volume.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R24",
      "label": "Boston Children's IDDRC launches PromethION 24",
      "url": "https://iddrc.org/?p=11654",
      "date": "2025",
      "type": "Institutional news",
      "verification": "Snippet-only in the Nov 4 source pack (SEG-19)",
      "limitation": "Launch announcement, not usage volume.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R25",
      "label": "Michigan State RTSF Sanger sample requirements",
      "url": "https://rtsf.natsci.msu.edu/genomics/sample-requirements/sanger-sequencing-sample-requirements.aspx",
      "date": "undated; researched 2026-11-04",
      "type": "Institutional service page",
      "verification": "Snippet-only in the Nov 4 source pack (SEG-7)",
      "limitation": "Snippet says Sanger is ending and cites Plasmidsaurus; page not fully read.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R26",
      "label": "Barcode-free multiplex plasmid sequencing (Uematsu & Baskin, eLife)",
      "url": "https://elifesciences.org/articles/88794",
      "date": "2025-04-25 (figures from 2023 preprint)",
      "type": "Peer-reviewed paper",
      "verification": "Fetched in the Nov 4 source pack (SEG-2)",
      "limitation": "Prices date from 2023–2025; check current list prices.",
      "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
      "segments": [
        "small",
        "core"
      ]
    },
    {
      "id": "R27",
      "label": "Oxford Nanopore store price list",
      "url": "https://store.nanoporetech.com/priceList.html",
      "date": "undated; checked 2026-11-14",
      "type": "Vendor price list",
      "verification": "Fetched and checked 2026-11-14 (primary source)",
      "limitation": "List prices (MinION/GridION flow cell $840; MinION Mk1D $3,150); excludes discounts, labor and compute.",
      "supports": "Instrument and consumable cost context.",
      "segments": [
        "small",
        "core",
        "biopharma"
      ]
    },
    {
      "id": "R28",
      "label": "GENEWIZ Plasmid-EZ whole-plasmid sequencing",
      "url": "https://www.genewiz.com/public/services/whole-plasmid-sequencing/plasmid-ez-sequencing",
      "date": "undated; checked 2026-11-14",
      "type": "Vendor offering",
      "verification": "Fetched and checked 2026-11-14 (primary source); price not shown (a $10 promotion seen only in a snippet)",
      "limitation": "Turnaround claim only; same price for any plasmid size.",
      "supports": "Mail-in competitor benchmark.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R29",
      "label": "ONT interim results, six months to 30 June 2026",
      "url": "https://www.directorstalkinterviews.com/wp-content/uploads/2026/08/ont-interim-results-for-the-six-months-ended-30-june-2026-rns.pdf",
      "date": "2026-08-19",
      "type": "Company results (RNS, via mirror PDF)",
      "verification": "Fetched and read 2026-11-14 in full",
      "limitation": "Company-reported; revenue by customer type, not by application.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R30",
      "label": "ONT H1 2026 results presentation",
      "url": "https://nanoporetech.com/api/assets/f/196663/x/3eb76db2d2/ont-h1-26-results-presentation-final.pdf",
      "date": "2026-08",
      "type": "Company presentation",
      "verification": "Fetched and read 2026-11-14",
      "limitation": "Vendor strategy and market-size estimates (SAM) are claims, not measurements.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R31",
      "label": "ONT annual results for the year ended 31 Dec 2025",
      "url": "https://a.storyblok.com/f/196663/x/eb9b67d55c/oxford-nanopore-annual-results-for-the-year-ended-31-december-2025-2-march-2026.pdf",
      "date": "2026-03-02",
      "type": "Company results",
      "verification": "Fetched and read 2026-11-14",
      "limitation": "Public-health revenue sits inside Research and isn't disclosed separately.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R32",
      "label": "ONT for infectious disease detection and surveillance in Africa: scoping review (Bastug et al.)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12263285/",
      "date": "2025-07-15",
      "type": "Peer-reviewed review",
      "verification": "Fetched and read 2026-11-14",
      "limitation": "Published studies, not a census of routine lab use.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R33",
      "label": "SARS-CoV-2 sequencing capacity in US public health laboratories: 2024 survey",
      "url": "https://aphl.org/resources/resource-detail/sars-cov-2-sequencing-capacity-in-us-public-health-laboratories-2024-survey-report",
      "date": "2025-07",
      "type": "Independent survey (APHL)",
      "verification": "Fetched and read 2026-11-14",
      "limitation": "42 US labs; platform counts overlap.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R34",
      "label": "Clear Labs Clear Dx (ONT sequencer inside an automated system)",
      "url": "https://www.clearlabs.com/wp-content/uploads/2022/08/APHL-2021-Clear-Labs-Poster.pdf",
      "date": "2021-2023",
      "type": "Partner vendor claim",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "Vendor poster; shows a partner-supplied whole product.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R35",
      "label": "WHO rapid communication: targeted NGS for drug-resistant TB",
      "url": "https://www.who.int/publications/i/item/9789240076372",
      "date": "2023-07",
      "type": "Guideline (WHO)",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "Endorsement, not deployment numbers; clinical use is outside this project's scope.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "biopharma"
      ]
    },
    {
      "id": "R36",
      "label": "Deeplex Myc-TB user guide (Illumina-based alternative)",
      "url": "https://www.illumina.com/content/dam/illumina/gcs/assembled-assets/marketing-literature/deeplex-myc-tb-user-manual/user-guide-genoscreen-deeplex-myc-tb.pdf",
      "date": "2023-03",
      "type": "Competitor vendor document",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "Competing WHO-listed product.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "biopharma"
      ]
    },
    {
      "id": "R37",
      "label": "Core-facility whole-plasmid services (UNSW Ramaciotti; Monash, Jan 2026)",
      "url": "https://www.unsw.edu.au/science/ramaciotti/services/whole-plasmid-sequencing",
      "date": "2025-2026",
      "type": "Institutional service pages",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "Examples of cores launching services, not a count of cores.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R38",
      "label": "ONT and UK Biobank epigenetic dataset (50,000 samples)",
      "url": "https://nanoporetech.com/news/oxford-nanopore-and-uk-biobank-to-create-world-s-first-epigenetic-dataset-targeting-the-causes-of-cancer-dementia-complex-disease",
      "date": "2024-11-26",
      "type": "Vendor announcement",
      "verification": "Snippet-only 2026-11-14; page not fully read; H1 2026 progress confirmed in R29",
      "limitation": "A flagship project, not market-wide adoption.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core",
        "methyl"
      ]
    },
    {
      "id": "R39",
      "label": "Scalable nanopore sequencing of human genomes (NIH CARD preprint)",
      "url": "https://www.biorxiv.org/content/10.1101/2023.01.12.523790v2.full.pdf",
      "date": "2023",
      "type": "Scientific preprint",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "One programme; preprint.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R40",
      "label": "Ultrarapid nanopore genome sequencing in a critical care setting (Gorzynski et al., NEJM)",
      "url": "https://doi.org/10.1056/NEJMc2112090",
      "date": "2022-01-12",
      "type": "Peer-reviewed letter",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "12 patients; clinical, outside this project's scope.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R41",
      "label": "Lonza and ONT launch direct RNA sequencing for GMP mRNA QC",
      "url": "https://nanoporetech.com/news/lonza-and-oxford-nanopore-technologies-launch-direct-rna-sequencing-solution-for-gmp-mrna-quality-control",
      "date": "2026-05-20",
      "type": "Vendor announcement",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "Launch, not independent validation; GMP is outside this project's scope.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "biopharma"
      ]
    },
    {
      "id": "R42",
      "label": "Full-length nanopore vs Illumina 16S comparison (Frontiers in Microbiology)",
      "url": "https://www.frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2025.1633360/full",
      "date": "2025",
      "type": "Peer-reviewed paper",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "One comparison; Illumina V3-V4 remains the common benchmark.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R43",
      "label": "Using mobile sequencers in an academic classroom (eLife)",
      "url": "https://elifesciences.org/articles/14258",
      "date": "2016",
      "type": "Peer-reviewed paper",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "Feasibility study; no commercial significance.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "small"
      ]
    },
    {
      "id": "R44",
      "label": "QC sequencing technologies at Addgene",
      "url": "https://blog.addgene.org/qc-sequencing-technologies-at-addgene",
      "date": "undated",
      "type": "Independent account (repository blog)",
      "verification": "Snippet-only 2026-11-14; page not fully read",
      "limitation": "Describes one repository's QC choice.",
      "supports": "Evidence for the by-application crossing verdicts.",
      "segments": [
        "small",
        "core"
      ]
    },
    {
      "id": "R45",
      "label": "Plasmid & microbe sequencing: Plasmidsaurus drop box and PO route (University of Warwick)",
      "url": "https://warwick.ac.uk/fac/sci/lifesci/tic/genomics/plasmid_microbe/",
      "date": "2024-08-29 (last revised)",
      "type": "Institutional service page",
      "verification": "Fetched and spot-checked 2026-11-18",
      "limitation": "Page revised 2024; current status not confirmed.",
      "supports": "A university facility routes plasmid work to a mail-in vendor instead of running it in-house.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R46",
      "label": "Plasmidsaurus sequencing drop box (Iowa Institute of Human Genetics)",
      "url": "https://humangenetics.medicine.uiowa.edu/plasmidsaurus-sequencing",
      "date": "undated (fees eff. 2026-03-01)",
      "type": "Institutional service page",
      "verification": "Fetched and spot-checked 2026-11-18; linked long-read and fee pages also read",
      "limitation": "One institute; drop-box volumes not reported.",
      "supports": "Weekly mail-in drop box beside the institute's own ONT long-read service (PromethION $1,150 per flow cell).",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R47",
      "label": "Rapid plasmid sequencing (MGH CCIB DNA Core)",
      "url": "https://dnacore.mgh.harvard.edu/new-cgi-bin/site/pages/rapid_plasmid_sequencing_main.jsp",
      "date": "2026 (FY27 rates from 2026-10-01)",
      "type": "Institutional service page",
      "verification": "Fetched and spot-checked 2026-11-18; rate pages not read, so no price",
      "limitation": "Purified DNA only, plasmids up to 25 kb; price not captured.",
      "supports": "A high-volume academic core runs an in-house ONT plasmid service with next-business-day results and still lists Sanger.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R48",
      "label": "Full plasmid sequencing (ANU John Curtin School of Medical Research)",
      "url": "https://jcsmr.anu.edu.au/full-plasmid-sequencing",
      "date": "undated",
      "type": "Institutional service page",
      "verification": "Fetched and spot-checked 2026-11-18",
      "limitation": "Australian core; prices in AUD.",
      "supports": "Core PromethION plasmid service at AUD $30 with weekly batching (Wednesday in, Monday out): slower and dearer than mail-in.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R49",
      "label": "Oxford Nanopore sequencing service and prices (Cornell BRC)",
      "url": "https://www.biotech.cornell.edu/core-facilities-brc/services/minion-sequencing-oxford-nanopore",
      "date": "undated",
      "type": "Institutional price list",
      "verification": "Fetched by the 2026-11-16 scan; not re-checked",
      "limitation": "Run recharges, not a plasmid price.",
      "supports": "Tiered PromethION run recharges: $2,900 internal / $3,625 academic / $4,750 industry for one sample.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R50",
      "label": "Genomics Shared Resource sequencing and plasmid/amplicon service (Dartmouth)",
      "url": "https://geiselmed.dartmouth.edu/gsr/sequencing/",
      "date": "FY2027 rates",
      "type": "Institutional price list",
      "verification": "Fetched and spot-checked 2026-11-18; linked plasmid page also read",
      "limitation": "Plasmid price not posted; external rates by quote.",
      "supports": "ONT-only core: PromethION $1,264 and MinION $954 per flow cell (internal FY2027); ONT plasmid service with 1-2 day turnaround.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R51",
      "label": "ENBRC Genomics Core pricing overview (Emory University)",
      "url": "https://enbrc.emory.edu/genomicscore/rates/index.html",
      "date": "2026-08-03",
      "type": "Institutional price list",
      "verification": "Fetched and spot-checked 2026-11-18",
      "limitation": "One core; PacBio prices not posted.",
      "supports": "A core adding long reads in 2026 lists PacBio Vega only; ONT is not offered.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R52",
      "label": "Miami University's new DNA sequencer opens doors for student researchers",
      "url": "https://miamioh.edu/news/2026/04/miami-universitys-new-dna-sequencer-opens-doors-for-student-researchers.html",
      "date": "2026-04-08",
      "type": "Customer voice (institutional news)",
      "verification": "Fetched by the 2026-11-18 scan; not re-checked",
      "limitation": "University news story; the ~$1,100 run cost comes from a 2025 snippet.",
      "supports": "PacBio Vega reaches smaller institutions as a self-service instrument.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R53",
      "label": "Molecular Resource Center price list (UTHSC)",
      "url": "https://uthsc.edu/research/institutional-cores/mrc/price-list.php",
      "date": "FY26 (eff. 2025-07-01)",
      "type": "Institutional price list",
      "verification": "Fetched by the 2026-11-17 scan; not re-checked",
      "limitation": "One core.",
      "supports": "Sanger plasmid at $5 per sample; no long-read service.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R54",
      "label": "Whole Plasmid Sequencing technical documentation PS-0002-E v1.2 (Plasmidsaurus)",
      "url": "https://plasmidsaurus.com/technical-documentation/plasmid",
      "date": "2026-09-22",
      "type": "Vendor claim (service provider)",
      "verification": "Fetched and spot-checked 2026-11-18",
      "limitation": "Vendor's own specification; turnaround and price not on this page.",
      "supports": "The mail-in augmented product a core must match: up to 300 kb, GenBank, AB1, FASTA, per-base data and an E. coli contamination estimate; colony/culture input via a separate ZeroPrep service.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R55",
      "label": "PlasmidGo whole-plasmid sequencing (Novogene Europe)",
      "url": "https://web.novogene.com/plasmidgo",
      "date": "undated (2026)",
      "type": "Vendor claim (service provider)",
      "verification": "Fetched and spot-checked 2026-11-18",
      "limitation": "List price; max size stated only as 'tens of kilobases'.",
      "supports": "A second large provider launches ONT-powered mail-in plasmid sequencing in the UK at £12 with one-day turnaround.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R56",
      "label": "Oxford Nanopore at Jefferies Global Healthcare Conference (transcript)",
      "url": "https://www.investing.com/news/transcripts/oxford-nanopore-at-jefferies-global-healthcare-conference-sharper-focus-93CH-5032375",
      "date": "2026-11-17",
      "type": "Vendor claim (third-party transcript)",
      "verification": "Fetched by the 2026-11-17 scan; speaker names in the transcript are wrong, check the replay",
      "limitation": "Third-party transcript; management statements are claims.",
      "supports": "ONT names research WGS with methylation as its research priority; cores and plasmid work are not mentioned.",
      "segments": [
        "core",
        "methyl"
      ]
    },
    {
      "id": "R57",
      "label": "Oxford Nanopore document repository (items Oct 19-Nov 12, 2026)",
      "url": "https://nanoporetech.com/resources/document-repository",
      "date": "2026-10-19 to 2026-11-12",
      "type": "Vendor content",
      "verification": "Fetched by the 2026-11-18 scan; first page only, not re-counted",
      "limitation": "First listing page only; a tally, not a strategy statement.",
      "supports": "ONT's recent protocols and app notes cover methylation WGS and biopharma, with nothing for core plasmid services.",
      "segments": [
        "core",
        "methyl"
      ]
    },
    {
      "id": "R58",
      "label": "New CEO for PacBio, updated chemistry for Vega system (Diagnostics World News)",
      "url": "https://www.diagnosticsworldnews.com/news/2026/08/07/new-ceo-for-pacbio--updated-chemistry-for-vega-system",
      "date": "2026-08-07",
      "type": "Vendor claim (competitor, via trade press)",
      "verification": "Fetched by the 2026-11-16 scan; not re-checked",
      "limitation": "Shipping status of the 5hmC caller not confirmed.",
      "supports": "PacBio Vega adds 5hmC calling, matching Revio.",
      "segments": [
        "methyl"
      ]
    },
    {
      "id": "R59",
      "label": "Roche launches Axelios gene sequencer (Reuters, via WDEZ)",
      "url": "https://wdez.com/?p=961888",
      "date": "2026-06-29",
      "type": "Independent news + customer voice",
      "verification": "Fetched by the 2026-11-16 scan; syndicated copy",
      "limitation": "Syndicated copy of a Reuters story.",
      "supports": "AXELIOS lists at $750k and targets about 100 research placements in year one; a core voice expects pragmatists to wait.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R60",
      "label": "Preliminary injunction against MGI Tech GmbH (ONT RNS)",
      "url": "https://www.investegate.co.uk/announcement/rns/oxford-nanopore-technologies--ont/preliminary-injunction-against-mgi-tech-gmbh/9773972",
      "date": "2026-09-16",
      "type": "Company announcement",
      "verification": "Fetched by the 2026-11-16 scan; territories per Pinsent Masons commentary",
      "limitation": "Preliminary; may change on appeal.",
      "supports": "Removes MGI's lower-priced nanopore rival (CycloneSEQ) from 8 European territories for now.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R61",
      "label": "Congress extends government funding through December 11 (Harvard Office for Federal Relations)",
      "url": "https://ofr.harvard.edu/news/2026/09/congress-extends-government-funding-through-december-11",
      "date": "2026-09",
      "type": "Fact (policy summary)",
      "verification": "Snippet-only 2026-11-15; NIH notice NOT-OD-26-131 returned an error",
      "limitation": "Policy summary; purchasing effect is an inference.",
      "supports": "NIH runs at FY26 levels through Dec 11, 2026; upward award adjustments wait for FY27.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R62",
      "label": "Untangling the outlook for NIH funding (Capstone DC)",
      "url": "https://capstonedc.com/insights/healthcare-insights/untangling-the-outlook-for-nih-funding-and-its-impact-on-pharma/",
      "date": "2026-10-12",
      "type": "Independent view (policy analyst)",
      "verification": "Fetched by the 2026-11-16 scan; no award counts",
      "limitation": "Analyst view.",
      "supports": "Forward funding cut the number of new NIH awards in 2026 and expands in 2027.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R63",
      "label": "Sequencing service providers directory and programme (Oxford Nanopore)",
      "url": "https://nanoporetech.com/about/partners/sequencing-service-providers",
      "date": "live, accessed 2026-11-18",
      "type": "Vendor directory",
      "verification": "Fetched 2026-11-18; all 44 listings read",
      "limitation": "Listing is opt-in; it is not a complete map of who sells ONT-based services.",
      "supports": "44 listings: about half academic, hospital or public institutes; 4 in the US, one of them academic. Eurofins, GenScript and GENEWIZ are absent. Providers can buy workflow training and show a 'Workflow-Trained' badge.",
      "segments": [
        "core",
        "small"
      ]
    },
    {
      "id": "R64",
      "label": "Nanopore sequencing services and prices (Eurofins Genomics)",
      "url": "https://eurofinsgenomics.com/en/products/nanopore-sequencing/",
      "date": "live",
      "type": "Vendor claim (service provider)",
      "verification": "Fetched 2026-11-18 by a research agent",
      "limitation": "List prices.",
      "supports": "Plasmid $15/$30/$60 up to 300 kb, culture or colony input $20, linear DNA, PCR, bacterial genome and AAV on nanopore; 1-2 business days.",
      "segments": [
        "core",
        "small",
        "biopharma"
      ]
    },
    {
      "id": "R65",
      "label": "Whole plasmid sequencing (GenScript)",
      "url": "https://www.genscript.com/whole-plasmid-sequencing.html",
      "date": "live",
      "type": "Vendor claim (service provider)",
      "verification": "Fetched 2026-11-18 by a research agent",
      "limitation": "List prices.",
      "supports": "Sells nanopore plasmid sequencing ($15-$60, 2 business days) beside a short-read plasmid option from $10.",
      "segments": [
        "small",
        "biopharma"
      ]
    },
    {
      "id": "R66",
      "label": "Whole plasmid sequencing overview (GENEWIZ from Azenta)",
      "url": "https://www.genewiz.com/public/services/whole-plasmid-sequencing",
      "date": "live",
      "type": "Vendor claim (service provider)",
      "verification": "Fetched 2026-11-18 by a research agent",
      "limitation": "No list prices.",
      "supports": "Colony-EZ, Plasmid-EZ and PCR-EZ on nanopore, same-day or next-morning from six labs, beside Sanger and Illumina services.",
      "segments": [
        "small",
        "biopharma"
      ]
    },
    {
      "id": "R67",
      "label": "Nanopore sequencing services (Source BioScience)",
      "url": "https://sourcebioscience.com/genomics/nanopore-sequencing/",
      "date": "live",
      "type": "Vendor claim (service provider)",
      "verification": "Fetched 2026-11-18 by a research agent",
      "limitation": "Quote-only pricing.",
      "supports": "UK provider, ONT-certified on GridION and P2 Solo: plasmid, methylation WGS, RNA and microbial work beside Illumina and AVITI.",
      "segments": [
        "core",
        "methyl"
      ]
    },
    {
      "id": "R68",
      "label": "Plasmidsaurus (ASeq newsletter)",
      "url": "https://aseqer.com/p/plasmidsaurus",
      "date": "2025-01-20",
      "type": "Independent newsletter reporting a company claim",
      "verification": "Fetched 2026-11-18 by a research agent; partly paywalled",
      "limitation": "The $40M ARR figure is the company's own claim from a video, nearly two years old.",
      "supports": "Plasmidsaurus said its annual recurring revenue was $40M; the newsletter estimates roughly 73-100 staff.",
      "segments": [
        "small",
        "core"
      ]
    },
    {
      "id": "R69",
      "label": "Plasmidsaurus RNA-seq service sparks interest from researchers, unease at academic cores (GenomeWeb)",
      "url": "https://www.genomeweb.com/sequencing/plasmidsaurus-rna-seq-service-sparks-interest-researchers-unease-academic-cores",
      "date": "2025-11",
      "type": "Independent news",
      "verification": "Snippet-only (paywalled, 403)",
      "limitation": "Read only through search snippets.",
      "supports": "Core heads worry that mail-in RNA-seq will take routine volume and expertise; a co-founder called the service barely profitable.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R70",
      "label": "Annual results for the year ended 31 December 2025 (ONT RNS)",
      "url": "https://www.ticker.app/lse/ONT/rns/2026-03-02/Annual-results-for-the-year-ended-31-December-2025/8911U",
      "date": "2026-03-02",
      "type": "Company results",
      "verification": "Fetched 2026-11-18 by a research agent",
      "limitation": "The fetched text does not use the words 'service provider' or 'plasmid'.",
      "supports": "Applied Industrial revenue £27.5m (12.3% of total), up 27.2%, credited to synthetic-biology workflows.",
      "segments": [
        "small",
        "core"
      ]
    },
    {
      "id": "R71",
      "label": "Genomics & Bioinformatics Shared Resource: rates and scheduling (Fred Hutch)",
      "url": "https://www.fredhutch.org/en/research/shared-resources/core-facilities/genomics-bioinformatics/rates-scheduling.html",
      "date": "2026-10-29 (last modified)",
      "type": "Institutional price list",
      "verification": "Fetched and spot-checked 2026-11-18",
      "limitation": "One core; turnaround for the plasmid service not captured.",
      "supports": "In-house ONT whole-plasmid sequencing at $15.00 internal / $26.35 external per sample, beside Sanger (3730xl) and PacBio library prep; a Eurofins drop box sits in the same building.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R72",
      "label": "Nanopore sequencing service rates, external academic and medical centers (MGH CCIB DNA Core)",
      "url": "https://dnacore.mgh.harvard.edu/new-cgi-bin/site/pages/nanopore_sequencing_pages/nanopore_sequencing_rates.amc.jsp",
      "date": "2026 (no effective date shown)",
      "type": "Institutional price list",
      "verification": "Fetched and spot-checked 2026-11-18",
      "limitation": "No effective date on the page; MGB-member rate ($9.99) from a separate page read by a research agent.",
      "supports": "Rapid plasmid and amplicon sequencing at $14.39 per sample for external academic users: a core pricing below the $15 mail-in benchmark.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R73",
      "label": "Long Read Sequencing Center: PacBio Revio services and rates (UW Genome Sciences)",
      "url": "https://longreads.gs.washington.edu",
      "date": "rates effective 2026-07-01",
      "type": "Institutional price list",
      "verification": "Fetched 2026-11-18 by a research agent",
      "limitation": "Rates page not re-checked by hand.",
      "supports": "A Seattle core that runs PacBio Revio only and is a PacBio certified service provider (Revio run about $1,115 internal).",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R74",
      "label": "The University of Washington Nanopore Sequencing Core (Brotman Baty Institute)",
      "url": "https://brotmanbaty.org/platforms/the-university-of-washington-nanopore-sequencing-core",
      "date": "undated",
      "type": "Institutional service page",
      "verification": "Fetched 2026-11-18 by a research agent; instrument list snippet-only",
      "limitation": "Prices by quote; plasmid work not mentioned.",
      "supports": "A UW ONT core (PromethION and GridION per snippet) without a plasmid service, in a campus served by many mail-in drop boxes.",
      "segments": [
        "core"
      ]
    },
    {
      "id": "R75",
      "label": "Crossing the Chasm: What's new? What's not? (Geoffrey Moore, Stanford slides)",
      "url": "https://e140.stanford.edu/wp-content/uploads/2015/04/Session-7-Geoff-Moore.pdf",
      "date": "2014-04-22",
      "type": "Framework (author's own slides)",
      "verification": "Fetched in the Nov 4 source pack (CTC-1)",
      "limitation": "Slides, not the book text.",
      "supports": "Moore's adoption profiles, why visionary references don't persuade pragmatists, beachhead principles and the nine-item checklist.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R76",
      "label": "Crossing the Chasm part 2: how to actually do it (Geoffrey Moore, NDIA slides)",
      "url": "https://ndia.dtic.mil/wp-content/uploads/2009/groundrobot/GMooreEveningSpeech.pdf",
      "date": "2009-04-10",
      "type": "Framework (author's own slides)",
      "verification": "Fetched in the Nov 4 source pack (CTC-2)",
      "limitation": "Slides, not the book text.",
      "supports": "Whole-product definition, buyer roles, stage-specific reasons to buy and the two kinds of bowling-alley leverage.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R77",
      "label": "Chasm crossing confusion (Warren Schirtzinger, High Tech Strategies)",
      "url": "https://www.hightechstrategies.com/crossing-the-chasm-confusion/",
      "date": "2025-10-21",
      "type": "Framework critique (co-originator of the chasm concept)",
      "verification": "Fetched in the Nov 4 source pack (CTC-5)",
      "limitation": "Practitioner essay.",
      "supports": "Six common misapplications, including treating a whole technology rather than an application as crossing.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R78",
      "label": "Book summary: Crossing the Chasm (Lost Book of Sales)",
      "url": "https://www.lostbookofsales.com/notes/book-summary-crossing-the-chasm-by-geoffrey-moore/",
      "date": "2021-07-12",
      "type": "Framework (book summary)",
      "verification": "Fetched in the Nov 4 source pack (CTC-3)",
      "limitation": "Summary of the 2014 edition, not the book itself; check against the course reading.",
      "supports": "Scenario method, showstopper screening, the positioning formula and 'small enough to dominate'.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    },
    {
      "id": "R79",
      "label": "Can you keep up? Challenges for research institutes and core facilities in adopting new technologies (EMBO Reports)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11014991/",
      "date": "2024",
      "type": "Peer-reviewed paper",
      "verification": "Fetched in the Nov 4 source pack (CTC-8)",
      "limitation": "Based on one institute's experience (VIB).",
      "supports": "New methods start in early-adopter labs and reach cores only after de-risking: the visionary-to-pragmatist gap inside institutions.",
      "segments": [
        "core",
        "biopharma",
        "methyl",
        "small"
      ]
    }
  ],
  "meta": {
    "schemaVersion": 2,
    "datasetId": "ONT-2026-11-18-learning",
    "status": "illustrative",
    "evidenceDate": "2026-11-18"
  },
  "adjacencies": [
    {
      "from": "core",
      "to": "methyl",
      "label": "1. Core service -> methylation-enabled WGS for core users",
      "leverage": "Same institutional buyer, same run and consumable; matches ONT's named research priority",
      "extra": "ONT names research WGS with methylation as its priority (Nov 2026) and is publishing methylation protocols, so the whole product for this pin is being built. Needs model-version guidance and concordance with bisulfite or EM-seq; PacBio Vega now also calls 5hmC.",
      "basis": [
        "R3",
        "R5",
        "R7",
        "R56",
        "R57",
        "R58"
      ],
      "order": 1
    },
    {
      "from": "core",
      "to": "biopharma",
      "label": "2. Core research service -> research construct teams",
      "leverage": "Channel/reference hypothesis, not automatic whole-product transfer",
      "extra": "Demonstrate research-team demand and purchasing autonomy; an external core service competes with their in-house ownership. Mail-in providers (Eurofins, GENEWIZ, GenScript) already sell construct and AAV checks to these teams, so a core competes with them here too.",
      "basis": [
        "R2",
        "R6",
        "R64",
        "R66"
      ],
      "order": 2
    }
  ],
  "presentation": {
    "core": {
      "short": "Institutional cores",
      "job": "A recurring service for complete plasmids and selected long-read questions.",
      "question": "Can a core hold its users against $15, same-day mail-in services, with a reachable approver and workable economics?"
    },
    "biopharma": {
      "short": "Research biopharma",
      "job": "Verify constructs and vectors before a costly downstream research step.",
      "question": "Is local control worth more than an accepted outsourced result for this research team?"
    },
    "methyl": {
      "short": "Epigenetics teams",
      "job": "Get native or phased modification context for a specific research question.",
      "question": "Does that context materially improve the job versus PacBio or conversion-based methods?"
    },
    "small": {
      "short": "Small plasmid labs",
      "job": "Buy a trustworthy usable plasmid result without operating a sequencing workflow.",
      "question": "What remains unsolved when a mail-in service already provides the answer?"
    }
  },
  "marketSignals": {
    "scanDate": "2026-11-14 to 2026-11-18",
    "headline": "Cores dropping Sanger is not the same as cores adopting ONT, and high-volume cores are the exception.",
    "takeaways": [
      {
        "lens": "Moore: competition",
        "text": "The routine plasmid job has already crossed to nanopore, but through mail-in services, not ONT's own whole product. Cores must beat a $15, same-day vendor result.",
        "refs": [
          "R10",
          "R26"
        ]
      },
      {
        "lens": "Moore: compelling reason to buy",
        "text": "Cores leaving Sanger often send users to outside vendors. NC State cited cheaper providers and referred users to Sanger vendors, not to nanopore. The trigger exists; the in-house nanopore response is the unproven part.",
        "refs": [
          "R12",
          "R13",
          "R25"
        ]
      },
      {
        "lens": "Levitt: expected product",
        "text": "Where cores do add ONT, it often sits beside PacBio Revio. ONT wins a slot in the core, so the expected product is a service that is easy to run next to other platforms.",
        "refs": [
          "R15",
          "R16",
          "R14"
        ]
      },
      {
        "lens": "Moore: target customer",
        "text": "Cores answer the Sanger decline three ways: host a mail-in drop box (Warwick, Iowa), batch an in-house service weekly (ANU), or run ONT at mail-in speed (MGH, Dartmouth). Only the last group looks like a beachhead, so volume is the qualifying condition.",
        "refs": [
          "R45",
          "R46",
          "R48",
          "R47",
          "R50"
        ]
      },
      {
        "lens": "Levitt: augmented product",
        "text": "ONT's own new content goes to methylation WGS and biopharma, not core plasmid services. If cores are the next pin, ONT has to build their whole product: a workflow, a recharge template and parity with mail-in outputs.",
        "refs": [
          "R57",
          "R56",
          "R54"
        ]
      },
      {
        "lens": "Moore: partners and allies",
        "text": "ONT's crossing ran through service providers, and its directory already lists cores as providers. But US cores, the proposed next pin, are almost absent from it.",
        "refs": [
          "R63",
          "R70",
          "R30"
        ]
      },
      {
        "lens": "Moore: pricing",
        "text": "Price isn't the barrier for high-volume cores: MGH charges $14.39 to external academics and Fred Hutch $15 internally, at or below mail-in. What separates cores from mail-in is outputs, size limits, turnaround and volume.",
        "refs": [
          "R72",
          "R71",
          "R2"
        ]
      }
    ],
    "channel": {
      "question": "Should ONT equip cores to compete with the mail-in services that already run its technology?",
      "nodes": [
        {
          "id": "ont",
          "label": "Oxford Nanopore",
          "sub": "instruments, flow cells, software"
        },
        {
          "id": "mailin",
          "label": "Mail-in services",
          "sub": "Plasmidsaurus, Eurofins, Novogene"
        },
        {
          "id": "core",
          "label": "Institutional cores",
          "sub": "beachhead; some host drop boxes"
        },
        {
          "id": "labs",
          "label": "Research labs",
          "sub": "need a trusted plasmid or long-read result"
        }
      ],
      "edges": [
        {
          "from": "ont",
          "to": "mailin",
          "label": "sells platform",
          "kind": "supply"
        },
        {
          "from": "ont",
          "to": "core",
          "label": "sells platform",
          "kind": "supply"
        },
        {
          "from": "mailin",
          "to": "labs",
          "label": "$15 result, same day",
          "kind": "sell"
        },
        {
          "from": "core",
          "to": "labs",
          "label": "$19.50 result, next day",
          "kind": "sell"
        },
        {
          "from": "mailin",
          "to": "core",
          "label": "competes for the same lab orders",
          "kind": "conflict"
        }
      ],
      "note": "Every lab order ONT's mail-in partners win is still ONT consumable revenue. Backing cores only pays off if they add jobs that mail-in services can't serve, such as consultation, bundled long-read work and internal billing. Some cores now act as a channel for mail-in services by hosting drop boxes (Warwick, Iowa), which sharpens the choice."
    },
    "prices": [
      {
        "provider": "Eurofins Genomics (mail-in)",
        "price": "$15 (2.5–25 kb); $30 up to 125 kb",
        "turnaround": "Typically 1 business day; same-day claim",
        "platform": "Nanopore",
        "checked": "2026-11-14 (page footer 2024)",
        "refs": [
          "R10"
        ]
      },
      {
        "provider": "Plasmidsaurus (mail-in)",
        "price": "$15 (<25 kb)",
        "turnaround": "Under 1 day (vendor claim)",
        "platform": "Nanopore",
        "checked": "2026-11-18 (official page)",
        "refs": [
          "R2",
          "R54"
        ]
      },
      {
        "provider": "GENEWIZ Plasmid-EZ (mail-in)",
        "price": "Not published (one size, one price)",
        "turnaround": "As fast as 1 business day",
        "platform": "Long-read (not stated)",
        "checked": "2026-11-14",
        "refs": [
          "R28"
        ]
      },
      {
        "provider": "University of Guelph core",
        "price": "$19.50 academic; $25 commercial",
        "turnaround": "Next day; runs Tue/Thu",
        "platform": "PromethION 24",
        "checked": "2026-11-14 (page undated)",
        "refs": [
          "R3"
        ]
      },
      {
        "provider": "Novogene PlasmidGo (UK mail-in)",
        "price": "£12",
        "turnaround": "1 day after receipt",
        "platform": "Nanopore",
        "checked": "2026-11-18",
        "refs": [
          "R55"
        ]
      },
      {
        "provider": "MGH CCIB DNA Core",
        "price": "$14.39 external academic; $9.99 MGB members",
        "turnaround": "Usually next business day; up to 25 kb",
        "platform": "Nanopore",
        "checked": "2026-11-18",
        "refs": [
          "R72",
          "R47"
        ]
      },
      {
        "provider": "Fred Hutch Genomics core (Seattle)",
        "price": "$15 internal; $26.35 external",
        "turnaround": "Not captured",
        "platform": "Nanopore (P2 Solo)",
        "checked": "2026-11-18 (page Oct 29, 2026)",
        "refs": [
          "R71"
        ]
      },
      {
        "provider": "Dartmouth GSR",
        "price": "Not posted",
        "turnaround": "1-2 days; runs Mon/Thu",
        "platform": "Nanopore",
        "checked": "2026-11-18",
        "refs": [
          "R50"
        ]
      },
      {
        "provider": "ANU JCSMR core",
        "price": "AUD $30",
        "turnaround": "Weekly: Wed in, Mon out",
        "platform": "PromethION",
        "checked": "2026-11-18",
        "refs": [
          "R48"
        ]
      },
      {
        "provider": "Sanger read (for contrast)",
        "price": "$4–5 per read; several reads per plasmid",
        "turnaround": "Not checked",
        "platform": "Capillary",
        "checked": "2023–2025 figure",
        "refs": [
          "R26"
        ]
      },
      {
        "provider": "UTHSC core Sanger (for contrast)",
        "price": "$5 per sample",
        "turnaround": "Not checked",
        "platform": "Capillary",
        "checked": "FY26 price list",
        "refs": [
          "R53"
        ]
      }
    ],
    "timeline": [
      {
        "when": "Undated",
        "who": "University of Guelph",
        "event": "Replaced Sanger with a PromethION 24 plasmid and amplicon service",
        "kind": "adopt",
        "refs": [
          "R3"
        ]
      },
      {
        "when": "2025",
        "who": "MD Anderson ATGC",
        "event": "Added PromethION nanopore service with free consultation",
        "kind": "adopt",
        "refs": [
          "R23"
        ]
      },
      {
        "when": "2025",
        "who": "Boston Children's IDDRC",
        "event": "Launched PromethION 24 sequencing",
        "kind": "adopt",
        "refs": [
          "R24"
        ]
      },
      {
        "when": "Feb 2026",
        "who": "NC State GSL",
        "event": "Ended Sanger: other providers cheaper; users referred to Eton and GENEWIZ Sanger",
        "kind": "exit",
        "refs": [
          "R12"
        ]
      },
      {
        "when": "Jun 2023",
        "who": "UC Davis UCDNA Sequencing Facility",
        "event": "Closed (user destination not confirmed)",
        "kind": "exit",
        "refs": [
          "R13"
        ]
      },
      {
        "when": "Undated",
        "who": "Michigan State RTSF",
        "event": "Ending Sanger, pointing users to Plasmidsaurus",
        "kind": "exit",
        "refs": [
          "R25"
        ]
      },
      {
        "when": "Jul 2026",
        "who": "UC Riverside Genomics Core",
        "event": "Added PromethION 24 and P2 services",
        "kind": "adopt",
        "refs": [
          "R14"
        ]
      },
      {
        "when": "Current",
        "who": "NYU Langone; Missouri",
        "event": "Offer PromethION 24 alongside PacBio Revio",
        "kind": "shared",
        "refs": [
          "R15",
          "R16"
        ]
      },
      {
        "when": "Current",
        "who": "MGH CCIB DNA Core",
        "event": "In-house ONT plasmid service, next business day; Sanger still offered",
        "kind": "adopt",
        "refs": [
          "R47"
        ]
      },
      {
        "when": "FY2027",
        "who": "Dartmouth GSR",
        "event": "ONT-only long-read core with a 1-2 day plasmid service",
        "kind": "adopt",
        "refs": [
          "R50"
        ]
      },
      {
        "when": "Current",
        "who": "ANU JCSMR",
        "event": "In-house PromethION plasmid service, batched weekly",
        "kind": "adopt",
        "refs": [
          "R48"
        ]
      },
      {
        "when": "2024",
        "who": "University of Warwick",
        "event": "Plasmid work routed to Plasmidsaurus by PO and daily drop-box pickup",
        "kind": "dropbox",
        "refs": [
          "R45"
        ]
      },
      {
        "when": "2026",
        "who": "Iowa IIHG",
        "event": "Weekly Plasmidsaurus drop box beside its own ONT long-read service",
        "kind": "dropbox",
        "refs": [
          "R46"
        ]
      },
      {
        "when": "Aug 2026",
        "who": "Emory ENBRC",
        "event": "New long-read service on PacBio Vega only",
        "kind": "vega",
        "refs": [
          "R51"
        ]
      },
      {
        "when": "2026",
        "who": "Miami University",
        "event": "PacBio Vega as a self-service teaching and research instrument",
        "kind": "vega",
        "refs": [
          "R52"
        ]
      },
      {
        "when": "Oct 2026",
        "who": "Fred Hutch Genomics (Seattle)",
        "event": "ONT whole-plasmid service at $15 internal, beside Sanger; Eurofins drop box in the same building",
        "kind": "adopt",
        "refs": [
          "R71"
        ]
      },
      {
        "when": "Jul 2026",
        "who": "UW Long Read Sequencing Center",
        "event": "PacBio Revio only; PacBio certified service provider",
        "kind": "pacbio",
        "refs": [
          "R73"
        ]
      }
    ],
    "competitors": [
      {
        "name": "PacBio Vega",
        "move": "Run price cut from $1,100 to $995 and output up to 90 Gb (Aug 2026); 35 Q3 placements, over 90% to new customers",
        "caveat": "Cash down from $279.5M to $199.4M in nine months; guidance assumes no academic funding recovery",
        "refs": [
          "R17",
          "R18"
        ]
      },
      {
        "name": "Roche AXELIOS 1 (SBX)",
        "move": "Research-use rollout in Asia Pacific with a free analysis suite",
        "caveat": "No US core placements shown",
        "refs": [
          "R21"
        ]
      },
      {
        "name": "Illumina 5-base",
        "move": "Methylation on short-read instruments cores already own",
        "caveat": "Contests methylation uniqueness, not phased or native long-range work",
        "refs": [
          "R9"
        ]
      },
      {
        "name": "Mail-in services",
        "move": "Plasmidsaurus–Addgene partnership; RNA-seq expansion",
        "caveat": "Run on ONT, so they are also ONT's channel",
        "refs": [
          "R19",
          "R10"
        ]
      },
      {
        "name": "PacBio Vega 5hmC",
        "move": "Vega chemistry update adds 5hmC calling (Aug 2026)",
        "caveat": "Narrows ONT's methylation edge; shipping status unconfirmed",
        "refs": [
          "R58"
        ]
      },
      {
        "name": "Novogene PlasmidGo",
        "move": "ONT-powered UK mail-in plasmid service at £12, one day",
        "caveat": "More ONT revenue, but another mail-in rival for cores",
        "refs": [
          "R55"
        ]
      },
      {
        "name": "MGI CycloneSEQ",
        "move": "Blocked in 8 European territories by ONT's preliminary injunction",
        "caveat": "Preliminary; low-price nanopore rival may return",
        "refs": [
          "R60"
        ]
      }
    ],
    "parity": {
      "title": "Can a core match the mail-in product?",
      "note": "What each service publishes. Blank means not stated on the page, not absent. A core plasmid service has to meet the expected product before its consultation and bundling can count.",
      "columns": [
        "Plasmidsaurus",
        "Novogene",
        "MGH core",
        "Dartmouth core",
        "ANU core",
        "Fred Hutch core"
      ],
      "rows": [
        {
          "label": "Price",
          "cells": [
            "$15 (<25 kb)",
            "£12",
            "$14.39 (external academic)",
            "Not posted",
            "AUD $30",
            "$15 internal"
          ]
        },
        {
          "label": "Turnaround",
          "cells": [
            "Under 1 day (claim)",
            "1 day",
            "Next business day",
            "1-2 days",
            "Weekly batch",
            ""
          ]
        },
        {
          "label": "Max size",
          "cells": [
            "300 kb",
            "Tens of kb",
            "25 kb",
            "",
            "",
            ""
          ]
        },
        {
          "label": "Input",
          "cells": [
            "Purified DNA; colonies via ZeroPrep",
            "",
            "Purified DNA",
            "Purified DNA",
            "Purified DNA or amplicon",
            ""
          ]
        },
        {
          "label": "Outputs",
          "cells": [
            "GenBank, AB1, FASTA, contamination estimate",
            "Annotated map, raw data, QC",
            "",
            "FASTA, GenBank, HTML summary",
            "Quick-guide results",
            "Assembled sequence, annotations (up to 5,000 reads)"
          ]
        }
      ],
      "refs": [
        "R54",
        "R2",
        "R55",
        "R47",
        "R72",
        "R50",
        "R48",
        "R71"
      ]
    }
  },
  "applications": {
    "question": "Has ONT already crossed the chasm? It depends on the application.",
    "framing": "ONT isn't simply before or after the chasm. It has crossed in a couple of niches, is in the chasm in several, and is still early in most clinical and QC uses. That changes the beachhead question from \"where should ONT cross?\" to \"which next pin, starting from which niche it has already won?\"",
    "chartNote": "Each dot is an application, placed by our verdict. Dashed outlines are outside this research-use project's scope. Click a dot or name for its evidence.",
    "markers": [
      {
        "id": "routine",
        "label": "Routine use",
        "help": "Pragmatist customers buy it for routine work, not experiments or pilots."
      },
      {
        "id": "whole",
        "label": "Whole product",
        "help": "Kits, analysis, support and partners together deliver the result without the customer assembling it."
      },
      {
        "id": "refs",
        "label": "Peer references",
        "help": "Customers in the niche can point to respected peers already using it routinely (or a guideline endorses it)."
      },
      {
        "id": "leader",
        "label": "Niche leader",
        "help": "ONT-based workflows are the de facto standard in this niche, not one option among several."
      },
      {
        "id": "owns",
        "label": "ONT owns customer",
        "help": "ONT sells to and supports the end customer directly, rather than a service provider or partner owning the relationship and most of the value."
      }
    ],
    "items": [
      {
        "id": "plasmid",
        "name": "Whole-plasmid verification",
        "short": "Plasmid checks",
        "verdict": "crossed",
        "inScope": true,
        "summary": "Crossed, mainly through service providers. Mail-in services on ONT made whole-plasmid sequencing the routine check, but they, not ONT, own the customer.",
        "markers": {
          "routine": "yes",
          "whole": "yes",
          "refs": "yes",
          "leader": "yes",
          "owns": "no"
        },
        "for": [
          "Plasmidsaurus (ONT-based) reports over 7 million plasmids sequenced at about $15 each (vendor claim), and does most of Addgene's QC sequencing.",
          "Cores keep launching ONT plasmid services (UNSW, Monash in Jan 2026, UC Riverside, Guelph).",
          "ONT itself cites conversion from Sanger across all regions (H1 2026)."
        ],
        "against": [
          "The value sits with a few service providers and prices are commoditized at about $15.",
          "ONT's Applied Industrial growth slowed to 6.2% in H1 2026 (from 27.2% in FY2025), and it says it must work on customer economics.",
          "Some academic cores are uneasy about competing with Plasmidsaurus."
        ],
        "nextPin": "This is the pin already knocked down. Cores can reuse it, but only if they add what mail-in can't.",
        "refs": [
          "R37",
          "R44",
          "R29",
          "R2"
        ]
      },
      {
        "id": "surveillance",
        "name": "Outbreak and decentralized pathogen surveillance",
        "short": "Outbreak surveillance",
        "verdict": "crossed",
        "inScope": false,
        "summary": "Crossed in decentralized, outbreak and lower-resource settings, but not the leader in high-throughput national labs.",
        "markers": {
          "routine": "yes",
          "whole": "partial",
          "refs": "yes",
          "leader": "partial",
          "owns": "partial"
        },
        "for": [
          "An African scoping review found 93 studies, 72 on surveillance, with the MinION Mk1B in 65% of them, at roughly $10-72 per sample.",
          "Clear Labs built an automated, FDA-authorized system around an ONT sequencer: a partner-supplied whole product."
        ],
        "against": [
          "In a 2024 survey of 42 US public health labs, 81% used Illumina, 38% Clear Labs and only 10% ONT directly.",
          "90% of the African studies confirmed results with a non-ONT test first; bioinformatics and internet access are barriers.",
          "ONT doesn't report surveillance revenue separately."
        ],
        "nextPin": "Shows the pattern again: ONT crosses where someone else packages the workflow.",
        "refs": [
          "R32",
          "R33",
          "R34",
          "R31"
        ]
      },
      {
        "id": "popgen",
        "name": "Population-scale and structural-variant human genomics",
        "short": "Population genomics",
        "verdict": "crossing",
        "inScope": true,
        "summary": "In the chasm, with strong anchor programmes. Production-scale references exist, but revenue is project-based and lumpy.",
        "markers": {
          "routine": "partial",
          "whole": "partial",
          "refs": "yes",
          "leader": "unknown",
          "owns": "yes"
        },
        "for": [
          "UK Biobank's 50,000-sample methylome project processed over 15,000 samples in H1 2026 at more than 400 genomes a week.",
          "NIH CARD sequenced about 4,000 brains on ONT.",
          "ONT names genome centres, biobanks and core labs as its research target."
        ],
        "against": [
          "Project roll-offs (e.g., Genomics England, NIHR) created a £4.7m headwind in H1 2026.",
          "No market-share data against PacBio."
        ],
        "nextPin": "Cores serve exactly these users. A core beachhead could turn lumpy project revenue into recurring consumables.",
        "refs": [
          "R29",
          "R38",
          "R39",
          "R30"
        ]
      },
      {
        "id": "methyl",
        "name": "Methylation and epigenetics research",
        "short": "Methylation",
        "verdict": "crossing",
        "inScope": true,
        "summary": "In the chasm. Native methylation is a real differentiator, but arrays and bisulfite/EM-seq remain the standard and analysis tools are still maturing.",
        "markers": {
          "routine": "partial",
          "whole": "partial",
          "refs": "partial",
          "leader": "no",
          "owns": "yes"
        },
        "for": [
          "Methylation comes from the same run, and UK Biobank is building a methylome dataset on ONT.",
          "ONT ships methylation and other targeted panels."
        ],
        "against": [
          "A 2026 benchmark found newer default models miss more CpG calls than older ones.",
          "ONT's own H1 2026 deck lists productized bioinformatics pipelines as still needed.",
          "Illumina 5-base and PacBio also offer methylation."
        ],
        "nextPin": "A natural add-on pin for cores: same instrument, same consumable, extra value.",
        "refs": [
          "R11",
          "R30",
          "R38",
          "R9"
        ]
      },
      {
        "id": "tb",
        "name": "Drug-resistant TB targeted sequencing",
        "short": "TB sequencing",
        "verdict": "crossing",
        "inScope": false,
        "summary": "In the chasm. A WHO endorsement is a major pragmatist reference, but the regulated product only launched in 2025.",
        "markers": {
          "routine": "partial",
          "whole": "partial",
          "refs": "yes",
          "leader": "no",
          "owns": "partial"
        },
        "for": [
          "WHO's 2023-2024 guidance lists ONT's AmPORE-TB among the first targeted sequencing products.",
          "A regulated version runs with bioMérieux on GridION Dx."
        ],
        "against": [
          "Deeplex Myc-TB on Illumina is a WHO-listed rival.",
          "WHO says targeted sequencing doesn't replace simpler rapid tests.",
          "No deployment numbers yet."
        ],
        "nextPin": "A partner pin blocked by regulation; not a research-core beachhead.",
        "refs": [
          "R35",
          "R36",
          "R31"
        ]
      },
      {
        "id": "microbiome",
        "name": "Microbiome, 16S and metagenomics",
        "short": "Microbiome",
        "verdict": "early",
        "inScope": true,
        "summary": "Early market for 16S and agriculture; UK clinical metagenomics is further along.",
        "markers": {
          "routine": "partial",
          "whole": "partial",
          "refs": "partial",
          "leader": "no",
          "owns": "yes"
        },
        "for": [
          "Benchmarks from 2024-2025 favour full-length nanopore 16S for species-level resolution.",
          "The NHS metagenomics network spans 18 sites and about 5,000 samples."
        ],
        "against": [
          "Illumina V3-V4 remains the accuracy and cost benchmark.",
          "No adoption-share data."
        ],
        "nextPin": "A possible later pin for cores (microbial and AMR work).",
        "refs": [
          "R42",
          "R29"
        ]
      },
      {
        "id": "biopharmaqc",
        "name": "Biopharma QC (plasmid, AAV, mRNA)",
        "short": "Biopharma QC",
        "verdict": "early",
        "inScope": false,
        "summary": "Early market. Growing fast, but the GMP-grade whole product and references aren't there yet.",
        "markers": {
          "routine": "no",
          "whole": "no",
          "refs": "partial",
          "leader": "no",
          "owns": "yes"
        },
        "for": [
          "Lonza and ONT launched a GMP mRNA QC workflow in May 2026.",
          "BioPharma revenue grew 25% in H1 2026."
        ],
        "against": [
          "ONT reports validation, contracting and product-availability delays, and slow conversion from evaluation to scaled use.",
          "No independent validation data."
        ],
        "nextPin": "Research-stage construct work is in scope as a segment; regulated QC is not.",
        "refs": [
          "R41",
          "R29",
          "R22"
        ]
      },
      {
        "id": "clinicalwgs",
        "name": "Rapid clinical / NICU genome sequencing",
        "short": "Rapid clinical WGS",
        "verdict": "early",
        "inScope": false,
        "summary": "Early market. Visionary references exist, but reimbursement, locked workflows and lab-system integration are missing.",
        "markers": {
          "routine": "no",
          "whole": "no",
          "refs": "partial",
          "leader": "no",
          "owns": "partial"
        },
        "for": [
          "Stanford's 2022 NEJM report reached a diagnosis in about 7 hours.",
          "Clinical revenue grew 35% in H1 2026."
        ],
        "against": [
          "ONT itself cites reimbursement, evidence needs, contracting and pilots.",
          "Commercial rapid WGS mostly runs on other platforms."
        ],
        "nextPin": "Outside this project's scope; a later pin fed by rare-disease research.",
        "refs": [
          "R40",
          "R29"
        ]
      },
      {
        "id": "teaching",
        "name": "Teaching labs and classrooms",
        "short": "Teaching",
        "verdict": "early",
        "inScope": true,
        "summary": "Early market and commercially minor: easy to try, but no economic buyer or whole product.",
        "markers": {
          "routine": "no",
          "whole": "no",
          "refs": "partial",
          "leader": "unknown",
          "owns": "yes"
        },
        "for": [
          "Published classroom modules (e.g., eLife 2016; a 398-student university module)."
        ],
        "against": [
          "Feasibility studies only; no revenue significance; not an ONT target segment."
        ],
        "nextPin": "Builds familiarity in future users, not a beachhead.",
        "refs": [
          "R43"
        ]
      }
    ],
    "soWhat": [
      {
        "lens": "Moore: whole product",
        "text": "ONT has crossed only where a partner supplies the whole product: Plasmidsaurus and cores for plasmids, Clear Labs and ARTIC for surveillance. Those pins are down, but ONT doesn't own the customer. Industrial growth slowed to 6.2% and consumables grew 2.7% in H1 2026.",
        "refs": [
          "R29",
          "R33",
          "R37"
        ]
      },
      {
        "lens": "Moore: next pin",
        "text": "Research cores are the logical next pin. They already run plasmid services and serve the biobank and structural-variant users ONT names as its research target. Winning them would turn lumpy project revenue into recurring consumables, with methylation as an add-on.",
        "refs": [
          "R30",
          "R37",
          "R29"
        ]
      },
      {
        "lens": "Risk",
        "text": "ONT's 2030 plan shifts its mix from about 65% research to about 60% applied (biopharma and clinical). A core beachhead must be framed as ONT's own stated research priority (genome centres, biobanks, core labs), not a side bet.",
        "refs": [
          "R30",
          "R31"
        ]
      }
    ]
  },
  "serviceProviders": {
    "title": "Nanopore service providers: customer, channel and rival",
    "headline": "ONT crossed the chasm in routine plasmid work by selling to service providers. Its own programme barely reaches the US cores it would need next.",
    "directory": [
      {
        "figure": "44",
        "label": "listings in ONT's provider directory",
        "refs": [
          "R63"
        ]
      },
      {
        "figure": "21",
        "label": "of them are academic, hospital or public institutes",
        "refs": [
          "R63"
        ]
      },
      {
        "figure": "4",
        "label": "are in the US, and only one is academic (UCSD microbiome)",
        "refs": [
          "R63"
        ]
      },
      {
        "figure": "0",
        "label": "of Eurofins, GenScript and GENEWIZ are listed, though all sell nanopore plasmid sequencing",
        "refs": [
          "R63",
          "R64",
          "R65",
          "R66"
        ]
      }
    ],
    "roles": [
      {
        "role": "A customer ONT has already won",
        "lens": "Moore: beachhead",
        "text": "For routine plasmid checks, the provider is ONT's buyer. ONT's Industrial revenue, which includes plasmid and synthetic-biology providers, grew 27.2% to £27.5m in FY2025. Plasmidsaurus claimed $40M in annual revenue in early 2025.",
        "refs": [
          "R70",
          "R68",
          "R30"
        ]
      },
      {
        "role": "The channel that delivers the whole product",
        "lens": "Levitt: augmented product",
        "text": "Providers add what the instrument lacks: pickup and drop boxes (now inside universities), colony-to-result workflows, GenBank and AB1 outputs and next-day turnaround.",
        "refs": [
          "R54",
          "R64",
          "R45",
          "R46"
        ]
      },
      {
        "role": "A rival to the cores ONT wants next",
        "lens": "Moore: competition",
        "text": "Mail-in services are moving beyond plasmids into RNA-seq and bacterial genomes, and core heads say they fear losing routine volume and expertise.",
        "refs": [
          "R69",
          "R64"
        ]
      },
      {
        "role": "A maturing pin",
        "lens": "Moore: next pins",
        "text": "Industrial growth slowed to 6.2% in H1 2026, which suggests the routine-plasmid pin is largely knocked down. Growth has to come from adjacent work.",
        "refs": [
          "R30"
        ]
      }
    ],
    "providers": [
      {
        "name": "Plasmidsaurus",
        "where": "US, Europe, Asia Pacific",
        "services": "Plasmid, linear DNA, bacterial genome, RNA-seq",
        "price": "~$15 plasmid; overnight claim",
        "others": "None found",
        "listed": "Yes (3 listings)",
        "refs": [
          "R54",
          "R68",
          "R63"
        ]
      },
      {
        "name": "Eurofins Genomics",
        "where": "Global",
        "services": "Plasmid, culture/colony, linear, PCR, bacterial genome, AAV",
        "price": "$15-$60 plasmid; 1-2 days",
        "others": "Sanger, short-read",
        "listed": "No",
        "refs": [
          "R64"
        ]
      },
      {
        "name": "GenScript",
        "where": "US, China",
        "services": "Plasmid",
        "price": "$15-$60; 2 days",
        "others": "Short-read plasmid from $10",
        "listed": "No",
        "refs": [
          "R65"
        ]
      },
      {
        "name": "GENEWIZ (Azenta)",
        "where": "US, global",
        "services": "Colony, plasmid, PCR",
        "price": "Not published; same day or next morning",
        "others": "Sanger, Illumina",
        "listed": "No",
        "refs": [
          "R66"
        ]
      },
      {
        "name": "Novogene",
        "where": "China, UK, Singapore",
        "services": "Long-read WGS, methylation, transcripts, plasmid",
        "price": "£12 plasmid (UK); 1 day",
        "others": "PacBio, short-read",
        "listed": "Yes (3 listings)",
        "refs": [
          "R55",
          "R63"
        ]
      },
      {
        "name": "Source Genomics",
        "where": "UK",
        "services": "Plasmid, methylation WGS, RNA, microbial",
        "price": "Quote only",
        "others": "Illumina, AVITI",
        "listed": "Yes (states ONT certification)",
        "refs": [
          "R67",
          "R63"
        ]
      },
      {
        "name": "Angstrom Innovation",
        "where": "US (Bay Area)",
        "services": "Nanopore DNA, microbial",
        "price": "Not checked; same-day drop-box pickup",
        "others": "Not checked",
        "listed": "Yes",
        "refs": [
          "R63"
        ]
      },
      {
        "name": "Flow Genomics",
        "where": "Canada",
        "services": "Nanopore DNA, microbial",
        "price": "Not checked; national drop-box network",
        "others": "Not checked",
        "listed": "Yes",
        "refs": [
          "R63"
        ]
      },
      {
        "name": "MicrobesNG",
        "where": "UK",
        "services": "Microbial genomes, metagenomics",
        "price": "Not checked",
        "others": "Short-read, hybrid",
        "listed": "Yes",
        "refs": [
          "R63"
        ]
      }
    ],
    "risks": [
      {
        "text": "The largest outsourcers run several platforms and can shift volume. GenScript already offers a cheaper short-read plasmid option.",
        "refs": [
          "R65",
          "R66",
          "R64"
        ]
      },
      {
        "text": "PacBio keeps cutting Vega run costs and times, which gives multi-platform providers an alternative long-read option.",
        "refs": [
          "R17"
        ]
      },
      {
        "text": "ONT's injunction keeps MGI's nanopore clone out of 8 European territories for now, not out of the US or Asia.",
        "refs": [
          "R60"
        ]
      },
      {
        "text": "Margins look thin at about $15 per plasmid, and a Plasmidsaurus co-founder called its RNA-seq barely profitable (snippet).",
        "refs": [
          "R69",
          "R10"
        ]
      }
    ],
    "outreach": [
      {
        "text": "Enroll the US cores that already run ONT (MGH, Dartmouth, Iowa) in the directory and workflow training. Position them for non-routine work, such as methylation, ultra-long reads and full-length RNA, rather than $15 plasmids.",
        "refs": [
          "R63",
          "R47",
          "R50",
          "R46"
        ]
      },
      {
        "text": "Treat the multi-platform outsourcers missing from the directory (Eurofins, GenScript, GENEWIZ) as strategic accounts at risk of switching, not as listings.",
        "refs": [
          "R64",
          "R65",
          "R66"
        ]
      },
      {
        "text": "Use the provider success as the reference in core outreach: the core's users already trust nanopore plasmid results through Plasmidsaurus and Addgene.",
        "refs": [
          "R54",
          "R68"
        ]
      },
      {
        "text": "Interview a provider as well as a core director: what keeps it on ONT, and what would make it add PacBio or short-read capacity?",
        "refs": [
          "R63"
        ]
      }
    ],
    "note": "Directory counts are from a full read on Nov 18, 2026. Provider rows are a selection, not a census. Outreach items are the team's proposals, not findings."
  },
  "knockedDown": [
    {
      "id": "plasmid",
      "label": "Routine plasmid checks",
      "via": "through mail-in service providers",
      "feeds": "core",
      "link": "Users already trust nanopore plasmid results; cores must match or exceed that expected product.",
      "refs": [
        "R54",
        "R63",
        "R70",
        "R37"
      ]
    },
    {
      "id": "surveillance",
      "label": "Outbreak surveillance",
      "via": "through partner workflows in decentralized settings",
      "feeds": null,
      "link": "A crossed pin, but in public-health labs rather than research cores; it doesn't feed the core pin directly.",
      "refs": [
        "R32",
        "R33",
        "R34"
      ]
    }
  ],
  "learning": {
    "title": "Crossing the chasm, applied to Oxford Nanopore",
    "thesis": "Our main lesson: the chasm is crossed one application at a time, and it is crossed by whoever delivers the whole product. For ONT that has mostly been its partners. So the question is not whether ONT is 'past the chasm', but which pin to knock down next and who will own the whole product there.",
    "concepts": [
      {
        "id": "application",
        "concept": "The adoption curve belongs to an application, not a company",
        "moore": "Adoption profiles describe how a group of buyers adopts a specific use of a technology. One technology can be mainstream in one use and pre-chasm in another.",
        "ont": "Routine plasmid checks have crossed (through mail-in services) and so has field outbreak sequencing, while population genomics and methylation are still in the chasm and clinical work is early.",
        "changed": "We stopped asking 'has ONT crossed?' and built the by-application view, which scores nine applications against five Moore markers.",
        "refs": [
          "R77",
          "R75",
          "R30"
        ],
        "go": "beachhead"
      },
      {
        "id": "references",
        "concept": "Visionaries and pragmatists need different references",
        "moore": "Pragmatists discount visionaries' wins because visionaries bought for different reasons and accepted risks pragmatists won't. Pragmatists want peers like themselves running the solution in production.",
        "ont": "Population-genomics showcases don't persuade a mid-size core director. Peer cores running a routine ONT service do: MGH, Dartmouth, Fred Hutch. Inside institutions the same gap appears between early-adopter PI labs and the core.",
        "changed": "'References from comparable cores' became a named whole-product gap, and the outreach plan uses peer cores and provider successes as references.",
        "refs": [
          "R75",
          "R79",
          "R47",
          "R71"
        ],
        "go": "product"
      },
      {
        "id": "beachhead",
        "concept": "Beachhead: one niche with a broken process",
        "moore": "Pick a niche where a process owner is under pressure from a problem the conventional approach can't fix, and focus everything there, like D-Day, rather than attacking the whole market.",
        "ont": "Sanger's decline breaks the core's plasmid process, and the core director owns that process. But a broken process isn't adoption: NC State sent its users to outside vendors and some cores host mail-in drop boxes instead.",
        "changed": "We narrowed the beachhead from 'cores' to cores with enough volume to run ONT at mail-in speed, and added a kill criterion for cores that refer users out.",
        "refs": [
          "R76",
          "R12",
          "R45",
          "R47"
        ],
        "go": "beachhead"
      },
      {
        "id": "reason",
        "concept": "A compelling reason to buy is a fix, not a feature",
        "moore": "In the bowling-alley stage, buyers get ahead of the herd to fix a broken process. Enthusiasm for a capability is the early-market reason and doesn't carry pragmatists across.",
        "ont": "'Native methylation from the same run' is a capability. 'Our Sanger plasmid service is losing users and recharge revenue' is a broken process.",
        "changed": "Methylation moved from a candidate beachhead to the first follow-on pin; the core's compelling reason is framed around its failing plasmid and long-read service.",
        "refs": [
          "R76",
          "R11",
          "R12"
        ],
        "go": "compare"
      },
      {
        "id": "whole",
        "concept": "The whole product is the minimum needed to deliver that reason, for that segment",
        "moore": "The whole product is the minimum set of products and services the target needs to get its compelling reason to buy. Anything the vendor doesn't supply must come from a named partner. Levitt's layers show it is customer-relative: what is augmented for one segment is expected for another.",
        "ont": "For a core, the expected product is set by mail-in: GenBank and AB1 files, a contamination estimate, large plasmids, next-day results. ONT supplies the instrument and software but not the workflow, recharge template or parity outputs, and its new content targets other segments.",
        "changed": "We built the 'can a core match mail-in?' parity table, listed each gap with an owner, and concluded ONT would have to build this whole product itself.",
        "refs": [
          "R76",
          "R54",
          "R57"
        ],
        "go": "product"
      },
      {
        "id": "competition",
        "concept": "Create the competition: market and product alternatives",
        "moore": "Pragmatists need a comparison. The market alternative is how they already spend money on the problem; the product alternative is another vendor of the new approach, which makes the category credible.",
        "ont": "For a core's plasmid users the market alternative is the $15 mail-in service or Sanger, not Illumina. For the core's long-read purchase the product alternative is PacBio Vega, which some cores are choosing instead.",
        "changed": "We compare cores against mail-in and Vega, track which platform cores choose, and dropped generic 'ONT vs Illumina' framing.",
        "refs": [
          "R78",
          "R10",
          "R51",
          "R17"
        ],
        "go": "market"
      },
      {
        "id": "partners",
        "concept": "Partners, allies and distribution",
        "moore": "Choose a channel pragmatists already accept, and recruit partners to fill whole-product gaps. The lead vendor is still responsible for the customer's success.",
        "ont": "Mail-in providers are ONT's partners and channel to bench labs, and they are the customer ONT has already won. They also compete with the cores ONT wants next. ONT's provider directory lists cores as providers, but only one US academic unit.",
        "changed": "This became the channel question (back cores, back providers, or certify cores for non-routine work), the service-provider section and the outreach proposals.",
        "refs": [
          "R75",
          "R63",
          "R70"
        ],
        "go": "market"
      },
      {
        "id": "pricing",
        "concept": "Price the whole product so it isn't an obstacle",
        "moore": "Pragmatists judge the whole-product price against the alternative, and in the bowling alley pricing should reflect value and risk avoidance rather than undercut.",
        "ont": "We assumed cores couldn't match $15 mail-in. Busy cores do: MGH charges $14.39 to outside academics and Fred Hutch $15 internal. Low-volume cores can't (ANU AUD $30).",
        "changed": "Price stopped being the main barrier for high-volume cores; the real tests became outputs, turnaround, volume and who approves the service.",
        "refs": [
          "R76",
          "R72",
          "R71",
          "R48"
        ],
        "go": "market"
      },
      {
        "id": "bowling",
        "concept": "The bowling alley: each pin should knock over the next",
        "moore": "A good head pin gives leverage to the next: word-of-mouth leverage (same customers, new application) or whole-product leverage (same application, new customers). A pin with neither is a dead end.",
        "ont": "Plasmid checks (already won via providers) give cores a trusted reference. From cores, methylation-enabled WGS is word-of-mouth leverage (same core, new application, ONT's named priority). Research construct teams are whole-product leverage (same plasmid QC, new customer).",
        "changed": "The Next pins view now shows pins already knocked down and a numbered path: methylation first, then construct teams.",
        "refs": [
          "R76",
          "R56",
          "R63"
        ],
        "go": "beachhead"
      },
      {
        "id": "screening",
        "concept": "Screen showstoppers first; pick a niche you can dominate",
        "moore": "Score candidate scenarios on the showstoppers (target customer, reason to buy, whole product, competition) and drop any that fail before weighing the rest. Choose a segment small enough to lead, not the biggest one.",
        "ont": "Biopharma is the bigger prize, but its references are confidential and PacBio leads its accuracy argument. A weighted average would have let those weaknesses be averaged away.",
        "changed": "The map applies showstopper gates before ranking, and the recommendation narrows to a segment ONT could lead rather than the largest.",
        "refs": [
          "R78",
          "R75"
        ],
        "go": "compare"
      }
    ],
    "thinking": [
      {
        "when": "Nov 4",
        "before": "The map's placeholder data put biopharma first.",
        "after": "The source pack pointed to cores; biopharma became the strongest alternative.",
        "why": "ONT names core labs in its research target, and biopharma lacked shareable references.",
        "refs": [
          "R30"
        ]
      },
      {
        "when": "Nov 4",
        "before": "A weighted average ranked the segments.",
        "after": "Showstopper screening first, then weighting.",
        "why": "Moore drops scenarios that fail a showstopper; averaging hides fatal gaps.",
        "refs": [
          "R78"
        ]
      },
      {
        "when": "Nov 14",
        "before": "Is ONT before or after the chasm?",
        "after": "It depends on the application.",
        "why": "The chasm applies to applications, and ONT's results show very different maturity by use.",
        "refs": [
          "R77",
          "R30"
        ]
      },
      {
        "when": "Nov 14",
        "before": "Sanger's decline is an opening for ONT cores.",
        "after": "Sanger exits often send users to outside vendors.",
        "why": "NC State referred users to Sanger vendors, not to nanopore.",
        "refs": [
          "R12"
        ]
      },
      {
        "when": "Nov 15-16",
        "before": "Cores are ONT's route to labs.",
        "after": "Some cores are a channel for mail-in services instead.",
        "why": "Warwick and Iowa host mail-in drop boxes.",
        "refs": [
          "R45",
          "R46"
        ]
      },
      {
        "when": "Nov 18",
        "before": "Mail-in services are only a channel.",
        "after": "They are the customer ONT already won, and a maturing pin.",
        "why": "ONT's Industrial revenue grew with providers, then slowed to 6.2%.",
        "refs": [
          "R70",
          "R30",
          "R63"
        ]
      },
      {
        "when": "Nov 18",
        "before": "Cores can't match the $15 mail-in price.",
        "after": "High-volume cores already do.",
        "why": "MGH $14.39 external academic; Fred Hutch $15 internal.",
        "refs": [
          "R72",
          "R71"
        ]
      }
    ],
    "scenario": {
      "label": "Target-customer scenario (Moore's method; an illustrative composite from cited sources, not an interview)",
      "who": "The director of a high-volume research core at a US medical research institution, reporting to research administration and funded by recharges.",
      "before": "Plasmid users increasingly drop samples in the mail-in box down the hall. The core's Sanger volume falls, and with it recharge revenue that pays staff. Long-read requests are growing, and peer cores have chosen PacBio's lower-cost benchtop for them.",
      "pain": "Losing routine volume makes the core harder to fund, but buying a new platform during an NIH stopgap needs approval the director doesn't control alone.",
      "after": "With an ONT-certified core workflow (mail-in-parity outputs, a recharge template and peer-core references), the core prices plasmids at mail-in level and sells methylation and long-read work on the same instrument.",
      "refs": [
        "R71",
        "R72",
        "R61",
        "R51",
        "R63"
      ]
    },
    "positioning": {
      "label": "Moore's positioning formula, filled in from our evidence (a proposal, not an established position)",
      "text": "For research labs at high-volume institutions who are dissatisfied with mailing samples out for plasmid-only answers, the core's ONT service is an on-campus sequencing service that returns plasmid, long-read and methylation answers from one platform, with local consultation and internal billing. Unlike a PacBio benchtop, the same instrument handles $15 plasmid checks and methylation-enabled genomes, backed by ONT certification and peer-core references.",
      "refs": [
        "R78",
        "R71",
        "R72",
        "R56",
        "R63"
      ]
    },
    "avoided": [
      {
        "text": "Treating ONT as one company 'in' or 'past' the chasm. We judge each application.",
        "refs": [
          "R77"
        ]
      },
      {
        "text": "Counting visionary showcases (population genomics, field sequencing) as references for pragmatist cores.",
        "refs": [
          "R75"
        ]
      },
      {
        "text": "Treating funding, shipments or press coverage as proof that an application has crossed.",
        "refs": [
          "R77"
        ]
      },
      {
        "text": "Picking the biggest segment (biopharma) instead of one ONT could lead.",
        "refs": [
          "R78"
        ]
      },
      {
        "text": "Calling the instrument the whole product. Pragmatists buy the usable result.",
        "refs": [
          "R76"
        ]
      },
      {
        "text": "Treating the chasm as a law. It's a heuristic; diffusion research sees adoption as continuous, so we use it to ask questions, not to predict.",
        "refs": [
          "R77"
        ]
      }
    ]
  }
};
