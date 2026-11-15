"""V062 part 1: primary-source corrections to V061's scan data (verified 2026-11-14).

Run once on V062: python3 -I tools/v062_source_corrections.py V062
"""
import json, sys, pathlib

sp = pathlib.Path(sys.argv[1]) / "assets/strategy.js"
head, body = sp.read_text().split("const STRATEGY = ", 1)
data = json.loads(body.rstrip().rstrip(";"))
seg = {s["id"]: s for s in data["segments"]}
src = {s["id"]: s for s in data["sources"]}
V = "Fetched and checked 2026-11-14 (primary source)"

def fix(obj, key, old, new):
    assert old in obj[key], (key, old[:60])
    obj[key] = obj[key].replace(old, new)

# R18: AI summary -> PacBio's own 8-K
src["R18"].update(label="PacBio Q3 2026 financial results (Form 8-K, Ex. 99.1)",
    url="https://www.sec.gov/Archives/edgar/data/0001299130/000129913026000133/earnings8-kxex991xq3x26.htm",
    date="2026-11-04", type="Company filing (competitor)", verification=V,
    limitation="Company-reported results; Vega placements are not usage or share data.")
# R11: news summary -> the paper itself
src["R11"].update(label="Comprehensive benchmarking of tools for nanopore-based detection of DNA methylation (Kulkarni et al., Nat Commun 17:8685)",
    url="https://doi.org/10.1038/s41467-026-75183-6", date="2026-07-15", type="Peer-reviewed paper", verification=V + "; abstract and CpG results read",
    limitation="Benchmark predates Dorado v6.0 models; tests callers, not whole lab workflows.")
src["R10"].update(verification=V, date="undated page (footer 2024); checked 2026-11-14",
    limitation="Standard 2.5–25 kb is $15; typical turnaround one business day from receipt. List price, not a quote.")
src["R3"].update(verification=V, limitation="One core's price list ($19.50 academic, $25 commercial, next day, runs Tue/Thu); not prevalence, authority or economics across cores.")
src["R12"].update(label="NC State GSL: Sunsetting Sanger sequencing and fragment genotyping", url="https://research.ncsu.edu/gsl/?p=1471",
    date="effective 2026-02-02", verification=V, type="Institutional notice",
    limitation="Says other providers are cheaper and refers users to Eton Biosciences and GENEWIZ for Sanger; no nanopore option mentioned.")
src["R13"].update(label="UC Davis: UCDNA Sequencing Facility closure (June 2023)", url="https://dnaseq.ucdavis.edu/news/ucdna-sequencing-facility-closure",
    date="2023-06-30", verification="Snippet-only (page returned 403); corrected 2026-11-14 from an earlier misattribution to the DNA Technologies Core",
    limitation="A 2023 closure; older than the other signals and the destination of users is not confirmed.")
src["R17"].update(verification=V, date="2026-08-05",
    limitation="Competitor claim: 60 to 90 Gb per run and run price $1,100 to $995 (about 40% lower cost per Gb); compare application-matched outputs.")
data["sources"].append({"id": "R27", "label": "Oxford Nanopore store price list", "url": "https://store.nanoporetech.com/priceList.html",
    "date": "undated; checked 2026-11-14", "type": "Vendor price list", "verification": V,
    "limitation": "List prices (MinION/GridION flow cell $840; MinION Mk1D $3,150); excludes discounts, labor and compute.",
    "supports": "Instrument and consumable cost context.", "segments": ["small", "core", "biopharma"]})
data["sources"].append({"id": "R28", "label": "GENEWIZ Plasmid-EZ whole-plasmid sequencing", "url": "https://www.genewiz.com/public/services/whole-plasmid-sequencing/plasmid-ez-sequencing",
    "date": "undated; checked 2026-11-14", "type": "Vendor offering", "verification": V + "; price not shown (a $10 promotion seen only in a snippet)",
    "limitation": "Turnaround claim only; same price for any plasmid size.", "supports": "Mail-in competitor benchmark.", "segments": ["core", "small"]})

# Text corrections that relied on the wrong claims
fix(seg["core"]["scores"]["reason"], "note", "(NC State, Feb 2026; UC Davis), but users were redirected to other cores or vendors, not to in-house nanopore plasmid service.",
    "(NC State ended Sanger in Feb 2026, saying other providers are cheaper, and referred users to Sanger vendors Eton and GENEWIZ; a UC Davis facility closed in 2023). Neither pointed users to an in-house nanopore plasmid service.")
fix(seg["core"]["scores"]["compete"], "note", "reports most Q3 placements went to new customers, while its own finances weaken.",
    "says over 90% of Q3 2026 Vega shipments went to new customers, while its cash fell from $279.5M to $199.4M in nine months.")
fix(seg["core"]["scores"]["price"], "note", "vs. $19.50 internal at Guelph's core.", "vs. $19.50 academic and $25 commercial at Guelph's core.")
data["killCriteria"][-1] = data["killCriteria"][-1].replace("Early scan evidence (NC State, UC Davis) points this way.", "NC State's 2026 exit (users sent to Sanger vendors) points this way.")
data["recommendation"]["call"] = data["recommendation"]["call"]
M = data["marketSignals"]
M["takeaways"][1]["text"] = "Cores leaving Sanger often send users to outside vendors. NC State cited cheaper providers and referred users to Sanger vendors, not to nanopore. The trigger exists; the in-house nanopore response is the unproven part."
for row in M["prices"]:
    if row["provider"].startswith("Eurofins"):
        row.update(price="$15 (2.5–25 kb); $30 up to 125 kb", turnaround="Typically 1 business day; same-day claim", checked="2026-11-14 (page footer 2024)")
    if row["provider"].startswith("Plasmidsaurus"):
        row.update(price="about $15 (snippet; no official price page)", turnaround="Overnight (vendor claim)", checked="2026-11-14, price unverified")
    if row["provider"].startswith("University of Guelph"):
        row.update(price="$19.50 academic; $25 commercial", turnaround="Next day; runs Tue/Thu", checked="2026-11-14 (page undated)")
M["prices"].insert(2, {"provider": "GENEWIZ Plasmid-EZ (mail-in)", "price": "Not published (one size, one price)", "turnaround": "As fast as 1 business day", "platform": "Long-read (not stated)", "checked": "2026-11-14", "refs": ["R28"]})
for row in M["timeline"]:
    if row["who"].startswith("NC State"):
        row["event"] = "Ended Sanger: other providers cheaper; users referred to Eton and GENEWIZ Sanger"
    if row["who"].startswith("UC Davis"):
        row.update(when="Jun 2023", who="UC Davis UCDNA Sequencing Facility", event="Closed (user destination not confirmed)")
M["competitors"][0]["move"] = "Run price cut from $1,100 to $995 and output up to 90 Gb (Aug 2026); 35 Q3 placements, over 90% to new customers"
M["competitors"][0]["caveat"] = "Cash down from $279.5M to $199.4M in nine months; guidance assumes no academic funding recovery"
seg["small"]["scores"]["price"]["note"] += " An ONT MinION flow cell lists at $840 and a MinION Mk1D at $3,150, so ownership only pays off at steady volume."
seg["small"]["evidenceRefs"].append("R27")
data["meta"]["datasetId"] = "ONT-2026-11-14-verified"
sp.write_text(head + "const STRATEGY = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n")
print("corrections applied")
