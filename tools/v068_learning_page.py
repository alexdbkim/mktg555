"""V068: a 'What we learned' page that makes the team's understanding of Crossing the Chasm (and Levitt) explicit.

Run once on a fresh copy of V067: python3 -I tools/v068_learning_page.py V068
Content is the team's own reading of Moore, applied to ONT, with sources. Scores are NOT changed.
"""
import json, sys, pathlib

folder = pathlib.Path(sys.argv[1])
sp = folder / "assets/strategy.js"
head, body = sp.read_text().split("const STRATEGY = ", 1)
d = json.loads(body.rstrip().rstrip(";"))
assert "R75" not in {s["id"] for s in d["sources"]}

def src(rid, label, url, date, typ, verification, limitation, supports):
    d["sources"].append(dict(id=rid, label=label, url=url, date=date, type=typ, verification=verification,
                             limitation=limitation, supports=supports, segments=["core", "biopharma", "methyl", "small"]))

src("R75", "Crossing the Chasm: What's new? What's not? (Geoffrey Moore, Stanford slides)", "https://e140.stanford.edu/wp-content/uploads/2015/04/Session-7-Geoff-Moore.pdf",
    "2014-04-22", "Framework (author's own slides)", "Fetched in the Nov 4 source pack (CTC-1)", "Slides, not the book text.",
    "Moore's adoption profiles, why visionary references don't persuade pragmatists, beachhead principles and the nine-item checklist.")
src("R76", "Crossing the Chasm part 2: how to actually do it (Geoffrey Moore, NDIA slides)", "https://ndia.dtic.mil/wp-content/uploads/2009/groundrobot/GMooreEveningSpeech.pdf",
    "2009-04-10", "Framework (author's own slides)", "Fetched in the Nov 4 source pack (CTC-2)", "Slides, not the book text.",
    "Whole-product definition, buyer roles, stage-specific reasons to buy and the two kinds of bowling-alley leverage.")
src("R77", "Chasm crossing confusion (Warren Schirtzinger, High Tech Strategies)", "https://www.hightechstrategies.com/crossing-the-chasm-confusion/",
    "2025-10-21", "Framework critique (co-originator of the chasm concept)", "Fetched in the Nov 4 source pack (CTC-5)", "Practitioner essay.",
    "Six common misapplications, including treating a whole technology rather than an application as crossing.")
src("R78", "Book summary: Crossing the Chasm (Lost Book of Sales)", "https://www.lostbookofsales.com/notes/book-summary-crossing-the-chasm-by-geoffrey-moore/",
    "2021-07-12", "Framework (book summary)", "Fetched in the Nov 4 source pack (CTC-3)", "Summary of the 2014 edition, not the book itself; check against the course reading.",
    "Scenario method, showstopper screening, the positioning formula and 'small enough to dominate'.")
src("R79", "Can you keep up? Challenges for research institutes and core facilities in adopting new technologies (EMBO Reports)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11014991/",
    "2024", "Peer-reviewed paper", "Fetched in the Nov 4 source pack (CTC-8)", "Based on one institute's experience (VIB).",
    "New methods start in early-adopter labs and reach cores only after de-risking: the visionary-to-pragmatist gap inside institutions.")

L = {
 "title": "Crossing the chasm, applied to Oxford Nanopore",
 "thesis": "Our main lesson: the chasm is crossed one application at a time, and it is crossed by whoever delivers the whole product. For ONT that has mostly been its partners. So the question is not whether ONT is 'past the chasm', but which pin to knock down next and who will own the whole product there.",
 "concepts": [
  {"id": "application", "concept": "The adoption curve belongs to an application, not a company",
   "moore": "Adoption profiles describe how a group of buyers adopts a specific use of a technology. One technology can be mainstream in one use and pre-chasm in another.",
   "ont": "Routine plasmid checks have crossed (through mail-in services) and so has field outbreak sequencing, while population genomics and methylation are still in the chasm and clinical work is early.",
   "changed": "We stopped asking 'has ONT crossed?' and built the by-application view, which scores nine applications against five Moore markers.",
   "refs": ["R77", "R75", "R30"], "go": "beachhead"},
  {"id": "references", "concept": "Visionaries and pragmatists need different references",
   "moore": "Pragmatists discount visionaries' wins because visionaries bought for different reasons and accepted risks pragmatists won't. Pragmatists want peers like themselves running the solution in production.",
   "ont": "Population-genomics showcases don't persuade a mid-size core director. Peer cores running a routine ONT service do: MGH, Dartmouth, Fred Hutch. Inside institutions the same gap appears between early-adopter PI labs and the core.",
   "changed": "'References from comparable cores' became a named whole-product gap, and the outreach plan uses peer cores and provider successes as references.",
   "refs": ["R75", "R79", "R47", "R71"], "go": "product"},
  {"id": "beachhead", "concept": "Beachhead: one niche with a broken process",
   "moore": "Pick a niche where a process owner is under pressure from a problem the conventional approach can't fix, and focus everything there, like D-Day, rather than attacking the whole market.",
   "ont": "Sanger's decline breaks the core's plasmid process, and the core director owns that process. But a broken process isn't adoption: NC State sent its users to outside vendors and some cores host mail-in drop boxes instead.",
   "changed": "We narrowed the beachhead from 'cores' to cores with enough volume to run ONT at mail-in speed, and added a kill criterion for cores that refer users out.",
   "refs": ["R76", "R12", "R45", "R47"], "go": "beachhead"},
  {"id": "reason", "concept": "A compelling reason to buy is a fix, not a feature",
   "moore": "In the bowling-alley stage, buyers get ahead of the herd to fix a broken process. Enthusiasm for a capability is the early-market reason and doesn't carry pragmatists across.",
   "ont": "'Native methylation from the same run' is a capability. 'Our Sanger plasmid service is losing users and recharge revenue' is a broken process.",
   "changed": "Methylation moved from a candidate beachhead to the first follow-on pin; the core's compelling reason is framed around its failing plasmid and long-read service.",
   "refs": ["R76", "R11", "R12"], "go": "compare"},
  {"id": "whole", "concept": "The whole product is the minimum needed to deliver that reason, for that segment",
   "moore": "The whole product is the minimum set of products and services the target needs to get its compelling reason to buy. Anything the vendor doesn't supply must come from a named partner. Levitt's layers show it is customer-relative: what is augmented for one segment is expected for another.",
   "ont": "For a core, the expected product is set by mail-in: GenBank and AB1 files, a contamination estimate, large plasmids, next-day results. ONT supplies the instrument and software but not the workflow, recharge template or parity outputs, and its new content targets other segments.",
   "changed": "We built the 'can a core match mail-in?' parity table, listed each gap with an owner, and concluded ONT would have to build this whole product itself.",
   "refs": ["R76", "R54", "R57"], "go": "product"},
  {"id": "competition", "concept": "Create the competition: market and product alternatives",
   "moore": "Pragmatists need a comparison. The market alternative is how they already spend money on the problem; the product alternative is another vendor of the new approach, which makes the category credible.",
   "ont": "For a core's plasmid users the market alternative is the $15 mail-in service or Sanger, not Illumina. For the core's long-read purchase the product alternative is PacBio Vega, which some cores are choosing instead.",
   "changed": "We compare cores against mail-in and Vega, track which platform cores choose, and dropped generic 'ONT vs Illumina' framing.",
   "refs": ["R78", "R10", "R51", "R17"], "go": "market"},
  {"id": "partners", "concept": "Partners, allies and distribution",
   "moore": "Choose a channel pragmatists already accept, and recruit partners to fill whole-product gaps. The lead vendor is still responsible for the customer's success.",
   "ont": "Mail-in providers are ONT's partners and channel to bench labs, and they are the customer ONT has already won. They also compete with the cores ONT wants next. ONT's provider directory lists cores as providers, but only one US academic unit.",
   "changed": "This became the channel question (back cores, back providers, or certify cores for non-routine work), the service-provider section and the outreach proposals.",
   "refs": ["R75", "R63", "R70"], "go": "market"},
  {"id": "pricing", "concept": "Price the whole product so it isn't an obstacle",
   "moore": "Pragmatists judge the whole-product price against the alternative, and in the bowling alley pricing should reflect value and risk avoidance rather than undercut.",
   "ont": "We assumed cores couldn't match $15 mail-in. Busy cores do: MGH charges $14.39 to outside academics and Fred Hutch $15 internal. Low-volume cores can't (ANU AUD $30).",
   "changed": "Price stopped being the main barrier for high-volume cores; the real tests became outputs, turnaround, volume and who approves the service.",
   "refs": ["R76", "R72", "R71", "R48"], "go": "market"},
  {"id": "bowling", "concept": "The bowling alley: each pin should knock over the next",
   "moore": "A good head pin gives leverage to the next: word-of-mouth leverage (same customers, new application) or whole-product leverage (same application, new customers). A pin with neither is a dead end.",
   "ont": "Plasmid checks (already won via providers) give cores a trusted reference. From cores, methylation-enabled WGS is word-of-mouth leverage (same core, new application, ONT's named priority). Research construct teams are whole-product leverage (same plasmid QC, new customer).",
   "changed": "The Next pins view now shows pins already knocked down and a numbered path: methylation first, then construct teams.",
   "refs": ["R76", "R56", "R63"], "go": "beachhead"},
  {"id": "screening", "concept": "Screen showstoppers first; pick a niche you can dominate",
   "moore": "Score candidate scenarios on the showstoppers (target customer, reason to buy, whole product, competition) and drop any that fail before weighing the rest. Choose a segment small enough to lead, not the biggest one.",
   "ont": "Biopharma is the bigger prize, but its references are confidential and PacBio leads its accuracy argument. A weighted average would have let those weaknesses be averaged away.",
   "changed": "The map applies showstopper gates before ranking, and the recommendation narrows to a segment ONT could lead rather than the largest.",
   "refs": ["R78", "R75"], "go": "compare"}
 ],
 "thinking": [
  {"when": "Nov 4", "before": "The map's placeholder data put biopharma first.", "after": "The source pack pointed to cores; biopharma became the strongest alternative.", "why": "ONT names core labs in its research target, and biopharma lacked shareable references.", "refs": ["R30"]},
  {"when": "Nov 4", "before": "A weighted average ranked the segments.", "after": "Showstopper screening first, then weighting.", "why": "Moore drops scenarios that fail a showstopper; averaging hides fatal gaps.", "refs": ["R78"]},
  {"when": "Nov 14", "before": "Is ONT before or after the chasm?", "after": "It depends on the application.", "why": "The chasm applies to applications, and ONT's results show very different maturity by use.", "refs": ["R77", "R30"]},
  {"when": "Nov 14", "before": "Sanger's decline is an opening for ONT cores.", "after": "Sanger exits often send users to outside vendors.", "why": "NC State referred users to Sanger vendors, not to nanopore.", "refs": ["R12"]},
  {"when": "Nov 15-16", "before": "Cores are ONT's route to labs.", "after": "Some cores are a channel for mail-in services instead.", "why": "Warwick and Iowa host mail-in drop boxes.", "refs": ["R45", "R46"]},
  {"when": "Nov 18", "before": "Mail-in services are only a channel.", "after": "They are the customer ONT already won, and a maturing pin.", "why": "ONT's Industrial revenue grew with providers, then slowed to 6.2%.", "refs": ["R70", "R30", "R63"]},
  {"when": "Nov 18", "before": "Cores can't match the $15 mail-in price.", "after": "High-volume cores already do.", "why": "MGH $14.39 external academic; Fred Hutch $15 internal.", "refs": ["R72", "R71"]}
 ],
 "scenario": {
  "label": "Target-customer scenario (Moore's method; an illustrative composite from cited sources, not an interview)",
  "who": "The director of a high-volume research core at a US medical research institution, reporting to research administration and funded by recharges.",
  "before": "Plasmid users increasingly drop samples in the mail-in box down the hall. The core's Sanger volume falls, and with it recharge revenue that pays staff. Long-read requests are growing, and peer cores have chosen PacBio's lower-cost benchtop for them.",
  "pain": "Losing routine volume makes the core harder to fund, but buying a new platform during an NIH stopgap needs approval the director doesn't control alone.",
  "after": "With an ONT-certified core workflow (mail-in-parity outputs, a recharge template and peer-core references), the core prices plasmids at mail-in level and sells methylation and long-read work on the same instrument.",
  "refs": ["R71", "R72", "R61", "R51", "R63"]
 },
 "positioning": {
  "label": "Moore's positioning formula, filled in from our evidence (a proposal, not an established position)",
  "text": "For research labs at high-volume institutions who are dissatisfied with mailing samples out for plasmid-only answers, the core's ONT service is an on-campus sequencing service that returns plasmid, long-read and methylation answers from one platform, with local consultation and internal billing. Unlike a PacBio benchtop, the same instrument handles $15 plasmid checks and methylation-enabled genomes, backed by ONT certification and peer-core references.",
  "refs": ["R78", "R71", "R72", "R56", "R63"]
 },
 "avoided": [
  {"text": "Treating ONT as one company 'in' or 'past' the chasm. We judge each application.", "refs": ["R77"]},
  {"text": "Counting visionary showcases (population genomics, field sequencing) as references for pragmatist cores.", "refs": ["R75"]},
  {"text": "Treating funding, shipments or press coverage as proof that an application has crossed.", "refs": ["R77"]},
  {"text": "Picking the biggest segment (biopharma) instead of one ONT could lead.", "refs": ["R78"]},
  {"text": "Calling the instrument the whole product. Pragmatists buy the usable result.", "refs": ["R76"]},
  {"text": "Treating the chasm as a law. It's a heuristic; diffusion research sees adoption as continuous, so we use it to ask questions, not to predict.", "refs": ["R77"]}
 ]
}
d["learning"] = L
d["meta"]["datasetId"] = "ONT-2026-11-18-learning"
sp.write_text(head + "const STRATEGY = " + json.dumps(d, indent=2, ensure_ascii=False) + ";\n")

# ---------- HTML ----------
h = folder / "beachhead_map.html"
html = h.read_text()
def hrep(a, b):
    global html
    assert html.count(a) == 1, a[:60]
    html = html.replace(a, b)
hrep('<a href="#beachhead" data-page="beachhead"><span>01</span> Beachhead</a>\n    <a href="#compare" data-page="compare"><span>02</span> Compare</a>\n    <a href="#market" data-page="market"><span>03</span> Market signals</a>\n    <a href="#product" data-page="product"><span>04</span> Whole product</a>\n    <a href="#evidence" data-page="evidence"><span>05</span> Evidence</a>\n    <a href="#action" data-page="action"><span>06</span> First move</a>',
     '<a href="#beachhead" data-page="beachhead"><span>01</span> Beachhead</a>\n    <a href="#learning" data-page="learning"><span>02</span> What we learned</a>\n    <a href="#compare" data-page="compare"><span>03</span> Compare</a>\n    <a href="#market" data-page="market"><span>04</span> Market signals</a>\n    <a href="#product" data-page="product"><span>05</span> Whole product</a>\n    <a href="#evidence" data-page="evidence"><span>06</span> Evidence</a>\n    <a href="#action" data-page="action"><span>07</span> First move</a>')
hrep('    <section id="page-market" class="page"',
     '    <section id="page-learning" class="page" aria-labelledby="heading-learning" hidden>\n      <header class="page-heading"><p class="eyebrow">What we learned</p><h1 id="heading-learning" tabindex="-1"></h1><p id="learning-thesis" class="market-headline"></p><p class="caption">Our own reading of Moore\'s <em>Crossing the Chasm</em> (with Levitt\'s total product), applied to ONT. Each idea links to where it shows up in this guide.</p></header>\n      <div id="learning-body"></div>\n    </section>\n    <section id="page-market" class="page"')
h.write_text(html)

# ---------- focused.js ----------
p = folder / "assets/focused.js"
t = p.read_text()
def rep(a, b):
    global t
    assert t.count(a) == 1, (t.count(a), a[:80])
    t = t.replace(a, b)
rep('const PAGES = ["beachhead", "compare", "market", "product", "evidence", "action"];',
    'const PAGES = ["beachhead", "learning", "compare", "market", "product", "evidence", "action"];')
rep('const PAGE_NAMES = ["Beachhead", "Comparison", "Market signals", "Whole product", "Evidence", "First move"];',
    'const PAGE_NAMES = ["Beachhead", "What we learned", "Comparison", "Market signals", "Whole product", "Evidence", "First move"];')
rep('function renderAction() {',
    '''function renderLearning() {
  const L=STRATEGY.learning; if(!L){$("learning-body").innerHTML='<p class="notice">No learning summary in this version.</p>';return;}
  $("heading-learning").textContent=L.title; $("learning-thesis").textContent=L.thesis;
  const names={beachhead:"Beachhead",compare:"Compare",market:"Market signals",product:"Whole product",evidence:"Evidence",action:"First move"};
  const concepts=`<p class="eyebrow">Ten Moore ideas, and what each changed in our call</p><div class="concept-list">${L.concepts.map((c,i)=>`<details class="concept-card" id="concept-${escapeHTML(c.id)}"><summary><span class="concept-num">${i+1}</span><span class="concept-title">${escapeHTML(c.concept)}</span></summary><dl><dt>Moore's idea, in our words</dt><dd>${escapeHTML(c.moore)}</dd><dt>At ONT</dt><dd>${escapeHTML(c.ont)}</dd><dt>What it changed in our strategy</dt><dd>${escapeHTML(c.changed)}</dd></dl><p class="caption">${citations(c.refs)} <button type="button" class="text-button" data-go="${escapeHTML(c.go)}">See it on ${escapeHTML(names[c.go]||c.go)}</button></p></details>`).join("")}</div>`;
  const thinking=`<p class="eyebrow" style="margin-top:26px">How our thinking changed</p><ol class="thinking-list">${L.thinking.map(x=>`<li><span class="tl-when">${escapeHTML(x.when)}</span><div><p><s class="before">${escapeHTML(x.before)}</s></p><p class="after">${escapeHTML(x.after)}</p><p class="caption">Why: ${escapeHTML(x.why)} ${citations(x.refs)}</p></div></li>`).join("")}</ol>`;
  const S=L.scenario, P=L.positioning;
  const scenario=`<div class="market-two learning-two"><article class="visual-card"><p class="eyebrow">${escapeHTML(S.label)}</p><dl class="scenario"><dt>Who</dt><dd>${escapeHTML(S.who)}</dd><dt>Today</dt><dd>${escapeHTML(S.before)}</dd><dt>The pain</dt><dd>${escapeHTML(S.pain)}</dd><dt>With the whole product</dt><dd>${escapeHTML(S.after)}</dd></dl><p class="caption">${citations(S.refs)}</p></article><article class="visual-card"><p class="eyebrow">${escapeHTML(P.label)}</p><p class="positioning-text">${escapeHTML(P.text)}</p><p class="caption">${citations(P.refs)}</p></article></div>`;
  const avoided=`<p class="eyebrow" style="margin-top:26px">Misreadings of Moore we avoided</p><ul class="provider-list">${L.avoided.map(x=>`<li>${escapeHTML(x.text)} ${citations(x.refs)}</li>`).join("")}</ul>`;
  $("learning-body").innerHTML=concepts+thinking+scenario+avoided;
}
function renderAction() {''')
rep('renderSources();renderMarket();', 'renderSources();renderLearning();renderMarket();')
rep('  if (data.knockedDown && (',
    '  if (data.learning) {const L=data.learning, ok=l=>Array.isArray(l)&&l.every(r=>Array.isArray(r.refs)&&r.refs.every(id=>sourceIds.has(id))); if(!ok(L.concepts)||!ok(L.thinking)||!ok(L.avoided)||!ok([L.scenario,L.positioning])||L.concepts.some(c=>!PAGES.includes(c.go))) errors.push("Learning entries need existing source IDs and pages.");}\n  if (data.knockedDown && (')
rep('<h2>First action</h2><p>${escapeHTML(STRATEGY.firstMove)}</p>',
    '${STRATEGY.learning?`<h2>What we learned: Moore applied to ONT</h2><p>${escapeHTML(STRATEGY.learning.thesis)}</p><table><thead><tr><th>Moore idea</th><th>At ONT</th><th>What it changed</th></tr></thead><tbody>${STRATEGY.learning.concepts.map(c=>`<tr><td>${escapeHTML(c.concept)}</td><td>${escapeHTML(c.ont)}</td><td>${escapeHTML(c.changed)}</td></tr>`).join("")}</tbody></table><h3>How our thinking changed</h3><ul>${STRATEGY.learning.thinking.map(x=>`<li>${escapeHTML(x.when)}: ${escapeHTML(x.before)} → ${escapeHTML(x.after)} (${escapeHTML(x.why)})</li>`).join("")}</ul><p><strong>Positioning (proposal):</strong> ${escapeHTML(STRATEGY.learning.positioning.text)}</p>`:""}<h2>First action</h2><p>${escapeHTML(STRATEGY.firstMove)}</p>')
p.write_text(t)

css = folder / "assets/focused.css"
css.write_text(css.read_text() + """
/* V068: What we learned page */
.concept-list{display:grid;gap:10px}
.concept-card{border:1px solid var(--line);border-radius:10px;padding:0 14px;background:#fff}
.concept-card summary{cursor:pointer;list-style:none;display:flex;gap:12px;align-items:center;padding:12px 0;font-weight:700}
.concept-card summary::-webkit-details-marker{display:none}
.concept-card summary::after{content:"+";margin-left:auto;color:var(--blue);font-size:20px;font-weight:400}
.concept-card[open] summary::after{content:"\\2212"}
.concept-num{flex:0 0 28px;height:28px;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center;font-size:13px}
.concept-card dl{margin:0 0 6px}.concept-card dt{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:700;margin-top:10px}
.concept-card dd{margin:3px 0 0}
.thinking-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.thinking-list li{display:grid;grid-template-columns:72px 1fr;gap:10px;border-left:3px solid var(--blue);padding:4px 0 4px 10px}
.thinking-list p{margin:0 0 3px}.thinking-list .before{color:var(--muted)}.thinking-list .after{font-weight:700}
.learning-two{margin-top:26px}
.scenario dt{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:700;margin-top:8px}.scenario dd{margin:2px 0 0}
.positioning-text{font-size:17px;line-height:1.5;border-left:3px solid var(--blue);padding-left:12px}
@media (max-width:520px){.thinking-list li{grid-template-columns:1fr}}
""")
print("V068 applied to", folder)
