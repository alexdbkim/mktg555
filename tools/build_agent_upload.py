"""Assemble the files to upload to the no-code agent into final_package/agent_upload/.

Usage: python3 -I tools/build_agent_upload.py V066
Re-run whenever the source pack, map version, brief or latest scans change. Folder contents are replaced.
The map is exported as plain JSON (strategy_data.json): the single-file HTML is mostly embedded fonts/images
and is hard for an agent to read.
"""
import json, pathlib, shutil, sys

root = pathlib.Path(__file__).resolve().parent.parent
version = sys.argv[1]
out = root / "final_package/agent_upload"
if out.exists():
    shutil.rmtree(out)
out.mkdir(parents=True)

files = [
    ("00_problem_brief_checkpoint.pdf", root / "ProjectCheckpoint.pdf", "Checkpoint brief (replace with the revised brief when final)."),
    ("01_ont_company_strategy.md", root / "agent_sources/01_ont_company_strategy.md", "ONT's segments, revenue mix and priorities."),
    ("02_ont_whole_product.md", root / "agent_sources/02_ont_whole_product.md", "Whole-product gaps per segment."),
    ("03_alternatives.md", root / "agent_sources/03_alternatives.md", "Alternatives each segment compares ONT against."),
    ("04_segment_evidence.md", root / "agent_sources/04_segment_evidence.md", "Customer voice and adoption barriers."),
    ("05_crossing_the_chasm_framework.md", root / "agent_sources/05_crossing_the_chasm_framework.md", "Moore's checklist as a decision method."),
    ("06_market_scans_digest.md", root / "agent_sources/06_market_scans_digest.md", "What changed Nov 14-18."),
    ("07_service_providers.md", root / "agent_sources/07_service_providers.md", "Nanopore service providers and ONT's directory."),
    ("08_customer_evidence.md", root / "agent_sources/08_customer_evidence.md", "Published customer voice by segment and criterion (not our interview)."),
    ("source_register.md", root / "agent_sources/source_register.md", "Per-source documentation: what each R# says and how well it was checked."),
]
scans = sorted(p for p in (root / "research_scans").glob("2026-*.md"))[-2:]
for p in scans:
    files.append((f"scan_{p.name}", p, "Latest daily scan."))
transcript = root / "final_package/interview_transcript_anonymized.md"
if not transcript.exists():
    transcript = root / "final_package/interview_notes_anonymized.md"  # Interview 1 was not recorded; notes from memory stand in
if transcript.exists():
    files.append((transcript.name, transcript, "Anonymized interview (notes from memory if no transcript)."))

for name, src, _ in files:
    shutil.copy2(src, out / name)

text = (root / version / "assets/strategy.js").read_text()
data = json.loads(text.split("const STRATEGY = ", 1)[1].rstrip().rstrip(";"))
(out / "strategy_data.json").write_text(json.dumps(data, indent=1, ensure_ascii=False))
files.append(("strategy_data.json", None, f"The beachhead map's STRATEGY data from {version}: segments, scores (team judgments), notes, gaps, numbered sources R1-R{len([s for s in data['sources'] if s['id'].startswith('R')])}."))

lines = [f"# Agent upload bundle ({version})", "",
         "Upload every file in this folder to the agent's project knowledge, then paste the instructions from `../agent_instructions_v2.md`.",
         "Regenerate with `python3 -I tools/build_agent_upload.py <V0xx>` before uploading.", "",
         "| File | Why |", "|---|---|"]
lines += [f"| {n} | {why} |" for n, _, why in files]
if not transcript.exists():
    lines += ["", "**Missing:** `interview_transcript_anonymized.md`. Save it in `final_package/` and re-run this script."]
(out / "MANIFEST.md").write_text("\n".join(lines) + "\n")
print(f"{len(files)} files in {out}")
