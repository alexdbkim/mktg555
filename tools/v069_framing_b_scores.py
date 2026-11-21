"""V069: commit to framing B, re-score with published customer evidence, condense score notes,
add a 'Where Moore's model strains' critique, and fold in the Nov 20 source audit.

Run once on a fresh copy of V068, from tools/ (it imports v069_scores.py): cd tools && python3 v069_framing_b_scores.py ../V069
Full pre-V069 score notes are preserved verbatim in context_mds/score_notes_history.md.
Score changes and their reasons are logged in context_mds/score_changes_v069.md.
"""
import json, sys, pathlib

folder = pathlib.Path(sys.argv[1])
sp = folder / "assets/strategy.js"
head, body = sp.read_text().split("const STRATEGY = ", 1)
d = json.loads(body.rstrip().rstrip(";"))
assert "strains" not in d["learning"], "already applied"
seg = {s["id"]: s for s in d["segments"]}
ids = {s["id"] for s in d["sources"]}

# ---------- 0. New sources (customer evidence, Nov 20) ----------
from v069_scores import SCORES, NEW_SOURCES, NEW_IDS  # noqa: E402  (kept separate so the research can be reviewed on its own)
for rid, label, url, date, typ, ver, lim, sup in NEW_SOURCES:
    assert rid not in ids
    d["sources"].append(dict(id=rid, label=label, url=url, date=date, type=typ, verification=ver,
                             limitation=lim, supports=sup, segments=["core", "biopharma", "methyl", "small"]))
ids |= NEW_IDS

# ---------- 1. Framing B, sharpened on Nov 20 evidence ----------
# B = US cores in ONT's provider programme for non-routine work, not $15 plasmids.
# Nov 20: Plasmidsaurus now sells custom long-read, methylation and human genomes by mail (R84, R85), so the
# core's edge is expert-led work (consultation, difficult samples, raw data, samples kept on campus), not the
# job type itself. ONT's certification may be becoming a training menu (R97, snippet), so we say "provider programme".
d["recommendation"]["call"] = (
    "ONT has already crossed where partners package the whole product: routine plasmid checks through mail-in "
    "providers, and outbreak surveillance in decentralized settings. The next pin is US research cores, but not on "
    "$15 plasmids, which mail-in already owns. ONT should bring the US cores that already run its platform into its "
    "service-provider programme for expert-led long-read work: difficult samples, ultra-long and structural-variant "
    "genomes, methylation-enabled studies and AAV checks, sold with consultation, raw data and samples kept on campus. "
    "Mail-in now sells standard long-read genomes too, so the core wins on expertise, not on the job type. Only one US "
    "academic unit is in ONT's provider directory today. Research biopharma ties with cores on our scores; we break the "
    "tie toward cores because their references are public, and because hospital cores already carry ONT to local biopharma. "
    "This stays a hypothesis until a core director confirms who approves a new service."
)
d["recommendation"]["short"] = (
    "Next pin: bring US research cores into ONT's provider programme for expert-led long-read and methylation work, "
    "not $15 plasmids. Mail-in sells the standard jobs; cores win on consultation, difficult samples and keeping data on campus."
)
d["presentation"]["core"] = {
    "short": "US cores, expert-led",
    "job": "An on-campus, expert-led service for difficult long-read, methylation and AAV work, inside ONT's provider programme.",
    "question": "Do US cores have recurring expert-led demand that mail-in doesn't serve, a reachable approver and a reason to join ONT's provider programme?",
}
c = seg["core"]
c["name"] = "US research cores (expert-led ONT providers)"
c["job"] = ("Offer researchers expert-led long-read work that mail-in handles poorly: difficult or high-molecular-weight "
            "samples, ultra-long and structural-variant genomes, methylation-enabled studies and AAV checks, with "
            "consultation, raw data and internal billing. Match mail-in on routine plasmids only where volume allows.")
c["alternative"] = ("Mail-in long-read services (Plasmidsaurus custom projects from $500, $1,750 human genomes); PacBio Revio "
                    "or Vega for long reads and methylation; $15 mail-in or a neighboring core for routine plasmids")
c["position"] = {
    "target": "US research core directors",
    "need": "are losing routine volume to mail-in services and need services that keep users and recharge revenue on campus",
    "category": "an expert-led ONT long-read service inside ONT's provider programme",
    "benefit": "handles the jobs that need consultation, difficult sample prep, raw data or samples kept on campus, on one platform the core already runs",
    "alternative": "letting users mail standard jobs out, or buying a PacBio benchtop",
    "difference": "one instrument covers ultra-long genomes, methylation, AAV and plasmids, with ONT's programme and peer-core references behind it. It does not try to beat mail-in on price for standard jobs",
}
for g in c["gaps"]:
    if g["item"].startswith("Mail-in parity"):
        g["item"] = "Mail-in parity on routine plasmids (AB1, GenBank, contamination estimate, >25 kb, next day): needed only where volume allows"
    if g["item"].startswith("ONT-authored core plasmid workflow"):
        g["item"] = "ONT-authored core playbook for expert-led services: ultra-long, methylation and AAV SOPs, recharge template, app notes"
    if g["item"].startswith("US cores enrolled"):
        g["item"] = "US cores in ONT's service-provider programme (1 US academic unit among 44 listings; certification may be becoming a training menu)"
c["gaps"].append({"item": "Super-accuracy and methylation calling delivered with the service, not left to users (compute partner or ONT support)", "status": "missing"})
c["gaps"].append({"item": "Model-version guidance and output expectations a core can show its users", "status": "missing"})
c["evidenceRefs"] = sorted(set(c["evidenceRefs"]) | {"R20", "R59", "R49", "R80", "R81", "R84", "R85", "R88", "R89"}, key=lambda x: int(x[1:]))
seg["biopharma"]["evidenceRefs"] = sorted(set(seg["biopharma"]["evidenceRefs"]) | {"R88", "R89", "R90"}, key=lambda x: int(x[1:]))
d["firstMove"] = (
    "Interview the director of a US core that already runs ONT (Fred Hutch, MGH, Dartmouth or Iowa). Establish who "
    "approved its last new service, which expert-led long-read or methylation jobs recur, what users now send to mail-in "
    "(including Plasmidsaurus custom projects), who does the basecalling compute, and whether ONT's provider programme would "
    "matter to them. Three to five conversations are proposed, not yet conducted. A second conversation with a nanopore "
    "service provider would test the channel side of the call."
)
d["killCriteria"] = [
    "Core directors can't name recurring expert-led jobs (difficult samples, ultra-long, methylation, AAV) that their users would keep on campus.",
    "Funding pressure means cores are cutting, not adding, services this year.",
    "End-user labs, not core directors, actually decide which platform and service get used.",
    "Users are happy mailing out even the difficult jobs, or cores adding long reads keep choosing PacBio. Plasmidsaurus already sells custom long-read projects from $500; Emory and Miami chose Vega.",
]
d["marketSignals"]["channel"]["note"] = (
    "Every lab order ONT's mail-in partners win is still ONT consumable revenue. Our call splits the work instead of "
    "fighting over it: mail-in keeps routine plasmids and standard genomes, and cores take the expert-led jobs that need "
    "consultation, difficult prep, raw data or samples kept on campus. Some cores already host mail-in drop boxes "
    "(Warwick, Iowa), which is that split in practice. The risk: Plasmidsaurus's custom service is moving into the cores' half."
)
for e in d["marketSignals"]["channel"]["nodes"]:
    if e["id"] == "core":
        e["sub"] = "next pin: expert-led long-read work"
for e in d["marketSignals"]["channel"]["edges"]:
    if e["from"] == "core" and e["to"] == "labs":
        e["label"] = "expert-led long-read, methylation, AAV"
    if e["kind"] == "conflict":
        e["label"] = "overlap on plasmids and standard genomes"
d["adjacencies"][0]["label"] = "1. Core service -> methylation labs it serves"
d["adjacencies"][0]["leverage"] = "Word-of-mouth leverage: same core and instrument, new application; ONT's named research priority"
d["adjacencies"][1]["extra"] += " Hospital cores already do this: Boston Children's built a PromethION service for local biopharma, and MGH sells AAV genome QC (R88, R89)."
d["adjacencies"][1]["basis"] = d["adjacencies"][1]["basis"] + ["R88", "R89"]
d["serviceProviders"]["outreach"][0]["text"] = ("Bring the US cores that already run ONT (MGH, Dartmouth, Iowa, Fred Hutch) into the provider directory and "
    "workflow training. Position them for expert-led work, such as difficult samples, ultra-long genomes, methylation and AAV "
    "checks, rather than $15 plasmids or standard genomes that mail-in now sells.")
d["serviceProviders"]["outreach"][0]["refs"] = d["serviceProviders"]["outreach"][0]["refs"] + ["R71", "R84", "R85"]
d["knockedDown"][0]["link"] = ("Users already trust nanopore plasmid results, so a core's ONT service starts with a trusted name. "
                              "Cores don't need to win this job back; they build on it.")

# ---------- 2. Re-scored, condensed notes (filled after research; see score_changes_v069.md) ----------
for sid, crit in SCORES.items():
    for cid, v in crit.items():
        old = seg[sid]["scores"][cid]
        new = {"s": v["s"], "tag": v["tag"], "note": v["note"], "refs": v.get("refs", [])}
        if v["s"] != old["s"]:
            new["was"] = old["s"]
        for r in new["refs"]:
            assert r in ids or r in NEW_IDS, f"{sid}/{cid}: unknown source {r}"
        seg[sid]["scores"][cid] = new

# ---------- 3. Learning page: framing B updates and the critique ----------
L = d["learning"]
cc = {x["id"]: x for x in L["concepts"]}
cc["beachhead"]["ont"] = ("Sanger's decline and mail-in's growth break the core's service model, and the core director owns that "
                          "problem. But a broken process isn't adoption: NC State sent its users to outside vendors and some cores "
                          "host mail-in drop boxes instead.")
cc["beachhead"]["changed"] = ("We narrowed the beachhead twice: first from 'cores' to high-volume cores, then (Nov 20) to US cores "
                              "in ONT's provider programme for expert-led work. Kill criteria now test for expert-led demand mail-in doesn't serve.")
cc["reason"]["ont"] = ("'Native methylation from the same run' is a capability. 'Our routine work is leaving for mail-in, and our "
                       "users' long-read jobs go to a PacBio core across town' is a broken process.")
cc["reason"]["changed"] = ("The core's compelling reason is now framed around keeping expert-led work on campus, not winning back "
                           "$15 plasmids. Methylation became what the core sells, not a separate beachhead.")
cc["whole"]["changed"] = ("We built the 'can a core match mail-in?' parity table, then moved parity to a 'where volume allows' "
                          "item. The missing pieces are now an expert-led service playbook, compute for super-accuracy and "
                          "methylation calling, and model-version guidance, which ONT would have to supply.")
cc["pricing"]["changed"] = ("Price stopped being the main barrier for high-volume cores. That also told us price parity is not a "
                            "beachhead: anyone with volume can reach $15, so the core has to win on work mail-in can't do.")
L["thinking"].append({
    "when": "Nov 20",
    "before": "Cores should win plasmid users back from mail-in at volume.",
    "after": "Leave routine plasmids and standard genomes to mail-in; bring cores into ONT's provider programme for expert-led work.",
    "why": "Parity is only reachable at high volume, and Plasmidsaurus now sells custom long-read and human-genome work by mail, so the core's edge is expertise, not the job type. Only one US academic unit is in ONT's directory.",
    "refs": ["R72", "R71", "R84", "R85", "R63"],
})
L["strains"] = {
    "intro": ("Applying Moore to ONT taught us as much from where the model didn't fit as from where it did. These are the "
              "places we had to adapt it, and what we did about each."),
    "items": [
        {"title": "Moore assumes the vendor crosses. At ONT, a customer did.",
         "text": ("Crossing the Chasm is written for a technology company that builds its own whole product, with partners filling "
                  "the gaps. ONT's clearest crossing doesn't look like that. Plasmidsaurus bought ONT's platform, built the whole "
                  "product around it and sells the result, not the instrument. We would not say Moore is wrong here, but the company "
                  "that crossed was the provider, and ONT is a supplier one step back."),
         "response": "We stopped assuming ONT owns the whole product at the next pin and made 'who owns it' an explicit question.",
         "refs": ["R63", "R68", "R19"]},
        {"title": "The channel and the beachhead compete.",
         "text": ("Moore treats distribution as the route to the target customer. Here ONT's best channel, mail-in providers, competes "
                  "with its proposed beachhead, cores, for the same lab orders. The book says little about a vendor whose existing "
                  "customers become rivals of its next target."),
         "response": ("Our answer splits the work (mail-in keeps routine plasmids, cores take expert-led jobs). That is our workaround, "
                      "not something the book prescribes, and the interview has to test it."),
         "refs": ["R69", "R45", "R46"]},
        {"title": "The economic buyer is blurry in academia.",
         "text": ("Moore's target-customer analysis wants one economic buyer with a budget. In a research core, the director proposes, "
                  "but capital comes through institutional finance and grant cycles, and recharge rates follow institutional rules. "
                  "It behaves more like a committee than a buyer."),
         "response": "We kept the target score as a judgment and made 'who approved your last new service?' the first interview question.",
         "refs": ["R79", "R61"]},
        {"title": "The technology keeps moving under the pragmatist.",
         "text": ("Pragmatists want a stable standard. ONT changes chemistry and basecalling models often, and a 2026 benchmark found "
                  "newer default models miss more CpG calls than older ones. For a core that has to give users consistent results, a "
                  "moving platform is a whole-product gap in itself."),
         "response": "Model-version guidance and delivered methylation calling became named whole-product gaps for the core segment.",
         "refs": ["R11", "R5"]},
        {"title": "Scores make Moore look more precise than it is.",
         "text": ("Our weighted scores put cores and research biopharma within a point of each other. If we had let the total decide, we "
                  "would have been treating a heuristic as a measurement. Moore's real test is whether you can dominate the niche and "
                  "use it to reach the next one, and that is a judgment."),
         "response": ("We break the tie on Moore's terms: references we can show (peer cores are public, biopharma references are "
                      "confidential) and leverage to the next pin. The tie-break is written into the recommendation."),
         "refs": ["R77", "R78"]},
    ],
}

# ---------- 3b. Learning text that still said "certification" ----------
cc["partners"]["changed"] = ("This became the channel question (back cores, back providers, or bring cores into ONT's provider "
                             "programme for expert-led work), the service-provider section and the outreach proposals.")
L["scenario"]["after"] = ("With an ONT core playbook (delivered super-accuracy and methylation calls, a recharge template and "
                          "peer-core references) and a listing in ONT's provider programme, the core keeps the difficult long-read, "
                          "methylation and AAV jobs its users can't simply mail out, and prices plasmids at mail-in level where volume allows.")
L["scenario"]["refs"] = L["scenario"]["refs"] + ["R84", "R88"]
L["positioning"]["text"] = ("For researchers at US medical research institutions whose long-read projects need more than a mail-in "
                            "FASTQ, the core's ONT service is an on-campus, expert-led sequencing service that handles difficult samples, "
                            "ultra-long and methylation-enabled genomes and AAV checks, with consultation, raw data and internal billing. "
                            "Unlike a mail-in custom project, the core helps design the run and stays accountable for the result; unlike a "
                            "PacBio benchtop, one instrument also covers ultra-long reads and plasmid checks, backed by ONT's provider "
                            "programme and peer-core references.")
L["positioning"]["refs"] = ["R78", "R84", "R88", "R23", "R63"]

# ---------- 4. Source audit (Nov 20): verification strings and corrections ----------
# Full per-source notes: agent_sources/source_register.md
VER = json.loads((pathlib.Path(__file__).parent / "v069_source_verification.json").read_text())
S = {s["id"]: s for s in d["sources"]}
for rid, v in VER.items():
    S[rid]["verification"] = v
def fix(rid, **kw):
    S[rid].update(kw)
fix("R8", limitation="Market-share estimates from one independent commentator, not revenue data.")
fix("R9", date="2025-10-21")
fix("R14", limitation="Original PDF now 404; claim rests on a search snippet.")
fix("R19", url="https://www.addgene.org/news/plasmidsaurus-partnership")
fix("R21", url="https://www.biospectrumasia.com/news/47/28656/roche-opens-up-new-possibilities-for-genomic-research-in-apac-with-next-generation-sequencing-technology.html", date="2026-11-09")
fix("R25", date="2026-01-09 (announcement)", limitation="Weekly Sanger volume fell from 1,200-1,500 to 300-600; no in-house replacement named.")
fix("R34", date="2021 (APHL poster)")
fix("R36", limitation="Competing Illumina-based targeted-sequencing kit (research-use-only manual); WHO listing not stated in this guide.")
fix("R37", limitation=S["R37"]["limitation"] + " Monash launch (2026-01-13) seen only as a search snippet: https://www.monash.edu/researchinfrastructure/micromon/news-items/full-length-plasmid-sequencing-now-available")
fix("R38", date="2024-11-27")
fix("R39", url="https://doi.org/10.1038/s41592-023-01993-x", label="Scalable nanopore sequencing of human genomes (NIH CARD, Nature Methods 2023)", type="Peer-reviewed paper",
    limitation=S["R39"]["limitation"].replace("preprint", "paper"))
fix("R42", label="Soil 16S comparison: ONT vs PacBio vs Illumina (Frontiers in Microbiology, 2025)", date="2025-08-06")
fix("R44", date="2025-07-15 (updated 2026-03)")
fix("R61", url="https://grants.nih.gov/grants/guide/notice-files/NOT-OD-26-131.html", label="NIH notice NOT-OD-26-131: FY2026 funding under the continuing resolution through Dec 11", type="Policy", date="2026-09-28")
fix("R52", supports=S["R52"]["supports"].replace("as a self-service instrument", "with students running it themselves"))
fix("R74", supports=S["R74"]["supports"].replace("(PromethION and GridION per snippet)", "(instruments not named on page)"))

def edit(path_fn, old, new):
    obj, key = path_fn()
    assert obj[key].count(old) == 1, (old, obj[key][:120])
    obj[key] = obj[key].replace(old, new)
MS, SPV, APP = d["marketSignals"], d["serviceProviders"], d["applications"]
app = {a["id"]: a for a in APP["items"]}
edit(lambda: (MS["competitors"][3], "caveat"), "Run on ONT, so they are also ONT's channel", "Plasmid work runs on ONT (R68), so they are also ONT's channel; RNA-seq platform unconfirmed")
edit(lambda: (MS["competitors"][4], "caveat"), "shipping status unconfirmed", "5hmC now listed on the Vega product page")
MS["competitors"][4]["refs"] = sorted(set(MS["competitors"][4].get("refs", [])) | {"R7"}, key=lambda x: int(x[1:]))
edit(lambda: (MS["takeaways"][4], "text"), "goes to methylation WGS and biopharma", "goes to methylation, Adaptive Sampling, clinical and biopharma topics")
MS["takeaways"][2]["refs"] = [r for r in MS["takeaways"][2]["refs"] if r != "R14"]
edit(lambda: (MS["timeline"][7], "who"), "NYU Langone; Missouri", "NYU Langone (in-house); Missouri (via WashU GTAC)")
assert MS["timeline"][1]["when"] == "2025"; MS["timeline"][1]["when"] = "Current (launch year not stated)"
MS["timeline"][5]["when"] = "Jan 2026"
edit(lambda: (MS["timeline"][5], "event"), "Ending Sanger, pointing users to Plasmidsaurus", "Ending Sanger after demand fell to Plasmidsaurus and other mail-in services")
edit(lambda: (MS["timeline"][14], "event"), "PacBio Vega as a self-service teaching and research instrument", "PacBio Vega used hands-on by student researchers (bought 2025)")
edit(lambda: (SPV["roles"][0], "text"), "which includes plasmid and synthetic-biology providers", "which covers industrial and service customers such as outsourced synthetic biology")
edit(lambda: (SPV["roles"][0], "text"), "$40M in annual revenue in early 2025", "$40M in annual recurring revenue (reported Jan 2025)")
edit(lambda: (SPV["risks"][3], "text"), "called its RNA-seq barely profitable (snippet)", "reportedly called its RNA-seq barely profitable (paywalled article; not verified)")
edit(lambda: (app["tb"]["against"], 0) if "tb" in app else (APP["items"][4]["against"], 0), "is a WHO-listed rival", "is a competing Illumina-based kit")
edit(lambda: (app["mrna"]["for"], 0) if "mrna" in app else (APP["items"][6]["for"], 0), "launched a GMP mRNA QC workflow in May 2026", "announced a direct-RNA QC approach aimed at GMP mRNA testing in May 2026 (no availability date or validation data)")
edit(lambda: (seg["biopharma"]["levitt"][2], "text"), "and same-day answers on the team's own bench", "and, if run in-house, faster answers on the team's own bench (hypothesis)")
edit(lambda: (seg["core"]["levitt"][0], "text"), "a GridION or PromethION", "an ONT sequencer sized to the core's volume")
seg["methyl"]["levitt"][2]["refs"] = sorted(set(seg["methyl"]["levitt"][2]["refs"]) | {"R38"}, key=lambda x: int(x[1:]))
pg = app["popgen"]
for i, x in enumerate(pg["for"]):
    if x.startswith("UK Biobank's 50,000-sample"):
        pg["refs"] = sorted(set(pg["refs"]) | {"R29"}, key=lambda x: int(x[1:]))

d["meta"].update({"datasetId": "ONT-2026-11-20-framing-b", "evidenceDate": "2026-11-20"})
sp.write_text(head + "const STRATEGY = " + json.dumps(d, indent=2, ensure_ascii=False) + ";\n")

# ---------- 4. focused.js ----------
p = folder / "assets/focused.js"
t = p.read_text()
def rep(a, b):
    global t
    assert t.count(a) == 1, (t.count(a), a[:80])
    t = t.replace(a, b)

rep('score.tag !== "assumption" || typeof score.note !== "string"',
    '!["assumption","desk"].includes(score.tag) || typeof score.note !== "string" || (score.refs && !score.refs.every(id=>sourceIds.has(id)))')
rep('`<p><strong>${validScore(sc.s)?sc.s+" / 5 judgment":"Unknown / unassessed"}.</strong> ${escapeHTML(sc.note)}</p>',
    '`<p><strong>${validScore(sc.s)?sc.s+" / 5 judgment":"Unknown / unassessed"}.</strong> ${escapeHTML(sc.note)}</p><p class="caption"><span class="basis basis-${sc.tag}">${sc.tag==="desk"?"Informed by published customer and market evidence (not our interview)":"Team judgment; no customer evidence yet"}</span>${sc.was!==undefined?` Changed from ${sc.was} in V069.`:""} ${sc.refs&&sc.refs.length?citations(sc.refs):""}</p>')
rep('  $("learning-body").innerHTML=concepts+thinking+scenario+avoided;',
    '  const strains=L.strains?`<p class="eyebrow" style="margin-top:26px">Where Moore\'s model strains for ONT</p><p>${escapeHTML(L.strains.intro)}</p><div class="strain-list">${L.strains.items.map(x=>`<article class="strain-card"><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.text)}</p><p class="strain-response"><strong>What we did:</strong> ${escapeHTML(x.response)}</p><p class="caption">${citations(x.refs)}</p></article>`).join("")}</div>`:"";\n  $("learning-body").innerHTML=concepts+thinking+scenario+strains+avoided;')
rep('L.concepts.some(c=>!PAGES.includes(c.go))', 'L.concepts.some(c=>!PAGES.includes(c.go))||(L.strains&&!ok(L.strains.items))')
rep('Ask what it would take to keep plasmid users from mail-in services, and whether the core already hosts a drop box.',
    'Ask which expert-led long-read or methylation jobs recur, what users now mail out, whether the core hosts a drop box, who does the basecalling compute, and whether ONT\'s provider programme would matter.')
rep('"Which integrations, training, acceptance criteria and trusted peer references would make a minimum service workable? Who owns the missing pieces?"',
    '"Which compute, model-version guidance, training and peer-core references would make an expert-led service workable? Who owns the missing pieces?"')
rep('Saved core-first hypothesis; these are research actions',
    'Saved hypothesis: US cores in ONT\'s provider programme for expert-led work; these are research actions')
rep('A concrete recurring job, reachable approver and feasible workflow make a focused trial worth testing.',
    'Recurring expert-led jobs, a reachable approver and interest in ONT\'s provider programme make a focused pilot worth testing.')
rep('Outsourcing already solves the job, volume is sporadic, approval is inaccessible or integration defeats the value.',
    'Users happily mail out the difficult jobs too, demand is sporadic, approval is out of reach, or cores are choosing PacBio.')
rep('<p><strong>Positioning (proposal):</strong> ${escapeHTML(STRATEGY.learning.positioning.text)}</p>`',
    '<p><strong>Positioning (proposal):</strong> ${escapeHTML(STRATEGY.learning.positioning.text)}</p>${STRATEGY.learning.strains?`<h3>Where Moore\'s model strains for ONT</h3><ul>${STRATEGY.learning.strains.items.map(x=>`<li><strong>${escapeHTML(x.title)}</strong> ${escapeHTML(x.text)} What we did: ${escapeHTML(x.response)}</li>`).join("")}</ul>`:""}`')
p.write_text(t)

css = folder / "assets/focused.css"
css.write_text(css.read_text() + """
/* V069: critique cards and score basis */
.strain-list{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.strain-card{border:1px solid var(--line);border-left:3px solid #b8860b;border-radius:10px;padding:12px 14px;background:#fff}
.strain-card h3{margin:0 0 6px;font-size:16px}.strain-card p{margin:0 0 6px}
.strain-response{background:#f6f8fa;border-radius:6px;padding:6px 8px}
.basis{display:inline-block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;padding:2px 6px;border-radius:4px;margin-right:6px}
.basis-assumption{background:#f1f1f1;color:#555}.basis-desk{background:#e2f5fc;color:#014366}
""")
h = folder / "beachhead_map.html"
html = h.read_text()
assert html.count("V068") >= 1
h.write_text(html.replace("V068", "V069"))
print("V069 applied to", folder)
