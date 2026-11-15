import json, sys

path = sys.argv[1]
text = open(path).read()
head, body = text.split("const STRATEGY = ", 1)
data = json.loads(body.rstrip().rstrip(";"))

seg = {s["id"]: s for s in data["segments"]}
SCAN = "Nov 14, 2026 market scan"

def add_note(sid, crit, extra):
    seg[sid]["scores"][crit]["note"] = seg[sid]["scores"][crit]["note"].rstrip() + " " + extra

# --- Recommendation and positioning: state a position, keep caveats in notes ---
data["recommendation"]["call"] = (
    "Start with institutional cores that are rebuilding their plasmid and long-read service menus, "
    "but only cores that can hold users against $15 mail-in services. The Nov 14 scan shows cores "
    "retiring Sanger often send users to another core or a vendor rather than launching an in-house "
    "nanopore service, so ONT's real choice is a channel decision: equip cores to compete with its "
    "own mail-in channel, or let services own the routine plasmid job. Research biopharma is the "
    "strongest alternative; this remains a hypothesis until a core purchasing episode is validated."
)
seg["core"]["position"]["category"] = "an in-house, ONT-based plasmid and long-read service"
seg["core"]["position"]["benefit"] = "keeps routine plasmid and long-read work, and its recharge revenue, inside the institution"
seg["core"]["position"]["alternative"] = "sending users to $15 mail-in services or a neighboring core"
seg["core"]["position"]["difference"] = (
    "offers what mail-in cannot: local consultation, bundling with other core services and "
    "internal billing. It cannot win on price alone"
)

# --- Score notes from CANDIDATE_UPDATES 2026-11-14 ---
add_note("core", "reason", f"{SCAN}: Sanger exits continue (NC State, Feb 2026; UC Davis), but users were redirected to other cores or vendors, not to in-house nanopore plasmid service. Sanger decline is not yet evidence of ONT adoption.")
add_note("core", "price", f"{SCAN}: mail-in whole-plasmid lists at $15 with same-day results (Eurofins, vendor claim) vs. $19.50 internal at Guelph's core.")
add_note("core", "compete", f"{SCAN}: several cores run PromethION next to PacBio Revio (NYU, Missouri). PacBio cut Vega's run price to $995 and reports most Q3 placements went to new customers, while its own finances weaken.")
add_note("core", "target", f"{SCAN}: the FY27 budget request again proposes NIH cuts and a 15% indirect-cost cap; Congress and courts have resisted, but capital-approval uncertainty persists.")
seg["core"]["alternative"] = "Illumina (and now Roche AXELIOS) for short reads; PacBio Revio or Vega for long reads; mail-in nanopore services or a neighboring core for plasmids"
add_note("methyl", "whole", f"{SCAN}: an independent 2026 benchmark (Nature Communications, read via news summary) found newer default Dorado models miss more CpG calls than older ones, so labs need model-version guidance.")
seg["methyl"]["gaps"].append({"item": "Model-version guidance for routine CpG calling", "status": "missing"})
add_note("small", "partners", f"{SCAN}: the channel keeps widening, with a Plasmidsaurus–Addgene partnership (Mar 2026) and an EU RNA-seq hub.")
add_note("biopharma", "compete", f"{SCAN}: GENEWIZ, which sells both platforms, again reports GridION and Revio comparable for AAV QC (2026 poster, snippet only). PacBio added compliance controls to Vega.")
data["killCriteria"].append("Cores retiring Sanger send plasmid users to other cores or mail-in vendors rather than launching an in-house nanopore service. Early scan evidence (NC State, UC Davis) points this way.")

# --- New sources ---
def src(i, label, url, date, typ, verification, limitation, segments):
    return {"id": i, "label": label, "url": url, "date": date, "type": typ, "verification": verification,
            "limitation": limitation, "supports": "Scan evidence for a score note or market-signal row; not proof of a numerical score.",
            "segments": segments}
snip = "Snippet-only in the Nov 14 scan; page not fully read"
fetched = "Fetched in the Nov 14 scan"
new_sources = [
    src("R10", "Eurofins $15 whole-plasmid sequencing", "https://eurofinsgenomics.com/en/products/nanopore-sequencing/whole-plasmid-sequencing", "undated; checked 2026-11-14", "Vendor offering", snip, "List price and turnaround claim; not a measured average or a quote for a specific institution.", ["core", "small"]),
    src("R11", "Older nanopore models lead CpG analysis (Kulkarni et al., Nat Commun 2026)", "https://www.azonano.com/news.aspx?newsID=41767", "2026-07-16", "Scientific (trade-press summary)", fetched + " (news summary; paper not read)", "Benchmark predates Dorado v6.0 models; read the paper (DOI 10.1038/s41467-026-75183-6) before relying on details.", ["methyl", "core"]),
    src("R12", "NC State Genomic Sciences Lab ends Sanger (Feb 2026)", "https://research.ncsu.edu/gsl/?p=108", "effective 2026-02-02", "Institutional notice", snip + "; page now 404", "Does not say where users went.", ["core"]),
    src("R13", "UC Davis DNA Technologies Core: Sanger closed", "https://dnatech.ucdavis.edu/?p=1568", "undated; checked 2026-11-14", "Institutional notice", snip, "One institution; redirects Sanger to Berkeley rather than to an in-house nanopore plasmid service.", ["core"]),
    src("R14", "UC Riverside adds PromethION 24 and P2 services", "https://lists.ucr.edu/pipermail/iigb_all/attachments/20260715/3a22e962/attachment-0001.pdf", "2026-07-15", "Institutional notice", snip, "Adding capacity is not evidence of plasmid-service volume or economics.", ["core"]),
    src("R15", "NYU Langone Genome Technology Center", "https://med.nyu.edu/research/scientific-cores-shared-resources/genome-technology-center", "undated; checked 2026-11-14", "Institutional service page", snip, "Lists platforms, not usage share between them.", ["core"]),
    src("R16", "University of Missouri Genomics Core long-read sequencing", "https://mugenomicscore.missouri.edu/long_read_sequencing.html", "undated; checked 2026-11-14", "Institutional service page", snip, "Lists platforms, not usage share between them.", ["core"]),
    src("R17", "PacBio Vega: faster runs, more HiFi data, compliance controls", "https://www.pacb.com/press_releases/pacbio-announces-faster-runs-up-to-50-more-hifi-data-and-new-compliance-controls-for-the-vega-system/", "2026-08-05 (per snippet)", "Competitor vendor offering", snip, "Competitor claims; list prices and output need application-matched comparison.", ["core", "biopharma", "methyl"]),
    src("R18", "PacBio Q3 2026 results summary", "https://www.panabee.com/news/pacific-biosciences-earnings-q3-2026", "2026-11-04", "Independent summary (AI-generated)", fetched + "; check against PacBio's own release", "Secondary summary of earnings; numbers need a primary-source check.", ["core", "biopharma"]),
    src("R19", "Addgene and Plasmidsaurus strategic partnership", "https://www.globenewswire.com/news-release/2026/03/24/3261153/0/en/Addgene-and-Plasmidsaurus-Announce-Strategic-Partnership-to-Scale-Sequencing-for-Leading-Plasmid-Repository.html", "2026-03-24", "Vendor announcement", snip, "Partnership announcement, not volume data.", ["core", "small"]),
    src("R20", "NIH indirect costs policy: recent developments (CRS IN12516)", "https://www.everycrsreport.com/reports/IN12516.html", "2026-04-17", "Policy report", snip, "Funding policy context, not a measure of core purchasing.", ["core", "methyl", "small"]),
    src("R21", "Roche AXELIOS 1 rollout in Asia Pacific", "https://macaubusiness.com/roche-opens-up-new-possibilities-for-genomic-research-in-asia-pacific-with-next-generation-sequencing-technology/", "~2026-11", "Competitor vendor announcement", snip, "Regional launch news; no US core placements shown.", ["core"]),
    src("R22", "GENEWIZ ASGCT 2026 AAV NGS poster", "https://web.genewiz.com/hubfs/05-2026%20ASGCT%20Posters/GENEWIZ%20Poster%20ASGCT%202026%20AAV%20NGS.pdf", "~2026-05", "Service-provider poster", snip + "; PDF text not extracted", "Provider sells both platforms; conclusions unverified.", ["biopharma"]),
    src("R23", "MD Anderson ATGC nanopore sequencing service", "https://www.mdanderson.org/research/research-resources/core-facilities/advanced-technology-genomics-core/services-and-fees/nanopore-sequencing.html", "current page; researched 2026-11-04", "Institutional service page", "Snippet-only in the Nov 4 source pack (SEG-18)", "Service listing, not usage volume.", ["core"]),
    src("R24", "Boston Children's IDDRC launches PromethION 24", "https://iddrc.org/?p=11654", "2025", "Institutional news", "Snippet-only in the Nov 4 source pack (SEG-19)", "Launch announcement, not usage volume.", ["core"]),
    src("R25", "Michigan State RTSF Sanger sample requirements", "https://rtsf.natsci.msu.edu/genomics/sample-requirements/sanger-sequencing-sample-requirements.aspx", "undated; researched 2026-11-04", "Institutional service page", "Snippet-only in the Nov 4 source pack (SEG-7)", "Snippet says Sanger is ending and cites Plasmidsaurus; page not fully read.", ["core", "small"]),
    src("R26", "Barcode-free multiplex plasmid sequencing (Uematsu & Baskin, eLife)", "https://elifesciences.org/articles/88794", "2025-04-25 (figures from 2023 preprint)", "Peer-reviewed paper", "Fetched in the Nov 4 source pack (SEG-2)", "Prices date from 2023–2025; check current list prices.", ["small", "core"]),
]
data["sources"].extend(new_sources)
for sid, refs in {"core": ["R10", "R12", "R13", "R14", "R16", "R17"], "methyl": ["R11"], "small": ["R10", "R19"], "biopharma": ["R17", "R22"]}.items():
    for r in refs:
        if r not in seg[sid]["evidenceRefs"]:
            seg[sid]["evidenceRefs"].append(r)

# --- Market signals page data ---
data["marketSignals"] = {
    "scanDate": "2026-11-14",
    "headline": "Cores dropping Sanger is not the same as cores adopting ONT.",
    "takeaways": [
        {"lens": "Moore: competition", "text": "The routine plasmid job has already crossed to nanopore, but through mail-in services, not ONT's own whole product. Cores must beat a $15, same-day vendor result.", "refs": ["R10", "R26"]},
        {"lens": "Moore: compelling reason to buy", "text": "Cores leaving Sanger often redirect users to another core or vendor. The trigger exists; the in-house nanopore response is the unproven part.", "refs": ["R12", "R13", "R25"]},
        {"lens": "Levitt: expected product", "text": "Where cores do add ONT, it often sits beside PacBio Revio. ONT wins a slot in the core, so the expected product is a service that is easy to run next to other platforms.", "refs": ["R15", "R16", "R14"]}
    ],
    "channel": {
        "question": "Should ONT equip cores to compete with the mail-in services that already run its technology?",
        "nodes": [
            {"id": "ont", "label": "Oxford Nanopore", "sub": "instruments, flow cells, software"},
            {"id": "mailin", "label": "Mail-in services", "sub": "Plasmidsaurus, Eurofins, GENEWIZ"},
            {"id": "core", "label": "Institutional cores", "sub": "the candidate beachhead"},
            {"id": "labs", "label": "Research labs", "sub": "need a trusted plasmid or long-read result"}
        ],
        "edges": [
            {"from": "ont", "to": "mailin", "label": "sells platform", "kind": "supply"},
            {"from": "ont", "to": "core", "label": "sells platform", "kind": "supply"},
            {"from": "mailin", "to": "labs", "label": "$15 result, same day", "kind": "sell"},
            {"from": "core", "to": "labs", "label": "$19.50 result, next day", "kind": "sell"},
            {"from": "mailin", "to": "core", "label": "competes for the same lab orders", "kind": "conflict"}
        ],
        "note": "Every lab order ONT's mail-in partners win is still ONT consumable revenue. Backing cores only pays off if they add jobs that mail-in services can't serve, such as consultation, bundled long-read work and internal billing."
    },
    "prices": [
        {"provider": "Eurofins Genomics (mail-in)", "price": "$15 per plasmid", "turnaround": "Same day on receipt (>90%, vendor claim)", "platform": "Nanopore", "checked": "2026-11-14", "refs": ["R10"]},
        {"provider": "Plasmidsaurus (mail-in)", "price": "about $15 per plasmid", "turnaround": "Next day (typical)", "platform": "Nanopore", "checked": "2023–2025 figure; recheck", "refs": ["R26", "R2"]},
        {"provider": "University of Guelph core", "price": "$19.50 per plasmid (academic)", "turnaround": "Next day", "platform": "PromethION 24", "checked": "undated page", "refs": ["R3"]},
        {"provider": "Sanger read (for contrast)", "price": "$4–5 per read; several reads per plasmid", "turnaround": "1–2 days", "platform": "Capillary", "checked": "2023–2025 figure", "refs": ["R26"]}
    ],
    "timeline": [
        {"when": "Undated", "who": "University of Guelph", "event": "Replaced Sanger with a PromethION 24 plasmid and amplicon service", "kind": "adopt", "refs": ["R3"]},
        {"when": "2025", "who": "MD Anderson ATGC", "event": "Added PromethION nanopore service with free consultation", "kind": "adopt", "refs": ["R23"]},
        {"when": "2025", "who": "Boston Children's IDDRC", "event": "Launched PromethION 24 sequencing", "kind": "adopt", "refs": ["R24"]},
        {"when": "Feb 2026", "who": "NC State GSL", "event": "Ended Sanger; where users went is unknown", "kind": "exit", "refs": ["R12"]},
        {"when": "Undated", "who": "UC Davis DNA Tech Core", "event": "Closed Sanger; redirects users to the Berkeley core", "kind": "exit", "refs": ["R13"]},
        {"when": "Undated", "who": "Michigan State RTSF", "event": "Ending Sanger, pointing users to Plasmidsaurus", "kind": "exit", "refs": ["R25"]},
        {"when": "Jul 2026", "who": "UC Riverside Genomics Core", "event": "Added PromethION 24 and P2 services", "kind": "adopt", "refs": ["R14"]},
        {"when": "Current", "who": "NYU Langone; Missouri", "event": "Offer PromethION 24 alongside PacBio Revio", "kind": "shared", "refs": ["R15", "R16"]}
    ],
    "competitors": [
        {"name": "PacBio Vega", "move": "Run price cut from $1,100 to $995, output up to 90 Gb HiFi; 35 Q3 placements, mostly new customers", "caveat": "PacBio lowered guidance again and its cash is falling", "refs": ["R17", "R18"]},
        {"name": "Roche AXELIOS 1 (SBX)", "move": "Research-use rollout in Asia Pacific with a free analysis suite", "caveat": "No US core placements shown", "refs": ["R21"]},
        {"name": "Illumina 5-base", "move": "Methylation on short-read instruments cores already own", "caveat": "Contests methylation uniqueness, not phased or native long-range work", "refs": ["R9"]},
        {"name": "Mail-in services", "move": "Plasmidsaurus–Addgene partnership; RNA-seq expansion", "caveat": "Run on ONT, so they are also ONT's channel", "refs": ["R19", "R10"]}
    ]
}

data["meta"]["datasetId"] = "ONT-2026-11-14-scan1"
data["meta"]["evidenceDate"] = "2026-11-14"

out = head + "const STRATEGY = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n"
open(path, "w").write(out)
print("ok", len(data["sources"]), "sources")
