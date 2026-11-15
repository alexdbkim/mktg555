"""V062 part 2: where ONT has and hasn't crossed the chasm, by application (research 2026-11-14).

Run once on V062 after v062_source_corrections.py: python3 -I tools/v062_applications.py V062
"""
import json, sys, pathlib

sp = pathlib.Path(sys.argv[1]) / "assets/strategy.js"
head, body = sp.read_text().split("const STRATEGY = ", 1)
data = json.loads(body.rstrip().rstrip(";"))
seg = {s["id"]: s for s in data["segments"]}

F, S = "Fetched and read 2026-11-14", "Snippet-only 2026-11-14; page not fully read"
def src(i, label, url, date, typ, ver, lim, segs):
    data["sources"].append({"id": i, "label": label, "url": url, "date": date, "type": typ, "verification": ver,
        "limitation": lim, "supports": "Evidence for the by-application crossing verdicts.", "segments": segs})
ALL = ["core", "biopharma", "methyl", "small"]
src("R29", "ONT interim results, six months to 30 June 2026", "https://www.directorstalkinterviews.com/wp-content/uploads/2026/08/ont-interim-results-for-the-six-months-ended-30-june-2026-rns.pdf", "2026-08-19", "Company results (RNS, via mirror PDF)", F + " in full", "Company-reported; revenue by customer type, not by application.", ALL)
src("R30", "ONT H1 2026 results presentation", "https://nanoporetech.com/api/assets/f/196663/x/3eb76db2d2/ont-h1-26-results-presentation-final.pdf", "2026-08", "Company presentation", F, "Vendor strategy and market-size estimates (SAM) are claims, not measurements.", ALL)
src("R31", "ONT annual results for the year ended 31 Dec 2025", "https://a.storyblok.com/f/196663/x/eb9b67d55c/oxford-nanopore-annual-results-for-the-year-ended-31-december-2025-2-march-2026.pdf", "2026-03-02", "Company results", F, "Public-health revenue sits inside Research and isn't disclosed separately.", ALL)
src("R32", "ONT for infectious disease detection and surveillance in Africa: scoping review (Bastug et al.)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12263285/", "2025-07-15", "Peer-reviewed review", F, "Published studies, not a census of routine lab use.", ["core"])
src("R33", "SARS-CoV-2 sequencing capacity in US public health laboratories: 2024 survey", "https://aphl.org/resources/resource-detail/sars-cov-2-sequencing-capacity-in-us-public-health-laboratories-2024-survey-report", "2025-07", "Independent survey (APHL)", F, "42 US labs; platform counts overlap.", ["core"])
src("R34", "Clear Labs Clear Dx (ONT sequencer inside an automated system)", "https://www.clearlabs.com/wp-content/uploads/2022/08/APHL-2021-Clear-Labs-Poster.pdf", "2021-2023", "Partner vendor claim", S, "Vendor poster; shows a partner-supplied whole product.", ["core"])
src("R35", "WHO rapid communication: targeted NGS for drug-resistant TB", "https://www.who.int/publications/i/item/9789240076372", "2023-07", "Guideline (WHO)", S, "Endorsement, not deployment numbers; clinical use is outside this project's scope.", ["biopharma"])
src("R36", "Deeplex Myc-TB user guide (Illumina-based alternative)", "https://www.illumina.com/content/dam/illumina/gcs/assembled-assets/marketing-literature/deeplex-myc-tb-user-manual/user-guide-genoscreen-deeplex-myc-tb.pdf", "2023-03", "Competitor vendor document", S, "Competing WHO-listed product.", ["biopharma"])
src("R37", "Core-facility whole-plasmid services (UNSW Ramaciotti; Monash, Jan 2026)", "https://www.unsw.edu.au/science/ramaciotti/services/whole-plasmid-sequencing", "2025-2026", "Institutional service pages", S, "Examples of cores launching services, not a count of cores.", ["core", "small"])
src("R38", "ONT and UK Biobank epigenetic dataset (50,000 samples)", "https://nanoporetech.com/news/oxford-nanopore-and-uk-biobank-to-create-world-s-first-epigenetic-dataset-targeting-the-causes-of-cancer-dementia-complex-disease", "2024-11-26", "Vendor announcement", S + "; H1 2026 progress confirmed in R29", "A flagship project, not market-wide adoption.", ["core", "methyl"])
src("R39", "Scalable nanopore sequencing of human genomes (NIH CARD preprint)", "https://www.biorxiv.org/content/10.1101/2023.01.12.523790v2.full.pdf", "2023", "Scientific preprint", S, "One programme; preprint.", ["core"])
src("R40", "Ultrarapid nanopore genome sequencing in a critical care setting (Gorzynski et al., NEJM)", "https://doi.org/10.1056/NEJMc2112090", "2022-01-12", "Peer-reviewed letter", S, "12 patients; clinical, outside this project's scope.", ["core"])
src("R41", "Lonza and ONT launch direct RNA sequencing for GMP mRNA QC", "https://nanoporetech.com/news/lonza-and-oxford-nanopore-technologies-launch-direct-rna-sequencing-solution-for-gmp-mrna-quality-control", "2026-05-20", "Vendor announcement", S, "Launch, not independent validation; GMP is outside this project's scope.", ["biopharma"])
src("R42", "Full-length nanopore vs Illumina 16S comparison (Frontiers in Microbiology)", "https://www.frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2025.1633360/full", "2025", "Peer-reviewed paper", S, "One comparison; Illumina V3-V4 remains the common benchmark.", ["core"])
src("R43", "Using mobile sequencers in an academic classroom (eLife)", "https://elifesciences.org/articles/14258", "2016", "Peer-reviewed paper", S, "Feasibility study; no commercial significance.", ["small"])
src("R44", "QC sequencing technologies at Addgene", "https://blog.addgene.org/qc-sequencing-technologies-at-addgene", "undated", "Independent account (repository blog)", S, "Describes one repository's QC choice.", ["small", "core"])

data["applications"] = {
    "question": "Has ONT already crossed the chasm? It depends on the application.",
    "framing": "ONT isn't simply before or after the chasm. It has crossed in a couple of niches, is in the chasm in several, and is still early in most clinical and QC uses. That changes the beachhead question from \"where should ONT cross?\" to \"which next pin, starting from which niche it has already won?\"",
    "chartNote": "Each dot is an application, placed by our verdict. Dashed outlines are outside this research-use project's scope. Click a dot or name for its evidence.",
    "markers": [
        {"id": "routine", "label": "Routine use", "help": "Pragmatist customers buy it for routine work, not experiments or pilots."},
        {"id": "whole", "label": "Whole product", "help": "Kits, analysis, support and partners together deliver the result without the customer assembling it."},
        {"id": "refs", "label": "Peer references", "help": "Customers in the niche can point to respected peers already using it routinely (or a guideline endorses it)."},
        {"id": "leader", "label": "Niche leader", "help": "ONT-based workflows are the de facto standard in this niche, not one option among several."},
        {"id": "owns", "label": "ONT owns customer", "help": "ONT sells to and supports the end customer directly, rather than a service provider or partner owning the relationship and most of the value."}
    ],
    "items": [
        {"id": "plasmid", "name": "Whole-plasmid verification", "short": "Plasmid checks", "verdict": "crossed", "inScope": True,
         "summary": "Crossed, mainly through service providers. Mail-in services on ONT made whole-plasmid sequencing the routine check, but they, not ONT, own the customer.",
         "markers": {"routine": "yes", "whole": "yes", "refs": "yes", "leader": "yes", "owns": "no"},
         "for": ["Plasmidsaurus (ONT-based) reports over 7 million plasmids sequenced at about $15 each (vendor claim), and does most of Addgene's QC sequencing.", "Cores keep launching ONT plasmid services (UNSW, Monash in Jan 2026, UC Riverside, Guelph).", "ONT itself cites conversion from Sanger across all regions (H1 2026)."],
         "against": ["The value sits with a few service providers and prices are commoditized at about $15.", "ONT's Applied Industrial growth slowed to 6.2% in H1 2026 (from 27.2% in FY2025), and it says it must work on customer economics.", "Some academic cores are uneasy about competing with Plasmidsaurus."],
         "nextPin": "This is the pin already knocked down. Cores can reuse it, but only if they add what mail-in can't.",
         "refs": ["R37", "R44", "R29", "R2"]},
        {"id": "surveillance", "name": "Outbreak and decentralized pathogen surveillance", "short": "Outbreak surveillance", "verdict": "crossed", "inScope": False,
         "summary": "Crossed in decentralized, outbreak and lower-resource settings, but not the leader in high-throughput national labs.",
         "markers": {"routine": "yes", "whole": "partial", "refs": "yes", "leader": "partial", "owns": "partial"},
         "for": ["An African scoping review found 93 studies, 72 on surveillance, with the MinION Mk1B in 65% of them, at roughly $10-72 per sample.", "Clear Labs built an automated, FDA-authorized system around an ONT sequencer: a partner-supplied whole product."],
         "against": ["In a 2024 survey of 42 US public health labs, 81% used Illumina, 38% Clear Labs and only 10% ONT directly.", "90% of the African studies confirmed results with a non-ONT test first; bioinformatics and internet access are barriers.", "ONT doesn't report surveillance revenue separately."],
         "nextPin": "Shows the pattern again: ONT crosses where someone else packages the workflow.",
         "refs": ["R32", "R33", "R34", "R31"]},
        {"id": "popgen", "name": "Population-scale and structural-variant human genomics", "short": "Population genomics", "verdict": "crossing", "inScope": True,
         "summary": "In the chasm, with strong anchor programmes. Production-scale references exist, but revenue is project-based and lumpy.",
         "markers": {"routine": "partial", "whole": "partial", "refs": "yes", "leader": "unknown", "owns": "yes"},
         "for": ["UK Biobank's 50,000-sample methylome project processed over 15,000 samples in H1 2026 at more than 400 genomes a week.", "NIH CARD sequenced about 4,000 brains on ONT.", "ONT names genome centres, biobanks and core labs as its research target."],
         "against": ["Project roll-offs (e.g., Genomics England, NIHR) created a £4.7m headwind in H1 2026.", "No market-share data against PacBio."],
         "nextPin": "Cores serve exactly these users. A core beachhead could turn lumpy project revenue into recurring consumables.",
         "refs": ["R29", "R38", "R39", "R30"]},
        {"id": "methyl", "name": "Methylation and epigenetics research", "short": "Methylation", "verdict": "crossing", "inScope": True,
         "summary": "In the chasm. Native methylation is a real differentiator, but arrays and bisulfite/EM-seq remain the standard and analysis tools are still maturing.",
         "markers": {"routine": "partial", "whole": "partial", "refs": "partial", "leader": "no", "owns": "yes"},
         "for": ["Methylation comes from the same run, and UK Biobank is building a methylome dataset on ONT.", "ONT ships methylation and other targeted panels."],
         "against": ["A 2026 benchmark found newer default models miss more CpG calls than older ones.", "ONT's own H1 2026 deck lists productized bioinformatics pipelines as still needed.", "Illumina 5-base and PacBio also offer methylation."],
         "nextPin": "A natural add-on pin for cores: same instrument, same consumable, extra value.",
         "refs": ["R11", "R30", "R38", "R9"]},
        {"id": "tb", "name": "Drug-resistant TB targeted sequencing", "short": "TB sequencing", "verdict": "crossing", "inScope": False,
         "summary": "In the chasm. A WHO endorsement is a major pragmatist reference, but the regulated product only launched in 2025.",
         "markers": {"routine": "partial", "whole": "partial", "refs": "yes", "leader": "no", "owns": "partial"},
         "for": ["WHO's 2023-2024 guidance lists ONT's AmPORE-TB among the first targeted sequencing products.", "A regulated version runs with bioMérieux on GridION Dx."],
         "against": ["Deeplex Myc-TB on Illumina is a WHO-listed rival.", "WHO says targeted sequencing doesn't replace simpler rapid tests.", "No deployment numbers yet."],
         "nextPin": "A partner pin blocked by regulation; not a research-core beachhead.",
         "refs": ["R35", "R36", "R31"]},
        {"id": "microbiome", "name": "Microbiome, 16S and metagenomics", "short": "Microbiome", "verdict": "early", "inScope": True,
         "summary": "Early market for 16S and agriculture; UK clinical metagenomics is further along.",
         "markers": {"routine": "partial", "whole": "partial", "refs": "partial", "leader": "no", "owns": "yes"},
         "for": ["Benchmarks from 2024-2025 favour full-length nanopore 16S for species-level resolution.", "The NHS metagenomics network spans 18 sites and about 5,000 samples."],
         "against": ["Illumina V3-V4 remains the accuracy and cost benchmark.", "No adoption-share data."],
         "nextPin": "A possible later pin for cores (microbial and AMR work).",
         "refs": ["R42", "R29"]},
        {"id": "biopharmaqc", "name": "Biopharma QC (plasmid, AAV, mRNA)", "short": "Biopharma QC", "verdict": "early", "inScope": False,
         "summary": "Early market. Growing fast, but the GMP-grade whole product and references aren't there yet.",
         "markers": {"routine": "no", "whole": "no", "refs": "partial", "leader": "no", "owns": "yes"},
         "for": ["Lonza and ONT launched a GMP mRNA QC workflow in May 2026.", "BioPharma revenue grew 25% in H1 2026."],
         "against": ["ONT reports validation, contracting and product-availability delays, and slow conversion from evaluation to scaled use.", "No independent validation data."],
         "nextPin": "Research-stage construct work is in scope as a segment; regulated QC is not.",
         "refs": ["R41", "R29", "R22"]},
        {"id": "clinicalwgs", "name": "Rapid clinical / NICU genome sequencing", "short": "Rapid clinical WGS", "verdict": "early", "inScope": False,
         "summary": "Early market. Visionary references exist, but reimbursement, locked workflows and lab-system integration are missing.",
         "markers": {"routine": "no", "whole": "no", "refs": "partial", "leader": "no", "owns": "partial"},
         "for": ["Stanford's 2022 NEJM report reached a diagnosis in about 7 hours.", "Clinical revenue grew 35% in H1 2026."],
         "against": ["ONT itself cites reimbursement, evidence needs, contracting and pilots.", "Commercial rapid WGS mostly runs on other platforms."],
         "nextPin": "Outside this project's scope; a later pin fed by rare-disease research.",
         "refs": ["R40", "R29"]},
        {"id": "teaching", "name": "Teaching labs and classrooms", "short": "Teaching", "verdict": "early", "inScope": True,
         "summary": "Early market and commercially minor: easy to try, but no economic buyer or whole product.",
         "markers": {"routine": "no", "whole": "no", "refs": "partial", "leader": "unknown", "owns": "yes"},
         "for": ["Published classroom modules (e.g., eLife 2016; a 398-student university module)."],
         "against": ["Feasibility studies only; no revenue significance; not an ONT target segment."],
         "nextPin": "Builds familiarity in future users, not a beachhead.",
         "refs": ["R43"]}
    ],
    "soWhat": [
        {"lens": "Moore: whole product", "text": "ONT has crossed only where a partner supplies the whole product: Plasmidsaurus and cores for plasmids, Clear Labs and ARTIC for surveillance. Those pins are down, but ONT doesn't own the customer. Industrial growth slowed to 6.2% and consumables grew 2.7% in H1 2026.", "refs": ["R29", "R33", "R37"]},
        {"lens": "Moore: next pin", "text": "Research cores are the logical next pin. They already run plasmid services and serve the biobank and structural-variant users ONT names as its research target. Winning them would turn lumpy project revenue into recurring consumables, with methylation as an add-on.", "refs": ["R30", "R37", "R29"]},
        {"lens": "Risk", "text": "ONT's 2030 plan shifts its mix from about 65% research to about 60% applied (biopharma and clinical). A core beachhead must be framed as ONT's own stated research priority (genome centres, biobanks, core labs), not a side bet.", "refs": ["R30", "R31"]}
    ]
}
# fix a placeholder ref
for a in data["applications"]["items"]:
    a["refs"] = [r for r in a["refs"] if r]

# Recommendation and early-market labels now reflect the by-application view
data["recommendation"]["call"] = (
    "ONT has already crossed where partners package the whole product: routine plasmid checks via mail-in services and outbreak "
    "surveillance in decentralized settings. The next pin is institutional cores that are rebuilding plasmid and long-read service "
    "menus, matching ONT's own stated research target (genome centres, biobanks, core labs). But only cores that can hold users "
    "against $15 mail-in services qualify: NC State's 2026 Sanger exit sent users to outside vendors, not to nanopore. ONT's real "
    "choice is whether to equip cores to compete with its own mail-in channel. Research biopharma is the strongest alternative; "
    "this stays a hypothesis until a core purchasing episode is validated."
)
for e in data["earlyMarket"]:
    if e["name"].startswith("Field"):
        e["note"] = "Crossed in decentralized and outbreak settings, largely through partner-built workflows (see By application)."
    else:
        e["note"] = "Visionary users; population-scale programmes are now pulling this toward routine use (in the chasm)."
seg["core"]["evidenceRefs"] += ["R30", "R37"]
data["meta"]["datasetId"] = "ONT-2026-11-14-by-application"
sp.write_text(head + "const STRATEGY = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n")
print("applications added:", len(data["applications"]["items"]), "sources:", len(data["sources"]))
