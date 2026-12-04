// Saved research-use draft. Edit data only; null is unknown and all numerical scores are judgments.
const STRATEGY = {
  "title": "Oxford Nanopore: where to cross the chasm",
  "subtitle": "Which pragmatist segment should ONT win first in research sequencing, and what whole product does it need?",
  "recommendation": {
    "segmentId": "core",
    "call": "Working hypothesis: start with institutional cores that have recurring demand for complete plasmid and selected long-read results. Test whether local service fit, recurring volume and implementation readiness justify ownership rather than outsourcing. Research-stage biopharma and epigenetics remain credible alternatives; no winner is established."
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
      "note": "Historical application example; not a market-wide adoption verdict."
    },
    {
      "name": "Field and outbreak sequencing",
      "note": "Historical application example; not a market-wide adoption verdict."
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
      "alternative": "Illumina fleet for most work; Sanger or mail-in services for plasmids",
      "scores": {
        "target": {
          "s": 4,
          "tag": "assumption",
          "note": "Core leadership may influence purchasing; the actual budget holder and approval chain need a recent purchasing episode."
        },
        "reason": {
          "s": 3,
          "tag": "assumption",
          "note": "One published core service is a useful example; recurring demand and Sanger displacement across other cores are unverified."
        },
        "whole": {
          "s": 3,
          "tag": "assumption",
          "note": "Instruments and workflows exist; LIMS and billing fit are uneven."
        },
        "compete": {
          "s": 2,
          "tag": "assumption",
          "note": "Incumbent workflows, PacBio and outsourced results are credible alternatives; compare equivalent research questions and workflow versions."
        },
        "partners": {
          "s": 3,
          "tag": "assumption",
          "note": "Automation and LIMS partners exist but need orchestrating."
        },
        "channel": {
          "s": 4,
          "tag": "assumption",
          "note": "Concentrated buyers reachable by direct sales and user groups."
        },
        "price": {
          "s": 3,
          "tag": "assumption",
          "note": "Compare equivalent usable outputs and total workflow cost. Current local costs and volumes are unknown."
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
        }
      ],
      "position": {
        "target": "sequencing core directors",
        "need": "have recurring demand for complete plasmid and selected long-read results",
        "category": "a production long-read service platform",
        "benefit": "could offer a locally controlled service when an integrated workflow is available",
        "alternative": "adding more short-read capacity or sending users to mail-in services",
        "difference": "local service fit may be valuable if it outweighs the ready-made outsourced result"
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
        "R7"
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
          "note": "PacBio's accuracy proposition and outsourced results require a job-specific comparison; no blanket accuracy leader is established here."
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
        "R7"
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
          "note": "Many independent PIs; no single buyer."
        },
        "reason": {
          "s": 3,
          "tag": "assumption",
          "note": "Native calling is valued, but EM-seq is good enough for many."
        },
        "whole": {
          "s": 2,
          "tag": "assumption",
          "note": "Calling exists; analysis standards are still settling."
        },
        "compete": {
          "s": 2,
          "tag": "assumption",
          "note": "PacBio and conversion-based short-read methods are credible alternatives; compare the specific research question."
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
        "R9"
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
      "alternative": "Mail-in whole-plasmid services, many of which already run ONT",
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
          "note": "ONT-powered services can be channels for ONT and alternatives to in-house instrument ownership."
        },
        "channel": {
          "s": 3,
          "tag": "assumption",
          "note": "Easy to reach, low order value."
        },
        "price": {
          "s": 1,
          "tag": "assumption",
          "note": "Owning loses to per-sample outsourcing at low volume."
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
        "R4"
      ]
    }
  ],
  "firstMove": "First validate a recent purchase or outsourcing episode with a relevant core decision-maker. Establish who approved it, recurring demand, usable-result cost, integration barriers and the alternatives considered. A wider set of three to five conversations is proposed, not yet conducted.",
  "killCriteria": [
    "Core directors say users prefer mail-in services, so an in-house service cannot recover its cost.",
    "Funding pressure means cores are cutting, not adding, services this year.",
    "The interview shows end-user labs, not core directors, actually decide which platform gets used."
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
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Checkpoint reference; external claim not reverified in this design revision",
      "supports": "Research context and questions only; not validation of a numerical score or buyer role."
    },
    {
      "id": "R3",
      "label": "Guelph plasmid and PCR amplicon service",
      "url": "https://www.uoguelph.ca/aac/node/407",
      "type": "Institutional service account",
      "limitation": "One operating example is not prevalence, purchasing authority or economics across cores.",
      "segments": [
        "core"
      ],
      "date": "cited in checkpoint 2026-11-14",
      "verification": "Checkpoint reference; external claim not reverified in this design revision",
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
    }
  ],
  "meta": {
    "schemaVersion": 2,
    "datasetId": "ONT-2026-11-14-draft",
    "status": "illustrative",
    "evidenceDate": "2026-11-14"
  },
  "adjacencies": [
    {
      "from": "core",
      "to": "methyl",
      "label": "Core service -> a native/phased epigenetics job",
      "leverage": "Same institutional buyer, new application / whole-product reuse",
      "extra": "Modification calling, independent concordance, reporting and an actual recurring user job.",
      "basis": [
        "R3",
        "R5",
        "R7"
      ]
    },
    {
      "from": "core",
      "to": "biopharma",
      "label": "Core research service -> research construct team",
      "leverage": "Channel/reference hypothesis, not automatic whole-product transfer",
      "extra": "Demonstrate research-team demand and purchasing autonomy; an external core service competes with their in-house ownership.",
      "basis": [
        "R2",
        "R6"
      ]
    }
  ],
  "presentation": {
    "core": {
      "short": "Institutional cores",
      "job": "A recurring service for complete plasmids and selected long-read questions.",
      "question": "Does local service fit justify ownership, with a reachable approver and workable economics?"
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
  }
};
