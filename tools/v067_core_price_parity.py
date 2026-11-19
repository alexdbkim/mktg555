"""V067: high-volume cores now price at or below mail-in (MGH, Fred Hutch); Seattle-area cores; Plasmidsaurus official price.

Run once on a fresh copy of V066: python3 -I tools/v067_core_price_parity.py V067
Scores are NOT changed.
"""
import json, sys, pathlib

folder = pathlib.Path(sys.argv[1])
sp = folder / "assets/strategy.js"
head, body = sp.read_text().split("const STRATEGY = ", 1)
d = json.loads(body.rstrip().rstrip(";"))
seg = {s["id"]: s for s in d["segments"]}
src_by_id = {s["id"]: s for s in d["sources"]}
assert "R71" not in src_by_id

def src(rid, label, url, date, typ, verification, limitation, supports, segments):
    d["sources"].append(dict(id=rid, label=label, url=url, date=date, type=typ, verification=verification,
                             limitation=limitation, supports=supports, segments=segments))

src("R71", "Genomics & Bioinformatics Shared Resource: rates and scheduling (Fred Hutch)",
    "https://www.fredhutch.org/en/research/shared-resources/core-facilities/genomics-bioinformatics/rates-scheduling.html",
    "2026-10-29 (last modified)", "Institutional price list", "Fetched and spot-checked 2026-11-18",
    "One core; turnaround for the plasmid service not captured.",
    "In-house ONT whole-plasmid sequencing at $15.00 internal / $26.35 external per sample, beside Sanger (3730xl) and PacBio library prep; a Eurofins drop box sits in the same building.", ["core"])
src("R72", "Nanopore sequencing service rates, external academic and medical centers (MGH CCIB DNA Core)",
    "https://dnacore.mgh.harvard.edu/new-cgi-bin/site/pages/nanopore_sequencing_pages/nanopore_sequencing_rates.amc.jsp",
    "2026 (no effective date shown)", "Institutional price list", "Fetched and spot-checked 2026-11-18",
    "No effective date on the page; MGB-member rate ($9.99) from a separate page read by a research agent.",
    "Rapid plasmid and amplicon sequencing at $14.39 per sample for external academic users: a core pricing below the $15 mail-in benchmark.", ["core"])
src("R73", "Long Read Sequencing Center: PacBio Revio services and rates (UW Genome Sciences)",
    "https://longreads.gs.washington.edu", "rates effective 2026-07-01", "Institutional price list",
    "Fetched 2026-11-18 by a research agent", "Rates page not re-checked by hand.",
    "A Seattle core that runs PacBio Revio only and is a PacBio certified service provider (Revio run about $1,115 internal).", ["core"])
src("R74", "The University of Washington Nanopore Sequencing Core (Brotman Baty Institute)",
    "https://brotmanbaty.org/platforms/the-university-of-washington-nanopore-sequencing-core", "undated",
    "Institutional service page", "Fetched 2026-11-18 by a research agent; instrument list snippet-only",
    "Prices by quote; plasmid work not mentioned.",
    "A UW ONT core (PromethION and GridION per snippet) without a plasmid service, in a campus served by many mail-in drop boxes.", ["core"])
src_by_id["R2"]["verification"] = "Fetched 2026-11-18 by a research agent: $15 for standard whole plasmid (<25 kb), under one day"
src_by_id["R2"]["date"] = "live, checked 2026-11-18"

core = seg["core"]
core["scores"]["price"]["note"] += (" Nov 18 check: high-volume cores now price at or below mail-in. MGH charges $14.39 per sample to external academics"
    " and Fred Hutch $15 internal ($26.35 external). Price parity is achievable at volume, so the price gap mainly hurts low-volume cores (ANU AUD $30, Guelph $19.50).")
core["scores"]["reason"]["note"] += " Fred Hutch (Seattle) runs a $15 in-house ONT plasmid service with a Eurofins drop box in the same building, so its users choose between the two daily."
core["evidenceRefs"] += [r for r in ["R71", "R72"] if r not in core["evidenceRefs"]]

m = d["marketSignals"]
m["takeaways"].append({"lens": "Moore: pricing",
    "text": "Price isn't the barrier for high-volume cores: MGH charges $14.39 to external academics and Fred Hutch $15 internally, at or below mail-in. What separates cores from mail-in is outputs, size limits, turnaround and volume.",
    "refs": ["R72", "R71", "R2"]})
for row in m["prices"]:
    if row["provider"].startswith("Plasmidsaurus"):
        row.update(price="$15 (<25 kb)", turnaround="Under 1 day (vendor claim)", checked="2026-11-18 (official page)", refs=["R2", "R54"])
    if row["provider"] == "MGH CCIB DNA Core":
        row.update(price="$14.39 external academic; $9.99 MGB members", checked="2026-11-18", refs=["R72", "R47"])
i = next(i for i, r in enumerate(m["prices"]) if r["provider"] == "MGH CCIB DNA Core")
m["prices"].insert(i + 1, {"provider": "Fred Hutch Genomics core (Seattle)", "price": "$15 internal; $26.35 external",
    "turnaround": "Not captured", "platform": "Nanopore (P2 Solo)", "checked": "2026-11-18 (page Oct 29, 2026)", "refs": ["R71"]})
m["timeline"] += [
    {"when": "Oct 2026", "who": "Fred Hutch Genomics (Seattle)", "event": "ONT whole-plasmid service at $15 internal, beside Sanger; Eurofins drop box in the same building", "kind": "adopt", "refs": ["R71"]},
    {"when": "Jul 2026", "who": "UW Long Read Sequencing Center", "event": "PacBio Revio only; PacBio certified service provider", "kind": "pacbio", "refs": ["R73"]},
]
par = m["parity"]
par["columns"].append("Fred Hutch core")
cells = {"Price": "$15 internal", "Turnaround": "", "Max size": "", "Input": "", "Outputs": "Assembled sequence, annotations (up to 5,000 reads)"}
for r in par["rows"]:
    r["cells"].append(cells[r["label"]])
    if r["label"] == "Price":
        r["cells"][0] = "$15 (<25 kb)"
        r["cells"][2] = "$14.39 (external academic)"
    if r["label"] == "Turnaround":
        r["cells"][0] = "Under 1 day (claim)"
par["refs"] = ["R54", "R2", "R55", "R47", "R72", "R50", "R48", "R71"]
d["meta"]["datasetId"] = "ONT-2026-11-18-core-price-parity"
sp.write_text(head + "const STRATEGY = " + json.dumps(d, indent=2, ensure_ascii=False) + ";\n")

p = folder / "assets/focused.js"
t = p.read_text()
a = 'dropbox:"Hosts mail-in drop box",vega:"Chose PacBio Vega"};'
assert t.count(a) == 1
p.write_text(t.replace(a, 'dropbox:"Hosts mail-in drop box",vega:"Chose PacBio Vega",pacbio:"Chose PacBio"};'))
css = folder / "assets/focused.css"
css.write_text(css.read_text() + "\n/* V067 */\n.core-timeline li.tl-pacbio::before{background:var(--muted);border-color:var(--warn)}\n.tl-pacbio .tl-kind{color:var(--muted)}\n")
print("V067 applied to", folder)
