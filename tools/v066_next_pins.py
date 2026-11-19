"""V066: next-pin map shows pins already knocked down through partners and an ordered path (V063/FEEDBACK item 5).

Run once on a fresh copy of V065: python3 -I tools/v066_next_pins.py V066
Scores are NOT changed. The path order is the team's working hypothesis.
"""
import json, sys, pathlib

folder = pathlib.Path(sys.argv[1])
sp = folder / "assets/strategy.js"
head, body = sp.read_text().split("const STRATEGY = ", 1)
d = json.loads(body.rstrip().rstrip(";"))
ids = {s["id"] for s in d["sources"]}

d["knockedDown"] = [
    {"id": "plasmid", "label": "Routine plasmid checks", "via": "through mail-in service providers", "feeds": "core",
     "link": "Users already trust nanopore plasmid results; cores must match or exceed that expected product.",
     "refs": ["R54", "R63", "R70", "R37"]},
    {"id": "surveillance", "label": "Outbreak surveillance", "via": "through partner workflows in decentralized settings", "feeds": None,
     "link": "A crossed pin, but in public-health labs rather than research cores; it doesn't feed the core pin directly.",
     "refs": ["R32", "R33", "R34"]},
]
adj = {(a["from"], a["to"]): a for a in d["adjacencies"]}
m = adj[("core", "methyl")]
m.update(order=1, label="1. Core service -> methylation-enabled WGS for core users",
         leverage="Same institutional buyer, same run and consumable; matches ONT's named research priority",
         extra="ONT names research WGS with methylation as its priority (Nov 2026) and is publishing methylation protocols, so the whole product for this pin is being built. Needs model-version guidance and concordance with bisulfite or EM-seq; PacBio Vega now also calls 5hmC.",
         basis=sorted(set(m["basis"]) | {"R56", "R57", "R58"}, key=lambda r: int(r[1:])))
b = adj[("core", "biopharma")]
b.update(order=2, label="2. Core research service -> research construct teams",
         leverage="Channel/reference hypothesis, not automatic whole-product transfer",
         extra=b["extra"] + " Mail-in providers (Eurofins, GENEWIZ, GenScript) already sell construct and AAV checks to these teams, so a core competes with them here too.",
         basis=sorted(set(b["basis"]) | {"R64", "R66"}, key=lambda r: int(r[1:])))
d["adjacencies"].sort(key=lambda a: a.get("order", 99))
for k in d["knockedDown"]:
    assert all(r in ids for r in k["refs"]), k["id"]
d["meta"]["datasetId"] = "ONT-2026-11-18-next-pins"
sp.write_text(head + "const STRATEGY = " + json.dumps(d, indent=2, ensure_ascii=False) + ";\n")

# ---------- focused.js ----------
p = folder / "assets/focused.js"
t = p.read_text()
def rep(a, b):
    global t
    assert t.count(a) == 1, (t.count(a), a[:80])
    t = t.replace(a, b)

# Left panel: pins already knocked down through partners, arrows into the core pin.
rep(""">THE CHASM</text>'+svgText("Early research applications",105,115,18);""",
    """>THE CHASM</text>'+knockedPins(positions);""")
rep("function drawPins() {",
    """function knockedPins(positions) {
  const K=STRATEGY.knockedDown||[]; if(!K.length) return svgText("Early research applications",105,115,18);
  let g=svgText("Already knocked down (via partners)",107,42,20,"#014366",11);
  K.forEach((k,i)=>{const x=107,y=105+i*110,to=k.feeds&&positions[k.feeds];
    if(to) g+=`<line x1="${x+24}" y1="${y}" x2="${to[0]-32}" y2="${to[1]}" stroke="#8fb7c6" stroke-width="2" marker-end="url(#pin-arrow)"/>`;
    g+=`<g class="chart-node knocked-pin" role="button" tabindex="0" data-knocked="${i}" aria-label="${escapeHTML(k.label)}, already crossed ${escapeHTML(k.via)}" ${tip(k.link)}><circle cx="${x}" cy="${y}" r="22" fill="#014366"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="#fff" font-size="15">✓</text>${svgText(k.label,x,y+38,18,"#014366",11)}</g>`;});
  return g;
}
function drawPins() {""")
# Order badges on adjacency arrows.
rep("""stroke-dasharray="5 5" marker-end="url(#pin-arrow)"/>`;
  });""",
    """stroke-dasharray="5 5" marker-end="url(#pin-arrow)"/>`+(edge.order&&from&&to?`<circle cx="${(from[0]+to[0])/2}" cy="${(from[1]+to[1])/2}" r="11" fill="#fff" stroke="#007fa8"/><text x="${(from[0]+to[0])/2}" y="${(from[1]+to[1])/2+4}" text-anchor="middle" font-size="11" fill="#007fa8">${edge.order}</text>`:"");
  });""")
rep("""$("stage-detail").innerHTML=`<strong>Proposed reuse—not proven expansion.</strong>""",
    """$("stage-detail").innerHTML=`${(STRATEGY.knockedDown||[]).length?`<p><strong>Already knocked down, through partners:</strong> ${(STRATEGY.knockedDown).map((k,i)=>`<button type="button" class="text-button" data-knocked="${i}">${escapeHTML(k.label)}</button>`).join(" / ")}. <strong>Proposed path:</strong> the numbered arrows.</p>`:""}<strong>Proposed reuse—not proven expansion.</strong>""")
rep("""    if (target.dataset.appOpen)""",
    """    if (target.dataset.knocked) {const k=STRATEGY.knockedDown[Number(target.dataset.knocked)];openDialog(`${k.label}: already crossed`,`<p>Crossed ${escapeHTML(k.via)}.</p><p>${escapeHTML(k.link)}</p><p class="caption">Team judgment from the by-application view. ${citations(k.refs)}</p>`,target);return;}
    if (target.dataset.appOpen)""")
rep("""  if (data.adjacencies && (""",
    """  if (data.knockedDown && (!Array.isArray(data.knockedDown) || data.knockedDown.some(k=>!object(k)||typeof k.label!=="string"||(k.feeds&&!segmentIds.has(k.feeds))||!Array.isArray(k.refs)||k.refs.some(id=>!sourceIds.has(id))))) errors.push("Knocked-down pins need labels, existing segment and source IDs.");
  if (data.adjacencies && (""")
p.write_text(t)
print("V066 applied to", folder)
