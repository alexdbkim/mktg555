"""V071: fold Interview 1 (notes written from memory, Nov 23, 2026) into the map.

Run once on a fresh copy of V070: python3 -I tools/v071_interview.py V071
Source of truth for the interview: final_package/interview_notes_anonymized.md (one person; paraphrased; not recorded).
What changed and why: final_package/evidence_note.md and context_mds/score_changes_v071.md.
"""
import json, sys, pathlib

folder = pathlib.Path(sys.argv[1])
sp = folder / "assets/strategy.js"
head, body = sp.read_text().split("const STRATEGY = ", 1)
d = json.loads(body.rstrip().rstrip(";"))
assert d["meta"]["datasetId"] == "ONT-2026-11-20-framing-b", "run on a fresh copy of V070"
seg = {s["id"]: s for s in d["segments"]}
S = {s["id"]: s for s in d["sources"]}
app = {a["id"]: a for a in d["applications"]["items"]}

# ---------- 1. The interview as a source ----------
S["I1"].update(
    label="Interview 1: nanopore researcher (anonymized; notes written from memory)",
    url="",
    date="2026-11-23 (about 45 min; notes written the same day)",
    type="Customer voice (interview)",
    verification="Not recorded and no transcript recovered; seven key points written down by the interviewer from memory on 2026-11-23 (final_package/interview_notes_anonymized.md)",
    limitation="One person, paraphrased from memory: an academic nanopore researcher who uses ONT and builds custom pores, and a classmate. An expert user, not a core buyer, who may hold ONT to a higher technical bar than a typical pragmatist. Did not cover who approves purchases, mail-in competition or price.",
    supports="Usability is good; accuracy (DNA and modified bases) is the main objection; model-dependent Q-scores; TB homopolymer worry; trade secrets; long reads as the strength; fragile flow cells and a short warranty window.",
)

# ---------- 2. Scores the interview informs (one person: confirms more than it moves) ----------
def interview(sid, cid, note, s=None):
    sc = seg[sid]["scores"][cid]
    if s is not None and s != sc["s"]:
        sc["was"], sc["wasIn"], sc["s"] = sc["s"], "V071", s
    sc["tag"] = "interview"
    sc["note"] = note
    sc["refs"] = ["I1"] + [r for r in sc.get("refs", []) if r != "I1"]

interview("core", "whole",
    "The expert-led services are where the whole product is thinnest: Cornell leaves super-accuracy and methylation calling to users, "
    "MD Anderson can't guarantee output, and supply can be slow. Our interviewee added two gaps of their own: accuracy still isn't "
    "good enough for some jobs, and flow cells lose pores easily, with fewer pores than advertised and a short replacement window. Held at 2.")
interview("core", "compete",
    "Mail-in now sells custom long-read projects and human genomes; some cores adding long reads choose PacBio. Our interviewee's main "
    "objection to ONT was accuracy, which is exactly where fluorescence-based rivals compete. Held at 2, one point above the gate.")
interview("core", "next",
    "Hospital cores already carry ONT to local biopharma (Boston Children's, MGH AAV QC). But the methylation pin we had first now meets "
    "an accuracy objection: our interviewee doesn't trust modified-base calls yet. We reordered the next pins so construct and AAV checks "
    "(consensus jobs ONT is trusted on) come first, which keeps the leverage strong. Held at 5.")
interview("methyl", "whole",
    "Calling exists, but newer default models miss more CpG calls, cores rarely sell methylation as a priced service, and our interviewee "
    "says modified-base accuracy still isn't good enough. Q-scores also shift with the model. Held at 2.")
interview("biopharma", "whole",
    "Research workflows exist, but authors advise against nanopore for mutation calls on lead candidates, EPI2ME can't report contaminants, "
    "and our interviewee names accuracy as ONT's main weakness. Construct checks that rely on consensus are the safer job. Held at 2.")
interview("small", "whole",
    "A lab that owns a device owns prep, analysis and upkeep. Our interviewee and a published lab notebook both describe flow cells that "
    "lose pores easily, and the interviewee finds the warranty window too short. ONT also ends P2 Solo sales in 2026. Held at 2.")

# ---------- 3. Strategy text ----------
d["recommendation"]["call"] = d["recommendation"]["call"].replace(
    "difficult samples, ultra-long and structural-variant genomes, methylation-enabled studies and AAV checks",
    "ultra-long and structural-variant genomes, difficult samples, and construct and AAV checks, with methylation as an add-on until modified-base accuracy earns users' trust")
assert "add-on until modified-base accuracy" in d["recommendation"]["call"]
d["recommendation"]["call"] = d["recommendation"]["call"].replace(
    "This stays a hypothesis until a core director confirms who approves a new service.",
    "Our first interview (a nanopore researcher) backed the long-read strength and our crossed / not-crossed calls, but named accuracy as the main objection. It did not cover who approves a new service, so that stays the open question.")
assert "first interview" in d["recommendation"]["call"]
d["presentation"]["core"]["job"] = "An on-campus, expert-led service for ultra-long genomes, difficult samples, and construct and AAV checks, inside ONT's provider programme."
c = seg["core"]
c["job"] = c["job"].replace("difficult or high-molecular-weight samples, ultra-long and structural-variant genomes, methylation-enabled studies and AAV checks",
                            "ultra-long and structural-variant genomes, difficult or high-molecular-weight samples, and construct and AAV checks (methylation as an add-on)")
for g in c["gaps"]:
    if g["item"].startswith("Model-version guidance"):
        g["item"] = "Accuracy users can see and compare: model-pinned Q-scores, consensus accuracy on a reference standard, and model-version guidance"
c["gaps"].append({"item": "Flow-cell reliability: pore counts that match what users get, and a replacement window long enough to use", "status": "missing"})
c["gaps"].append({"item": "Documented error profiles (homopolymers, modified bases) so researchers can judge results despite trade secrets", "status": "missing"})
exp = c["levitt"][1]
exp["text"] += " Users also expect a flow cell that delivers the pores it advertises, and accuracy they can check."
exp["refs"] = exp["refs"] + ["I1"]
c["evidenceRefs"] = c["evidenceRefs"] + ["I1"]
for sid in ("biopharma", "methyl", "small"):
    seg[sid]["evidenceRefs"] = seg[sid]["evidenceRefs"] + ["I1"]

d["firstMove"] = (
    "Interview 1 (a nanopore researcher) is done; notes are in final_package/interview_notes_anonymized.md. It covered usability, "
    "accuracy and reliability but not the buying decision. Next: a short recorded follow-up, or a second interview with a US core "
    "director (Fred Hutch, MGH, Dartmouth or Iowa), to establish who approved the core's last new service, which expert-led jobs recur, "
    "what users now send to mail-in, and whether ONT's provider programme would matter."
)
d["killCriteria"].append(
    "Accuracy objections reach consensus jobs too (construct, AAV and structural-variant genomes), not only per-read calls such as "
    "modified bases and homopolymers. Interview 1 raised accuracy as the main objection without making that distinction.")

# Next pins: consensus jobs first, methylation second.
adj = {a["to"]: a for a in d["adjacencies"]}
adj["biopharma"]["order"], adj["methyl"]["order"] = 1, 2
adj["biopharma"]["label"] = "1. Core service -> research construct and AAV teams"
adj["biopharma"]["leverage"] = "Whole-product leverage: the same consensus-based plasmid and AAV checks users already trust, sold to a new customer"
adj["methyl"]["label"] = "2. Core service -> methylation labs it serves (after accuracy is trusted)"
adj["methyl"]["extra"] += " Interview 1: a nanopore researcher doesn't yet trust modified-base accuracy, so this pin waits for model-stable calling."
adj["methyl"]["basis"] = adj["methyl"]["basis"] + ["I1"]
d["adjacencies"].sort(key=lambda a: a["order"])

# Applications
app["tb"]["against"].append("Interview 1: a nanopore researcher's main worry about our crossing calls was TB, because the targets hold many homopolymer regions where nanopore errors concentrate.")
app["tb"]["refs"] = app["tb"]["refs"] + ["I1"]
app["methyl"]["against"].append("Interview 1: a nanopore researcher says modified-base accuracy still isn't good enough.")
app["methyl"]["refs"] = app["methyl"]["refs"] + ["I1"]
app["plasmid"]["for"].append("Interview 1: a nanopore researcher broadly agreed with our crossed / not-crossed calls and named long reads as the reason ONT crossed.")
app["plasmid"]["refs"] = app["plasmid"]["refs"] + ["I1"]

# ---------- 4. Learning page ----------
L = d["learning"]
L["concepts"].append({
    "id": "intangible", "concept": "Levitt: a tangible product can become intangible",
    "moore": ("Levitt argues buyers can't inspect an intangible before they buy it, so they look for tangible evidence, such as proof, "
              "reputation or a guarantee. Every product has intangible parts, and the seller's job is to make them feel concrete."),
    "ont": ("On fluorescence platforms the quality score is read from a physical signal. ONT's Q-score is a basecalling model's confidence, "
            "so a different model gives a different score for the same signal. Our interviewee put it in Levitt's terms: ONT turned "
            "something tangible into something intangible. Pore-count claims that don't match what users see make it worse."),
    "changed": ("'Accuracy users can see and compare' (model-pinned Q-scores, consensus accuracy on a reference standard) and flow-cell "
                "pore guarantees became named whole-product gaps. Trust has to be rebuilt with tangible proof, not better specs."),
    "refs": ["I1", "R5", "R11"], "go": "product"})
L["thinking"].append({
    "when": "Nov 23",
    "before": "Accuracy is mostly solved; the barrier is the whole product around it.",
    "after": "Accuracy is still the first objection, but mostly for per-read jobs. ONT is trusted where the answer comes from consensus or read length.",
    "why": "Interview 1 named DNA and modified-base accuracy as the main criticism, worried about TB homopolymers, and called long reads ONT's strength. We moved construct and AAV checks ahead of methylation in the next pins.",
    "refs": ["I1", "R11"]})
L["strains"]["items"].append({
    "title": "Trade secrets cut against pragmatist trust.",
    "text": ("Moore's pragmatists want standards they can check and references they can call. ONT keeps its pore structure and chemistry "
             "secret, which our interviewee called a negative for the researchers who use the platform, even if the public never notices. "
             "We would not say openness is part of Moore's checklist, but for scientists, understanding how errors happen is part of "
             "trusting the result."),
    "response": "We added documented error profiles (homopolymers, modified bases) as a whole-product gap, so researchers can judge results without the trade secrets.",
    "refs": ["I1"]})

d["meta"].update({"datasetId": "ONT-2026-11-23-interview-1", "evidenceDate": "2026-11-23"})
sp.write_text(head + "const STRATEGY = " + json.dumps(d, indent=2, ensure_ascii=False) + ";\n")

# ---------- 5. focused.js ----------
p = folder / "assets/focused.js"
t = p.read_text()
def rep(a, b):
    global t
    assert t.count(a) == 1, (t.count(a), a[:80])
    t = t.replace(a, b)
rep('!["assumption","desk"].includes(score.tag)', '!["assumption","desk","interview"].includes(score.tag)')
rep('${sc.tag==="desk"?"Informed by published customer and market evidence (not our interview)":"Team judgment; no customer evidence yet"}',
    '${sc.tag==="interview"?"Informed by our interview (one person, notes from memory) and published evidence":sc.tag==="desk"?"Informed by published customer and market evidence (not our interview)":"Team judgment; no customer evidence yet"}')
rep('${sc.was!==undefined?` Changed from ${sc.was} in V069.`:""}', '${sc.was!==undefined?` Changed from ${sc.was} in ${sc.wasIn||"V069"}.`:""}')
rep('<p class="eyebrow">Ten Moore ideas, and what each changed in our call</p>',
    '<p class="eyebrow">${L.concepts.length} ideas from Moore (and Levitt), and what each changed in our call</p>')
rep('<dt>Moore\'s idea, in our words</dt>', '<dt>${c.id==="intangible"?"Levitt\'s idea":"Moore\'s idea"}, in our words</dt>')
p.write_text(t)
css = folder / "assets/focused.css"
css.write_text(css.read_text() + "\n/* V071: interview basis */\n.basis-interview{background:#fff3d6;color:#6b4a00}\n")
for name in ("beachhead_map.html",):
    h = folder / name
    h.write_text(h.read_text().replace("V070", "V071"))
r = folder / "assets/revision.js"
if "V070" in r.read_text():
    r.write_text(r.read_text().replace("V070", "V071"))
print("V071 applied to", folder)
