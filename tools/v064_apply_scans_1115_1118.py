"""V064: apply the Nov 15-18 daily scans (spot-checked 2026-11-18) and V063/FEEDBACK items 4 and 7.

Run once on a fresh copy of V063: python3 -I tools/v064_apply_scans_1115_1118.py V064
Scores are NOT changed (team decision). Low-confidence scan items are skipped; see V064/FEEDBACK.md.
"""
import json, sys, pathlib

folder = pathlib.Path(sys.argv[1])
CHECK = "Fetched and spot-checked 2026-11-18"

# ---------- strategy.js ----------
sp = folder / "assets/strategy.js"
text = sp.read_text()
head, body = text.split("const STRATEGY = ", 1)
d = json.loads(body.rstrip().rstrip(";"))
seg = {s["id"]: s for s in d["segments"]}
core, methyl, small = seg["core"], seg["methyl"], seg["small"]
existing = {s["id"] for s in d["sources"]}
assert "R45" not in existing

def src(rid, label, url, date, typ, verification, limitation, supports, segments):
    d["sources"].append(dict(id=rid, label=label, url=url, date=date, type=typ, verification=verification,
                             limitation=limitation, supports=supports, segments=segments))

src("R45", "Plasmid & microbe sequencing: Plasmidsaurus drop box and PO route (University of Warwick)",
    "https://warwick.ac.uk/fac/sci/lifesci/tic/genomics/plasmid_microbe/", "2024-08-29 (last revised)",
    "Institutional service page", CHECK, "Page revised 2024; current status not confirmed.",
    "A university facility routes plasmid work to a mail-in vendor instead of running it in-house.", ["core", "small"])
src("R46", "Plasmidsaurus sequencing drop box (Iowa Institute of Human Genetics)",
    "https://humangenetics.medicine.uiowa.edu/plasmidsaurus-sequencing", "undated (fees eff. 2026-03-01)",
    "Institutional service page", CHECK + "; linked long-read and fee pages also read",
    "One institute; drop-box volumes not reported.",
    "Weekly mail-in drop box beside the institute's own ONT long-read service (PromethION $1,150 per flow cell).", ["core"])
src("R47", "Rapid plasmid sequencing (MGH CCIB DNA Core)",
    "https://dnacore.mgh.harvard.edu/new-cgi-bin/site/pages/rapid_plasmid_sequencing_main.jsp", "2026 (FY27 rates from 2026-10-01)",
    "Institutional service page", CHECK + "; rate pages not read, so no price",
    "Purified DNA only, plasmids up to 25 kb; price not captured.",
    "A high-volume academic core runs an in-house ONT plasmid service with next-business-day results and still lists Sanger.", ["core"])
src("R48", "Full plasmid sequencing (ANU John Curtin School of Medical Research)",
    "https://jcsmr.anu.edu.au/full-plasmid-sequencing", "undated", "Institutional service page", CHECK,
    "Australian core; prices in AUD.",
    "Core PromethION plasmid service at AUD $30 with weekly batching (Wednesday in, Monday out): slower and dearer than mail-in.", ["core"])
src("R49", "Oxford Nanopore sequencing service and prices (Cornell BRC)",
    "https://www.biotech.cornell.edu/core-facilities-brc/services/minion-sequencing-oxford-nanopore", "undated",
    "Institutional price list", "Fetched by the 2026-11-16 scan; not re-checked",
    "Run recharges, not a plasmid price.",
    "Tiered PromethION run recharges: $2,900 internal / $3,625 academic / $4,750 industry for one sample.", ["core"])
src("R50", "Genomics Shared Resource sequencing and plasmid/amplicon service (Dartmouth)",
    "https://geiselmed.dartmouth.edu/gsr/sequencing/", "FY2027 rates", "Institutional price list",
    CHECK + "; linked plasmid page also read", "Plasmid price not posted; external rates by quote.",
    "ONT-only core: PromethION $1,264 and MinION $954 per flow cell (internal FY2027); ONT plasmid service with 1-2 day turnaround.", ["core"])
src("R51", "ENBRC Genomics Core pricing overview (Emory University)",
    "https://enbrc.emory.edu/genomicscore/rates/index.html", "2026-08-03", "Institutional price list", CHECK,
    "One core; PacBio prices not posted.",
    "A core adding long reads in 2026 lists PacBio Vega only; ONT is not offered.", ["core"])
src("R52", "Miami University's new DNA sequencer opens doors for student researchers",
    "https://miamioh.edu/news/2026/04/miami-universitys-new-dna-sequencer-opens-doors-for-student-researchers.html",
    "2026-04-08", "Customer voice (institutional news)", "Fetched by the 2026-11-18 scan; not re-checked",
    "University news story; the ~$1,100 run cost comes from a 2025 snippet.",
    "PacBio Vega reaches smaller institutions as a self-service instrument.", ["core"])
src("R53", "Molecular Resource Center price list (UTHSC)",
    "https://uthsc.edu/research/institutional-cores/mrc/price-list.php", "FY26 (eff. 2025-07-01)",
    "Institutional price list", "Fetched by the 2026-11-17 scan; not re-checked", "One core.",
    "Sanger plasmid at $5 per sample; no long-read service.", ["core", "small"])
src("R54", "Whole Plasmid Sequencing technical documentation PS-0002-E v1.2 (Plasmidsaurus)",
    "https://plasmidsaurus.com/technical-documentation/plasmid", "2026-09-22", "Vendor claim (service provider)", CHECK,
    "Vendor's own specification; turnaround and price not on this page.",
    "The mail-in augmented product a core must match: up to 300 kb, GenBank, AB1, FASTA, per-base data and an E. coli contamination estimate; colony/culture input via a separate ZeroPrep service.", ["core", "small"])
src("R55", "PlasmidGo whole-plasmid sequencing (Novogene Europe)",
    "https://web.novogene.com/plasmidgo", "undated (2026)", "Vendor claim (service provider)", CHECK,
    "List price; max size stated only as 'tens of kilobases'.",
    "A second large provider launches ONT-powered mail-in plasmid sequencing in the UK at £12 with one-day turnaround.", ["core", "small"])
src("R56", "Oxford Nanopore at Jefferies Global Healthcare Conference (transcript)",
    "https://www.investing.com/news/transcripts/oxford-nanopore-at-jefferies-global-healthcare-conference-sharper-focus-93CH-5032375",
    "2026-11-17", "Vendor claim (third-party transcript)",
    "Fetched by the 2026-11-17 scan; speaker names in the transcript are wrong, check the replay",
    "Third-party transcript; management statements are claims.",
    "ONT names research WGS with methylation as its research priority; cores and plasmid work are not mentioned.", ["core", "methyl"])
src("R57", "Oxford Nanopore document repository (items Oct 19-Nov 12, 2026)",
    "https://nanoporetech.com/resources/document-repository", "2026-10-19 to 2026-11-12", "Vendor content",
    "Fetched by the 2026-11-18 scan; first page only, not re-counted",
    "First listing page only; a tally, not a strategy statement.",
    "ONT's recent protocols and app notes cover methylation WGS and biopharma, with nothing for core plasmid services.", ["core", "methyl"])
src("R58", "New CEO for PacBio, updated chemistry for Vega system (Diagnostics World News)",
    "https://www.diagnosticsworldnews.com/news/2026/08/07/new-ceo-for-pacbio--updated-chemistry-for-vega-system",
    "2026-08-07", "Vendor claim (competitor, via trade press)", "Fetched by the 2026-11-16 scan; not re-checked",
    "Shipping status of the 5hmC caller not confirmed.", "PacBio Vega adds 5hmC calling, matching Revio.", ["methyl"])
src("R59", "Roche launches Axelios gene sequencer (Reuters, via WDEZ)", "https://wdez.com/?p=961888", "2026-06-29",
    "Independent news + customer voice", "Fetched by the 2026-11-16 scan; syndicated copy",
    "Syndicated copy of a Reuters story.",
    "AXELIOS lists at $750k and targets about 100 research placements in year one; a core voice expects pragmatists to wait.", ["core"])
src("R60", "Preliminary injunction against MGI Tech GmbH (ONT RNS)",
    "https://www.investegate.co.uk/announcement/rns/oxford-nanopore-technologies--ont/preliminary-injunction-against-mgi-tech-gmbh/9773972",
    "2026-09-16", "Company announcement", "Fetched by the 2026-11-16 scan; territories per Pinsent Masons commentary",
    "Preliminary; may change on appeal.", "Removes MGI's lower-priced nanopore rival (CycloneSEQ) from 8 European territories for now.", ["core"])
src("R61", "Congress extends government funding through December 11 (Harvard Office for Federal Relations)",
    "https://ofr.harvard.edu/news/2026/09/congress-extends-government-funding-through-december-11", "2026-09",
    "Fact (policy summary)", "Snippet-only 2026-11-15; NIH notice NOT-OD-26-131 returned an error",
    "Policy summary; purchasing effect is an inference.", "NIH runs at FY26 levels through Dec 11, 2026; upward award adjustments wait for FY27.", ["core"])
src("R62", "Untangling the outlook for NIH funding (Capstone DC)",
    "https://capstonedc.com/insights/healthcare-insights/untangling-the-outlook-for-nih-funding-and-its-impact-on-pharma/",
    "2026-10-12", "Independent view (policy analyst)", "Fetched by the 2026-11-16 scan; no award counts",
    "Analyst view.", "Forward funding cut the number of new NIH awards in 2026 and expands in 2027.", ["core"])

def add(path_obj, key, sentence):
    path_obj[key]["note"] = path_obj[key]["note"].rstrip() + " " + sentence

S = core["scores"]
add(S, "reason", "Nov 15-18 scans: cores answer the Sanger decline three ways. Some host a mail-in drop box instead of sequencing (Warwick; Iowa, which also runs ONT in-house). Some run their own ONT plasmid service at mail-in speed (MGH, next business day, Sanger kept; Dartmouth, 1-2 days). Lower-volume cores batch weekly (ANU, AUD $30). Volume may be the condition that qualifies a core. OHSU's Vollum Sanger core also closed (June 2025, snippet).")
add(S, "price", "Nov 16-17 scans: ANU charges AUD $30 per plasmid, weekly. Novogene's ONT-powered UK mail-in service lists £12, one day. Sanger stays cheap per read ($5 at UTHSC). Cornell's PromethION recharges run $2,900 / $3,625 / $4,750 (internal / academic / industry) per sample.")
add(S, "compete", "Nov 16-18 scans: cores adding long reads in 2026 sometimes choose PacBio Vega, not ONT (Emory lists Vega only; Miami University uses it self-service). Counter-example: Dartmouth's core is ONT-only. Roche AXELIOS lists at $750k and targets about 100 research placements in year one, with first buyers being large genome centres. ONT's European injunction removes MGI's low-price nanopore rival in 8 territories for now. The note now argues for a lower score; the team decides.")
add(S, "target", "Nov 15-17 scans: NIH is on a stopgap at FY26 levels through Dec 11, 2026, and analysts say forward funding cut new awards in 2026. Core capital decisions are likely slow this quarter. ONT's Nov 17 investor talk names research WGS with methylation as its research priority without naming cores, so the core is best framed as the place that priority gets delivered.")
add(S, "partners", "Example: Volta Labs automates PromethION library prep under ONT's Compatible Products Programme (May 2026), marketed to clinical labs, not cores.")
core["gaps"] += [
    {"item": "Mail-in parity: AB1, GenBank and contamination estimate outputs, sizes above 25 kb, next-day results", "status": "missing"},
    {"item": "ONT-authored core plasmid workflow, recharge template and app notes (none in ONT's Nov 2026 uploads)", "status": "missing"},
]
for r in ["R47", "R50", "R45", "R46", "R51", "R54", "R55", "R56"]:
    if r not in core["evidenceRefs"]:
        core["evidenceRefs"].append(r)

MS = methyl["scores"]
add(MS, "compete", "Nov 16 scan: PacBio Vega added a 5hmC caller (Aug 2026), so native 5hmC is no longer ONT-only on benchtop long-read systems.")
add(MS, "target", "Nov 17-18 scans: methylation-enabled WGS is ONT's named research priority, and its Nov 2026 uploads include a multiplex methylation WGS protocol and an application note. Vendor support is growing, which partly offsets PacBio's 5hmC parity.")
methyl["evidenceRefs"] += [r for r in ["R56", "R57", "R58"] if r not in methyl["evidenceRefs"]]

small["alternative"] = small["alternative"].rstrip(".") + "; ONT-powered mail-in now from several providers (Plasmidsaurus and Eurofins at $15, Novogene in the UK at £12); Sanger at $3.50-$5 per read for partial insert checks"
small["evidenceRefs"] += [r for r in ["R55", "R53"] if r not in small["evidenceRefs"]]

d["killCriteria"][3] = ("Cores retiring Sanger send plasmid users to other cores or mail-in vendors (including on-site drop boxes) rather than launching an in-house nanopore service. "
                        "NC State's 2026 exit (users sent to Sanger vendors) and drop boxes at Warwick and Iowa point this way; MGH and Dartmouth point the other way.")

d["recommendation"]["short"] = ("Next pin: institutional cores with enough plasmid and long-read volume to match mail-in speed. "
                                "ONT has crossed only where partners package the whole product; the open choice is whether to equip cores to compete with its own mail-in channel.")
d["meta"]["evidenceDate"] = "2026-11-18"
d["meta"]["datasetId"] = "ONT-2026-11-18-scans-1115-1118"

# ---------- market signals ----------
m = d["marketSignals"]
m["scanDate"] = "2026-11-14 to 2026-11-18"
m["headline"] = "Cores dropping Sanger is not the same as cores adopting ONT, and high-volume cores are the exception."
m["takeaways"].append({"lens": "Moore: target customer",
    "text": "Cores answer the Sanger decline three ways: host a mail-in drop box (Warwick, Iowa), batch an in-house service weekly (ANU), or run ONT at mail-in speed (MGH, Dartmouth). Only the last group looks like a beachhead, so volume is the qualifying condition.",
    "refs": ["R45", "R46", "R48", "R47", "R50"]})
m["takeaways"].append({"lens": "Levitt: augmented product",
    "text": "ONT's own new content goes to methylation WGS and biopharma, not core plasmid services. If cores are the next pin, ONT has to build their whole product: a workflow, a recharge template and parity with mail-in outputs.",
    "refs": ["R57", "R56", "R54"]})
for n in m["channel"]["nodes"]:
    if n["id"] == "mailin":
        n["sub"] = "Plasmidsaurus, Eurofins, Novogene"
    if n["id"] == "core":
        n["sub"] = "beachhead; some host drop boxes"
m["channel"]["note"] += " Some cores now act as a channel for mail-in services by hosting drop boxes (Warwick, Iowa), which sharpens the choice."
m["prices"][4:4] = [
    {"provider": "Novogene PlasmidGo (UK mail-in)", "price": "£12", "turnaround": "1 day after receipt", "platform": "Nanopore",
     "checked": "2026-11-18", "refs": ["R55"]},
    {"provider": "MGH CCIB DNA Core", "price": "FY27 rate pages (not captured)", "turnaround": "Usually next business day; up to 25 kb",
     "platform": "Nanopore", "checked": "2026-11-18", "refs": ["R47"]},
    {"provider": "Dartmouth GSR", "price": "Not posted", "turnaround": "1-2 days; runs Mon/Thu", "platform": "Nanopore",
     "checked": "2026-11-18", "refs": ["R50"]},
    {"provider": "ANU JCSMR core", "price": "AUD $30", "turnaround": "Weekly: Wed in, Mon out", "platform": "PromethION",
     "checked": "2026-11-18", "refs": ["R48"]},
]
m["prices"].append({"provider": "UTHSC core Sanger (for contrast)", "price": "$5 per sample", "turnaround": "Not checked",
                    "platform": "Capillary", "checked": "FY26 price list", "refs": ["R53"]})
m["timeline"] += [
    {"when": "Current", "who": "MGH CCIB DNA Core", "event": "In-house ONT plasmid service, next business day; Sanger still offered", "kind": "adopt", "refs": ["R47"]},
    {"when": "FY2027", "who": "Dartmouth GSR", "event": "ONT-only long-read core with a 1-2 day plasmid service", "kind": "adopt", "refs": ["R50"]},
    {"when": "Current", "who": "ANU JCSMR", "event": "In-house PromethION plasmid service, batched weekly", "kind": "adopt", "refs": ["R48"]},
    {"when": "2024", "who": "University of Warwick", "event": "Plasmid work routed to Plasmidsaurus by PO and daily drop-box pickup", "kind": "dropbox", "refs": ["R45"]},
    {"when": "2026", "who": "Iowa IIHG", "event": "Weekly Plasmidsaurus drop box beside its own ONT long-read service", "kind": "dropbox", "refs": ["R46"]},
    {"when": "Aug 2026", "who": "Emory ENBRC", "event": "New long-read service on PacBio Vega only", "kind": "vega", "refs": ["R51"]},
    {"when": "2026", "who": "Miami University", "event": "PacBio Vega as a self-service teaching and research instrument", "kind": "vega", "refs": ["R52"]},
]
m["competitors"] += [
    {"name": "PacBio Vega 5hmC", "move": "Vega chemistry update adds 5hmC calling (Aug 2026)", "caveat": "Narrows ONT's methylation edge; shipping status unconfirmed", "refs": ["R58"]},
    {"name": "Novogene PlasmidGo", "move": "ONT-powered UK mail-in plasmid service at £12, one day", "caveat": "More ONT revenue, but another mail-in rival for cores", "refs": ["R55"]},
    {"name": "MGI CycloneSEQ", "move": "Blocked in 8 European territories by ONT's preliminary injunction", "caveat": "Preliminary; low-price nanopore rival may return", "refs": ["R60"]},
]
m["parity"] = {
    "title": "Can a core match the mail-in product?",
    "note": "What each service publishes. Blank means not stated on the page, not absent. A core plasmid service has to meet the expected product before its consultation and bundling can count.",
    "columns": ["Plasmidsaurus", "Novogene", "MGH core", "Dartmouth core", "ANU core"],
    "rows": [
        {"label": "Price", "cells": ["~$15 (not on spec page)", "£12", "Rate pages", "Not posted", "AUD $30"]},
        {"label": "Turnaround", "cells": ["Overnight (claim)", "1 day", "Next business day", "1-2 days", "Weekly batch"]},
        {"label": "Max size", "cells": ["300 kb", "Tens of kb", "25 kb", "", ""]},
        {"label": "Input", "cells": ["Purified DNA; colonies via ZeroPrep", "", "Purified DNA", "Purified DNA", "Purified DNA or amplicon"]},
        {"label": "Outputs", "cells": ["GenBank, AB1, FASTA, contamination estimate", "Annotated map, raw data, QC", "", "FASTA, GenBank, HTML summary", "Quick-guide results"]},
    ],
    "refs": ["R54", "R55", "R47", "R50", "R48"],
}
sp.write_text(head + "const STRATEGY = " + json.dumps(d, indent=2, ensure_ascii=False) + ";\n")

# ---------- focused.js ----------
p = folder / "assets/focused.js"
t = p.read_text()
def rep(a, b):
    global t
    assert t.count(a) == 1, (t.count(a), a[:80])
    t = t.replace(a, b)

# FEEDBACK 7: two-sentence call on the card; full reasoning in a dialog.
rep('<p class="our-call"><strong>Our call</strong><br>${escapeHTML(STRATEGY.recommendation.call)}</p>',
    '<p class="our-call"><strong>Our call</strong><br>${escapeHTML(STRATEGY.recommendation.short||STRATEGY.recommendation.call)}${STRATEGY.recommendation.short?` <button type="button" class="text-button" data-full-call="1">Read the full reasoning</button>`:""}</p>')
rep('    if (target.dataset.appOpen)',
    '    if (target.dataset.fullCall) {openDialog("Our call: full reasoning",`<p>${escapeHTML(STRATEGY.recommendation.call)}</p><p class="caption">A hypothesis until a core purchasing episode is validated. Scores are team judgments.</p>`,target);return;}\n    if (target.dataset.appOpen)')

# New timeline kinds, parity table.
rep('const kinds={adopt:"Added ONT",exit:"Left Sanger",shared:"ONT beside PacBio"};',
    'const kinds={adopt:"Runs ONT in-house",exit:"Left Sanger",shared:"ONT beside PacBio",dropbox:"Hosts mail-in drop box",vega:"Chose PacBio Vega"};')
rep('  <p class="eyebrow" style="margin-top:26px">Competitor and channel moves</p>${comps}`;',
    '  ${m.parity?`<div class="table-wrap market-panel parity-panel"><table class="signal-table"><caption>${escapeHTML(m.parity.title)}</caption><thead><tr><th scope="col">Published spec</th>${m.parity.columns.map(c=>`<th scope="col">${escapeHTML(c)}</th>`).join("")}</tr></thead><tbody>${m.parity.rows.map(r=>`<tr><th scope="row">${escapeHTML(r.label)}</th>${r.cells.map(c=>`<td>${c?escapeHTML(c):\'<span class="muted">not stated</span>\'}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="caption">${escapeHTML(m.parity.note)} ${citations(m.parity.refs)}</p></div>`:""}\n  <p class="eyebrow" style="margin-top:26px">Competitor and channel moves</p>${comps}`;')
rep('if (!refsOk(M.takeaways)||!refsOk(M.prices)||!refsOk(M.timeline)||!refsOk(M.competitors)||!M.channel)',
    'if (!refsOk(M.takeaways)||!refsOk(M.prices)||!refsOk(M.timeline)||!refsOk(M.competitors)||(M.parity&&!refsOk([M.parity]))||!M.channel)')

# FEEDBACK 4: carry the channel decision into the challenge cards and first move.
rep('    ["integration","Integration erases the benefit",',
    '    ["channel","ONT should back mail-in instead","Its partners already won the routine plasmid job.","Every mail-in order is still ONT consumable revenue, and some cores already host mail-in drop boxes. If core directors cannot name jobs mail-in cannot serve (consultation, bundled long-read or methylation work, internal billing), backing cores would only move revenue between ONT channels. Then the next pin is a partner programme, not a core programme."],\n    ["integration","Integration erases the benefit",')
rep('Who approved it, what caused the search, and what alternatives were rejected?"]',
    'Who approved it, what caused the search, and what alternatives were rejected? Ask what it would take to keep plasmid users from mail-in services, and whether the core already hosts a drop box."]')
p.write_text(t)

css = folder / "assets/focused.css"
css.write_text(css.read_text() + """
/* V064: new timeline kinds and the parity table */
.core-timeline li.tl-dropbox::before{background:var(--warn);opacity:.6}
.core-timeline li.tl-vega::before{background:var(--muted);border-color:var(--warn)}
.tl-dropbox .tl-kind{color:var(--warn)}.tl-vega .tl-kind{color:var(--muted)}
.parity-panel{margin-top:22px}
.parity-panel .muted{color:var(--muted);font-style:italic}
""")
print("V064 applied to", folder)
