"""V065: ONT-powered sequencing service providers (research 2026-11-18).

Run once on a fresh copy of V064: python3 -I tools/v065_service_providers.py V065
Scores are NOT changed. Outreach items are proposals (team analysis), not findings.
"""
import json, sys, pathlib

folder = pathlib.Path(sys.argv[1])
sp = folder / "assets/strategy.js"
head, body = sp.read_text().split("const STRATEGY = ", 1)
d = json.loads(body.rstrip().rstrip(";"))
seg = {s["id"]: s for s in d["segments"]}
assert "R63" not in {s["id"] for s in d["sources"]}

def src(rid, label, url, date, typ, verification, limitation, supports, segments):
    d["sources"].append(dict(id=rid, label=label, url=url, date=date, type=typ, verification=verification,
                             limitation=limitation, supports=supports, segments=segments))

src("R63", "Sequencing service providers directory and programme (Oxford Nanopore)",
    "https://nanoporetech.com/about/partners/sequencing-service-providers", "live, accessed 2026-11-18",
    "Vendor directory", "Fetched 2026-11-18; all 44 listings read",
    "Listing is opt-in; it is not a complete map of who sells ONT-based services.",
    "44 listings: about half academic, hospital or public institutes; 4 in the US, one of them academic. Eurofins, GenScript and GENEWIZ are absent. Providers can buy workflow training and show a 'Workflow-Trained' badge.", ["core", "small"])
src("R64", "Nanopore sequencing services and prices (Eurofins Genomics)",
    "https://eurofinsgenomics.com/en/products/nanopore-sequencing/", "live", "Vendor claim (service provider)",
    "Fetched 2026-11-18 by a research agent", "List prices.",
    "Plasmid $15/$30/$60 up to 300 kb, culture or colony input $20, linear DNA, PCR, bacterial genome and AAV on nanopore; 1-2 business days.", ["core", "small", "biopharma"])
src("R65", "Whole plasmid sequencing (GenScript)", "https://www.genscript.com/whole-plasmid-sequencing.html", "live",
    "Vendor claim (service provider)", "Fetched 2026-11-18 by a research agent", "List prices.",
    "Sells nanopore plasmid sequencing ($15-$60, 2 business days) beside a short-read plasmid option from $10.", ["small", "biopharma"])
src("R66", "Whole plasmid sequencing overview (GENEWIZ from Azenta)", "https://www.genewiz.com/public/services/whole-plasmid-sequencing",
    "live", "Vendor claim (service provider)", "Fetched 2026-11-18 by a research agent", "No list prices.",
    "Colony-EZ, Plasmid-EZ and PCR-EZ on nanopore, same-day or next-morning from six labs, beside Sanger and Illumina services.", ["small", "biopharma"])
src("R67", "Nanopore sequencing services (Source BioScience)", "https://sourcebioscience.com/genomics/nanopore-sequencing/",
    "live", "Vendor claim (service provider)", "Fetched 2026-11-18 by a research agent", "Quote-only pricing.",
    "UK provider, ONT-certified on GridION and P2 Solo: plasmid, methylation WGS, RNA and microbial work beside Illumina and AVITI.", ["core", "methyl"])
src("R68", "Plasmidsaurus (ASeq newsletter)", "https://aseqer.com/p/plasmidsaurus", "2025-01-20",
    "Independent newsletter reporting a company claim", "Fetched 2026-11-18 by a research agent; partly paywalled",
    "The $40M ARR figure is the company's own claim from a video, nearly two years old.",
    "Plasmidsaurus said its annual recurring revenue was $40M; the newsletter estimates roughly 73-100 staff.", ["small", "core"])
src("R69", "Plasmidsaurus RNA-seq service sparks interest from researchers, unease at academic cores (GenomeWeb)",
    "https://www.genomeweb.com/sequencing/plasmidsaurus-rna-seq-service-sparks-interest-researchers-unease-academic-cores",
    "2025-11", "Independent news", "Snippet-only (paywalled, 403)", "Read only through search snippets.",
    "Core heads worry that mail-in RNA-seq will take routine volume and expertise; a co-founder called the service barely profitable.", ["core"])
src("R70", "Annual results for the year ended 31 December 2025 (ONT RNS)",
    "https://www.ticker.app/lse/ONT/rns/2026-03-02/Annual-results-for-the-year-ended-31-December-2025/8911U", "2026-03-02",
    "Company results", "Fetched 2026-11-18 by a research agent",
    "The fetched text does not use the words 'service provider' or 'plasmid'.",
    "Applied Industrial revenue £27.5m (12.3% of total), up 27.2%, credited to synthetic-biology workflows.", ["small", "core"])

core = seg["core"]
core["scores"]["partners"]["note"] += (" Nov 18 research: ONT's service-provider directory lists 44 providers, about half of them academic cores,"
    " so ONT already treats cores as providers. But only one US academic unit is listed, although US cores such as MGH, Dartmouth and Iowa run ONT services.")
core["gaps"].append({"item": "US cores enrolled in ONT's service-provider programme (1 US academic unit among 44 listings)", "status": "missing"})
core["evidenceRefs"] += [r for r in ["R63", "R69"] if r not in core["evidenceRefs"]]
seg["small"]["evidenceRefs"] += [r for r in ["R64", "R65", "R68"] if r not in seg["small"]["evidenceRefs"]]
d["firstMove"] += " A second conversation with a nanopore service provider (or a core listed in ONT's directory) would test the channel side of the call."
d["meta"]["datasetId"] = "ONT-2026-11-18-service-providers"

m = d["marketSignals"]
m["takeaways"].append({"lens": "Moore: partners and allies",
    "text": "ONT's crossing ran through service providers, and its directory already lists cores as providers. But US cores, the proposed next pin, are almost absent from it.",
    "refs": ["R63", "R70", "R30"]})

d["serviceProviders"] = {
    "title": "Nanopore service providers: customer, channel and rival",
    "headline": "ONT crossed the chasm in routine plasmid work by selling to service providers. Its own programme barely reaches the US cores it would need next.",
    "directory": [
        {"figure": "44", "label": "listings in ONT's provider directory", "refs": ["R63"]},
        {"figure": "21", "label": "of them are academic, hospital or public institutes", "refs": ["R63"]},
        {"figure": "4", "label": "are in the US, and only one is academic (UCSD microbiome)", "refs": ["R63"]},
        {"figure": "0", "label": "of Eurofins, GenScript and GENEWIZ are listed, though all sell nanopore plasmid sequencing", "refs": ["R63", "R64", "R65", "R66"]},
    ],
    "roles": [
        {"role": "A customer ONT has already won", "lens": "Moore: beachhead",
         "text": "For routine plasmid checks, the provider is ONT's buyer. ONT's Industrial revenue, which includes plasmid and synthetic-biology providers, grew 27.2% to £27.5m in FY2025. Plasmidsaurus claimed $40M in annual revenue in early 2025.",
         "refs": ["R70", "R68", "R30"]},
        {"role": "The channel that delivers the whole product", "lens": "Levitt: augmented product",
         "text": "Providers add what the instrument lacks: pickup and drop boxes (now inside universities), colony-to-result workflows, GenBank and AB1 outputs and next-day turnaround.",
         "refs": ["R54", "R64", "R45", "R46"]},
        {"role": "A rival to the cores ONT wants next", "lens": "Moore: competition",
         "text": "Mail-in services are moving beyond plasmids into RNA-seq and bacterial genomes, and core heads say they fear losing routine volume and expertise.",
         "refs": ["R69", "R64"]},
        {"role": "A maturing pin", "lens": "Moore: next pins",
         "text": "Industrial growth slowed to 6.2% in H1 2026, which suggests the routine-plasmid pin is largely knocked down. Growth has to come from adjacent work.",
         "refs": ["R30"]},
    ],
    "providers": [
        {"name": "Plasmidsaurus", "where": "US, Europe, Asia Pacific", "services": "Plasmid, linear DNA, bacterial genome, RNA-seq", "price": "~$15 plasmid; overnight claim", "others": "None found", "listed": "Yes (3 listings)", "refs": ["R54", "R68", "R63"]},
        {"name": "Eurofins Genomics", "where": "Global", "services": "Plasmid, culture/colony, linear, PCR, bacterial genome, AAV", "price": "$15-$60 plasmid; 1-2 days", "others": "Sanger, short-read", "listed": "No", "refs": ["R64"]},
        {"name": "GenScript", "where": "US, China", "services": "Plasmid", "price": "$15-$60; 2 days", "others": "Short-read plasmid from $10", "listed": "No", "refs": ["R65"]},
        {"name": "GENEWIZ (Azenta)", "where": "US, global", "services": "Colony, plasmid, PCR", "price": "Not published; same day or next morning", "others": "Sanger, Illumina", "listed": "No", "refs": ["R66"]},
        {"name": "Novogene", "where": "China, UK, Singapore", "services": "Long-read WGS, methylation, transcripts, plasmid", "price": "£12 plasmid (UK); 1 day", "others": "PacBio, short-read", "listed": "Yes (3 listings)", "refs": ["R55", "R63"]},
        {"name": "Source Genomics", "where": "UK", "services": "Plasmid, methylation WGS, RNA, microbial", "price": "Quote only", "others": "Illumina, AVITI", "listed": "Yes (states ONT certification)", "refs": ["R67", "R63"]},
        {"name": "Angstrom Innovation", "where": "US (Bay Area)", "services": "Nanopore DNA, microbial", "price": "Not checked; same-day drop-box pickup", "others": "Not checked", "listed": "Yes", "refs": ["R63"]},
        {"name": "Flow Genomics", "where": "Canada", "services": "Nanopore DNA, microbial", "price": "Not checked; national drop-box network", "others": "Not checked", "listed": "Yes", "refs": ["R63"]},
        {"name": "MicrobesNG", "where": "UK", "services": "Microbial genomes, metagenomics", "price": "Not checked", "others": "Short-read, hybrid", "listed": "Yes", "refs": ["R63"]},
    ],
    "risks": [
        {"text": "The largest outsourcers run several platforms and can shift volume. GenScript already offers a cheaper short-read plasmid option.", "refs": ["R65", "R66", "R64"]},
        {"text": "PacBio keeps cutting Vega run costs and times, which gives multi-platform providers an alternative long-read option.", "refs": ["R17"]},
        {"text": "ONT's injunction keeps MGI's nanopore clone out of 8 European territories for now, not out of the US or Asia.", "refs": ["R60"]},
        {"text": "Margins look thin at about $15 per plasmid, and a Plasmidsaurus co-founder called its RNA-seq barely profitable (snippet).", "refs": ["R69", "R10"]},
    ],
    "outreach": [
        {"text": "Enroll the US cores that already run ONT (MGH, Dartmouth, Iowa) in the directory and workflow training. Position them for non-routine work, such as methylation, ultra-long reads and full-length RNA, rather than $15 plasmids.", "refs": ["R63", "R47", "R50", "R46"]},
        {"text": "Treat the multi-platform outsourcers missing from the directory (Eurofins, GenScript, GENEWIZ) as strategic accounts at risk of switching, not as listings.", "refs": ["R64", "R65", "R66"]},
        {"text": "Use the provider success as the reference in core outreach: the core's users already trust nanopore plasmid results through Plasmidsaurus and Addgene.", "refs": ["R54", "R68"]},
        {"text": "Interview a provider as well as a core director: what keeps it on ONT, and what would make it add PacBio or short-read capacity?", "refs": ["R63"]},
    ],
    "note": "Directory counts are from a full read on Nov 18, 2026. Provider rows are a selection, not a census. Outreach items are the team's proposals, not findings.",
}
sp.write_text(head + "const STRATEGY = " + json.dumps(d, indent=2, ensure_ascii=False) + ";\n")

# ---------- focused.js ----------
p = folder / "assets/focused.js"
t = p.read_text()
def rep(a, b):
    global t
    assert t.count(a) == 1, (t.count(a), a[:80])
    t = t.replace(a, b)

rep('  <div class="market-two">${prices.replace(',
    '  ${providersSection()}\n  <div class="market-two">${prices.replace(')
rep('function renderAction() {',
    '''function providersSection() {
  const P=STRATEGY.serviceProviders; if(!P) return "";
  const stats=`<div class="provider-stats">${P.directory.map(x=>`<div class="provider-stat"><strong>${escapeHTML(x.figure)}</strong><span>${escapeHTML(x.label)} ${citations(x.refs)}</span></div>`).join("")}</div>`;
  const roles=`<div class="signal-grid provider-roles">${P.roles.map(r=>`<article class="signal-card"><span class="lens-tag">${escapeHTML(r.lens)}</span><h3>${escapeHTML(r.role)}</h3><p>${escapeHTML(r.text)}</p><p class="caption">${citations(r.refs)}</p></article>`).join("")}</div>`;
  const table=`<div class="table-wrap market-panel"><table class="signal-table"><caption>Selected providers selling nanopore-based services</caption><thead><tr><th scope="col">Provider</th><th scope="col">Where</th><th scope="col">Nanopore services</th><th scope="col">Price / turnaround</th><th scope="col">Other platforms</th><th scope="col">In ONT directory</th><th scope="col">Source</th></tr></thead><tbody>${P.providers.map(r=>`<tr><th scope="row">${escapeHTML(r.name)}</th><td>${escapeHTML(r.where)}</td><td>${escapeHTML(r.services)}</td><td>${escapeHTML(r.price)}</td><td>${escapeHTML(r.others)}</td><td>${escapeHTML(r.listed)}</td><td>${citations(r.refs)}</td></tr>`).join("")}</tbody></table></div>`;
  const list=(title,items,cls)=>`<div class="market-panel ${cls}"><p class="eyebrow">${title}</p><ul class="provider-list">${items.map(x=>`<li>${escapeHTML(x.text)} ${citations(x.refs)}</li>`).join("")}</ul></div>`;
  return `<article class="visual-card provider-card" id="service-providers"><p class="eyebrow">${escapeHTML(P.title)}</p><h2>${escapeHTML(P.headline)}</h2>${stats}${roles}${table}<div class="market-two">${list("Risks to the provider channel",P.risks,"")}${list("Proposed outreach (team proposal, not a finding)",P.outreach,"provider-outreach")}</div><p class="caption">${escapeHTML(P.note)}</p></article>`;
}
function renderAction() {''')
rep('if (!refsOk(M.takeaways)||',
    'if (data.serviceProviders) {const P=data.serviceProviders, ok=l=>Array.isArray(l)&&l.every(r=>Array.isArray(r.refs)&&r.refs.every(id=>sourceIds.has(id))); if(![P.directory,P.roles,P.providers,P.risks,P.outreach].every(ok)) errors.push("Service-provider rows need existing source IDs.");}\n    if (!refsOk(M.takeaways)||')
rep('<h2>First action</h2><p>${escapeHTML(STRATEGY.firstMove)}</p>',
    '${STRATEGY.serviceProviders?`<h2>Nanopore service providers</h2><p>${escapeHTML(STRATEGY.serviceProviders.headline)}</p><ul>${STRATEGY.serviceProviders.directory.map(x=>`<li>${escapeHTML(x.figure)} ${escapeHTML(x.label)}</li>`).join("")}${STRATEGY.serviceProviders.roles.map(r=>`<li><strong>${escapeHTML(r.role)}:</strong> ${escapeHTML(r.text)}</li>`).join("")}</ul><p><strong>Proposed outreach:</strong></p><ul>${STRATEGY.serviceProviders.outreach.map(x=>`<li>${escapeHTML(x.text)}</li>`).join("")}</ul>`:""}<h2>First action</h2><p>${escapeHTML(STRATEGY.firstMove)}</p>')
p.write_text(t)

css = folder / "assets/focused.css"
css.write_text(css.read_text() + """
/* V065: service-provider section */
.provider-card{margin-top:22px}
.provider-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:14px 0 18px}
.provider-stat{border:1px solid var(--line);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:4px}
.provider-stat strong{font-size:28px;line-height:1;color:var(--blue)}
.provider-stat span{font-size:13px}
.provider-roles h3{margin:6px 0 4px;font-size:15px}
.provider-list{margin:0;padding-left:18px}.provider-list li{margin:0 0 8px}
.provider-outreach{border-left:3px solid var(--blue);padding-left:12px}
""")
print("V065 applied to", folder)
