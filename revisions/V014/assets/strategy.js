
/* ==========================================================================
   STRATEGY DATA — the only part the agent should change.
   Criteria follow Moore's beachhead checklist. Positioning is an output
   (one statement per segment), not a score.
   Scores are 1 (weak) to 5 (strong). Every score carries a tag:
   "assumption" is required: scores are judgments even when evidence is cited.
   A score at or below `showstopperFloor` on any showstopper criterion
   eliminates the segment.
   ========================================================================== */
const STRATEGY = {
  title: "Oxford Nanopore: where to cross the chasm",
  subtitle: "Which pragmatist segment should ONT win first in research sequencing, and what whole product does it need?",
  recommendation: {
    segmentId: "core",
    call: "Start with sequencing core facilities that run plasmid and long-read services, because each core reaches many labs and is already replacing Sanger; not biopharma QC first, because its whole product still lacks the QA documentation pragmatists there need."
  },
  showstopperFloor: 1,
  criteria: [
    { id: "target",   label: "Target customer",             showstopper: true,  weight: 4, help: "An identifiable, funded economic buyer who owns the problem." },
    { id: "reason",   label: "Compelling reason to buy",    showstopper: true,  weight: 5, help: "A broken workflow causing pain now, not a cool capability." },
    { id: "whole",    label: "Whole product",               showstopper: true,  weight: 4, help: "The minimum set of products and services to deliver the outcome is available soon." },
    { id: "compete",  label: "Competition",                 showstopper: true,  weight: 3, help: "The market alternative is painful and no entrenched rival owns the niche." },
    { id: "partners", label: "Partners and allies",         showstopper: false, weight: 3, help: "Named partners can fill the whole-product gaps." },
    { id: "channel",  label: "Distribution",                showstopper: false, weight: 2, help: "A channel this buyer already buys through." },
    { id: "price",    label: "Pricing",                     showstopper: false, weight: 2, help: "Whole-product cost is not an obstacle against the alternative." },
    { id: "next",     label: "Next target customer",        showstopper: false, weight: 3, help: "Winning here knocks over adjacent pins." }
  ],
  earlyMarket: [
    { name: "Long-read genomics researchers", note: "Traded accuracy for read length early on." },
    { name: "Field and outbreak sequencing",  note: "Portability was the reason to buy." }
  ],
  segments: [
    {
      id: "core",
      name: "Sequencing core facilities",
      job: "Offer researchers a reliable menu of sequencing services, including plasmid and long-read work, at predictable cost and turnaround.",
      roles: { user: "Core staff scientist", technical: "Core director", economic: "Core director with institutional finance" },
      alternative: "Illumina fleet for most work; Sanger or mail-in services for plasmids",
      scores: {
        target:   { s: 4, tag: "assumption", note: "Core directors are few, known, and run recharge budgets." },
        reason:   { s: 3, tag: "assumption", note: "Sanger demand is falling and users ask for plasmid and long-read services." },
        whole:    { s: 3, tag: "assumption", note: "Instruments and workflows exist; LIMS and billing fit are uneven." },
        compete:  { s: 2, tag: "assumption", note: "Illumina is entrenched and adding methylation and long-range options." },
        partners: { s: 3, tag: "assumption", note: "Automation and LIMS partners exist but need orchestrating." },
        channel:  { s: 4, tag: "assumption", note: "Concentrated buyers reachable by direct sales and user groups." },
        price:    { s: 3, tag: "assumption", note: "Recharge price must compete with roughly $15 mail-in plasmid services." },
        next:     { s: 5, tag: "assumption", note: "Each core exposes many labs; a working core playbook transfers to other cores." }
      },
      gaps: [
        { item: "High-throughput instruments and plasmid workflow", status: "has" },
        { item: "LIMS, billing, and automation integration", status: "partner" },
        { item: "References from comparable cores running it routinely", status: "missing" }
      ],
      position: {
        target: "sequencing core directors", need: "need to replace shrinking Sanger revenue with services their users now want",
        category: "a production long-read service platform", benefit: "runs plasmid, long-read, and methylation work on one instrument",
        alternative: "adding more short-read capacity or sending users to mail-in services", difference: "it keeps that demand, and its revenue, inside the core"
      },
      unlocks: [ { name: "Small academic labs (served through the core)", via: "word of mouth" }, { name: "Methylation and epigenetics labs", via: "whole product" } ]
    },
    {
      id: "biopharma",
      name: "Biopharma construct verification",
      job: "Confirm a plasmid or viral vector is exactly right before it goes into an expensive downstream step.",
      roles: { user: "Molecular biology scientist", technical: "Platform or analytical lead", economic: "Department head, with QA sign-off" },
      alternative: "Sanger primer walking, PacBio, or an outside whole-plasmid or AAV service",
      scores: {
        target:   { s: 3, tag: "assumption", note: "Buyer is identifiable, but QA adds an approver." },
        reason:   { s: 4, tag: "assumption", note: "A wrong construct can waste weeks of downstream work." },
        whole:    { s: 2, tag: "assumption", note: "Analysis workflows exist; GMP-ready documentation is unverified." },
        compete:  { s: 3, tag: "assumption", note: "PacBio leads the accuracy argument; services compete too." },
        partners: { s: 3, tag: "assumption", note: "Some biopharma partners exist; they rarely allow public references." },
        channel:  { s: 3, tag: "assumption", note: "Direct sales; long evaluation cycles." },
        price:    { s: 4, tag: "assumption", note: "Willingness to pay is high relative to the cost of a failed batch." },
        next:     { s: 4, tag: "assumption", note: "Could lead into cell and gene therapy QC." }
      },
      gaps: [
        { item: "Plasmid and AAV analysis workflows", status: "has" },
        { item: "QA-ready reporting and documentation", status: "missing" },
        { item: "Public peer references", status: "missing" }
      ],
      position: {
        target: "biopharma construct and vector teams", need: "need to know a construct is exactly right before an expensive step",
        category: "an in-house construct verification workflow", benefit: "reads the whole construct in one run with same-week answers",
        alternative: "Sanger primer walking or an outside service", difference: "it keeps the data and the timeline in-house"
      },
      unlocks: [ { name: "Cell and gene therapy QC", via: "whole product" } ]
    },
    {
      id: "methyl",
      name: "Methylation and epigenetics labs",
      job: "Measure DNA modifications without a separate conversion workflow.",
      roles: { user: "Postdoc or graduate researcher", technical: "Lab bioinformatician", economic: "PI, from grant budget" },
      alternative: "Bisulfite or enzymatic (EM-seq) conversion on short-read platforms",
      scores: {
        target:   { s: 3, tag: "assumption", note: "Many independent PIs; no single buyer." },
        reason:   { s: 3, tag: "assumption", note: "Native calling is valued, but EM-seq is good enough for many." },
        whole:    { s: 2, tag: "assumption", note: "Calling exists; analysis standards are still settling." },
        compete:  { s: 2, tag: "assumption", note: "EM-seq is a cheaper, credible incumbent." },
        partners: { s: 2, tag: "assumption", note: "Few named analysis partners for this job." },
        channel:  { s: 2, tag: "assumption", note: "Fragmented buyers; often reached through cores." },
        price:    { s: 3, tag: "assumption", note: "Grant budgets are under pressure." },
        next:     { s: 3, tag: "assumption", note: "Could lead to translational epigenetics." }
      },
      gaps: [
        { item: "Native modification detection", status: "has" },
        { item: "Agreed analysis and reporting standards", status: "missing" },
        { item: "Independent concordance data reviewers trust", status: "partner" }
      ],
      position: {
        target: "epigenetics PIs", need: "need modification data without damaging conversion steps",
        category: "a native methylation sequencing method", benefit: "reads sequence and modifications in the same run",
        alternative: "bisulfite or EM-seq conversion", difference: "it also reads 5hmC and long-range methylation patterns"
      },
      unlocks: [ { name: "Sequencing core facilities", via: "word of mouth" } ]
    },
    {
      id: "small",
      name: "Small labs with routine plasmid checks",
      job: "Get a trustworthy plasmid sequence back quickly and cheaply.",
      roles: { user: "Graduate student", technical: "Lab manager", economic: "PI" },
      alternative: "Mail-in whole-plasmid services, many of which already run ONT",
      scores: {
        target:   { s: 2, tag: "assumption", note: "Numerous but small, scattered budgets." },
        reason:   { s: 1, tag: "assumption", note: "Mail-in services already solve the job well." },
        whole:    { s: 2, tag: "assumption", note: "The lab would have to own prep, analysis, and upkeep." },
        compete:  { s: 1, tag: "assumption", note: "Roughly $15, next-day services are hard to beat." },
        partners: { s: 3, tag: "assumption", note: "Services are effectively ONT's partners here." },
        channel:  { s: 3, tag: "assumption", note: "Easy to reach, low order value." },
        price:    { s: 1, tag: "assumption", note: "Owning loses to per-sample outsourcing at low volume." },
        next:     { s: 2, tag: "assumption", note: "Wins here mostly grow the service providers." }
      },
      gaps: [
        { item: "Low-cost instrument", status: "has" },
        { item: "Someone in the lab to own the workflow", status: "missing" },
        { item: "A reason to stop outsourcing", status: "missing" }
      ],
      position: {
        target: "small academic labs", need: "need plasmid checks back fast",
        category: "a benchtop sequencer", benefit: "gives answers on their own schedule",
        alternative: "mail-in plasmid services", difference: "no shipping wait"
      },
      unlocks: []
    }
  ],
  firstMove: "Interview three to five core directors who recently dropped or kept Sanger: who approved the change, what the recharge price had to beat, and which integrations nearly stopped it.",
  killCriteria: [
    "Core directors say users prefer mail-in services, so an in-house service cannot recover its cost.",
    "Funding pressure means cores are cutting, not adding, services this year.",
    "The interview shows end-user labs, not core directors, actually decide which platform gets used."
  ],
  ignored: [
    "Vendor performance claims that no independent source confirms.",
    "Clinical and diagnostic markets: regulatory strategy is out of scope.",
    "Segments described only by field, title, size, or demographics.",
    "Announcing the chasm crossed because of funding, press, or unit sales.",
    "Choosing a segment because it is the largest or fastest growing."
  ],
  sources: [
    { id: "CO",  label: "ONT company strategy and market stage", url: "agent_sources/01_ont_company_strategy.md", date: "researched 2026-11-04" },
    { id: "WP",  label: "ONT whole product by segment", url: "agent_sources/02_ont_whole_product.md", date: "researched 2026-11-04" },
    { id: "ALT", label: "Alternatives to owning ONT", url: "agent_sources/03_alternatives.md", date: "researched 2026-11-04" },
    { id: "SEG", label: "Customer evidence and adoption barriers", url: "agent_sources/04_segment_evidence.md", date: "researched 2026-11-04" },
    { id: "CTC", label: "Crossing the Chasm as a decision method", url: "agent_sources/05_crossing_the_chasm_framework.md", date: "researched 2026-11-04" },
    { id: "I1",  label: "Customer interview (anonymized)", url: "", date: "not yet conducted" }
  ]
};

