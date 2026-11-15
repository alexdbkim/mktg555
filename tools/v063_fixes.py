"""V063: feedback fixes from V061/FEEDBACK.md and per-segment Levitt layers.

Run once on a fresh copy of V062: python3 -I tools/v063_fixes.py V063
"""
import json, sys, pathlib

folder = pathlib.Path(sys.argv[1])

# ---------- focused.js ----------
p = folder / "assets/focused.js"
t = p.read_text()
def rep(a, b):
    global t
    assert t.count(a) == 1, (t.count(a), a[:80])
    t = t.replace(a, b)

# Levitt layers come from the selected segment's data, falling back to the generic text.
rep('function renderLayers() {\n  if (!enabled("levitt-layers")) return;\n  $("levitt-view").innerHTML=`',
    'function renderLayers() {\n  if (!enabled("levitt-layers")) return;\n  const own=segment(state.selected).levitt, text=i=>own?.[i]?.text||LAYERS[i][1], refs=i=>own?.[i]?.refs||[];\n  $("levitt-view").innerHTML=`')
rep('<div class="layer-detail"><h2>${LAYERS[state.layer][0]} product</h2><p>${escapeHTML(LAYERS[state.layer][1])}</p></div>',
    '<div class="layer-detail"><h2>${LAYERS[state.layer][0]} product: ${escapeHTML(shortName(state.selected))}</h2><p>${escapeHTML(text(state.layer))}</p><p class="caption">${own?"Team judgment from cited evidence. ":"Generic description; no segment-specific layer yet. "}${citations(refs(state.layer))}</p></div>')

# Context ribbon: scenarios never change evidence; evidence itself is dated.
rep('· No evidence changed</span>`;',
    '· Evidence as of ${escapeHTML(STRATEGY.meta?.evidenceDate||"unknown")}; exploring never changes it</span>`;')

# Decision card: show the four most decisive citations, then a link to the rest.
rep('<p class="caption">${citations(s.evidenceRefs)} <span>${baseline ?',
    '<p class="caption">${citations(s.evidenceRefs.slice(0,4))}${s.evidenceRefs.length>4?` <button type="button" class="text-button" data-evidence-for="${escapeHTML(s.id)}">+${s.evidenceRefs.length-4} more sources</button>`:""} <span>${baseline ?')
rep('    if (target.dataset.appOpen)',
    '    if (target.dataset.evidenceFor) {state.sourceSegment=target.dataset.evidenceFor;state.sourcePage=0;$("source-segment").value=state.sourceSegment;renderSources();navigate("evidence");return;}\n    if (target.dataset.appOpen)')

# Print brief: include crossing verdicts, market signals and every numbered source.
rep('<h2>First action</h2><p>${escapeHTML(STRATEGY.firstMove)}</p>',
    '${STRATEGY.applications?`<h2>Has ONT already crossed? By application</h2><table><thead><tr><th>Application</th><th>Verdict</th><th>Summary</th></tr></thead><tbody>${STRATEGY.applications.items.map(a=>`<tr><td>${escapeHTML(a.name)}</td><td>${escapeHTML(VERDICTS[a.verdict].label)}</td><td>${escapeHTML(a.summary)}</td></tr>`).join("")}</tbody></table>`:""}${STRATEGY.marketSignals?`<h2>Market signals (${escapeHTML(STRATEGY.marketSignals.scanDate)})</h2><p>${escapeHTML(STRATEGY.marketSignals.headline)}</p><ul>${STRATEGY.marketSignals.takeaways.map(x=>`<li>${escapeHTML(x.text)}</li>`).join("")}</ul><p>${escapeHTML(STRATEGY.marketSignals.channel.question)} ${escapeHTML(STRATEGY.marketSignals.channel.note)}</p>`:""}<h2>First action</h2><p>${escapeHTML(STRATEGY.firstMove)}</p>')
rep('${["R3","R2","R6","R5","R7","R9","R1","R4","R8"].map(source).filter(Boolean)',
    '${STRATEGY.sources.filter(s=>/^R\\d+$/.test(s.id)).sort((a,b)=>Number(a.id.slice(1))-Number(b.id.slice(1)))')
p.write_text(t)

# ---------- focused.css ----------
css = folder / "assets/focused.css"
css.write_text(css.read_text() + """
/* V063: six-page nav scrolls instead of colliding below 1100px */
@media (max-width:1100px){.page-nav{overflow-x:auto;scrollbar-width:thin}.page-nav a{flex:1 0 auto;padding:12px 12px}}
.layer-detail .caption{margin-top:8px}
""")

# ---------- strategy.js: per-segment Levitt layers ----------
sp = folder / "assets/strategy.js"
text = sp.read_text()
head, body = text.split("const STRATEGY = ", 1)
data = json.loads(body.rstrip().rstrip(";"))
seg = {s["id"]: s for s in data["segments"]}
L = lambda *pairs: [{"text": x, "refs": r} for x, r in pairs]
seg["core"]["levitt"] = L(
    ("Flow cells, kits and a GridION or PromethION that turn plasmid and long-read samples into reads.", ["R4"]),
    ("What a core's users already get from mail-in: an annotated whole-plasmid result in about a day for roughly $15-20, easy drop-off and internal recharge billing. Miss any of these and users leave for a vendor.", ["R10", "R3", "R2"]),
    ("What mail-in can't easily match: consultation on failed or unusual constructs, bundling plasmid checks with long-read, methylation or RNA work on the same platform, and data that stays on campus.", ["R3", "R23"]),
    ("Proposed, not existing: an ONT-supplied core plasmid service kit with validated prep, EPI2ME reports the core can brand, LIMS and billing hooks, plain guidance on known error sites so users stop ordering Sanger confirmations, and a network of peer cores.", ["R6"]),
)
seg["biopharma"]["levitt"] = L(
    ("Sequencer, kits and analysis software for plasmid and vector reads.", ["R4", "R6"]),
    ("A full-length construct or vector result the team trusts, with documented error behavior, fast enough to avoid weeks of downstream rework, and data that stays in-house.", ["R6"]),
    ("Structural detail Sanger misses (truncations, mixtures, ITR integrity for AAV) and same-day answers on the team's own bench.", ["R22"]),
    ("A research-grade construct QC pack that could later grow into validated QC. Regulated lot release stays outside this project.", ["R17"]),
)
seg["methyl"]["levitt"] = L(
    ("Native reads with modification calls from the same run.", ["R5"]),
    ("Methylation calls that agree with bisulfite or EM-seq standards, with clear guidance on which model version to use: a 2026 benchmark found newer default models miss more CpG calls.", ["R11"]),
    ("Phased and long-range methylation, and 5mC versus 5hmC, from a single run without conversion.", ["R5", "R9"]),
    ("A standard analysis and reporting pipeline that reviewers and collaborators accept without debate.", ["R11"]),
)
seg["small"]["levitt"] = L(
    ("A MinION and flow cells.", ["R4"]),
    ("A cheap, fast, correct plasmid answer with no instrument to maintain. Mail-in services already deliver this.", ["R10", "R2"]),
    ("Answers on their own bench and schedule, which only pays off at high, steady volume.", ["R26"]),
    ("Little beyond what services already provide, which is why small labs are the counterexample, not the beachhead.", ["R2"]),
)
sp.write_text(head + "const STRATEGY = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n")
print("V063 fixes applied to", folder)
