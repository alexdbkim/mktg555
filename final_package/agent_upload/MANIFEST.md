# Agent upload bundle (V067)

Upload every file in this folder to the agent's project knowledge, then paste the instructions from `../agent_instructions_v2.md`.
Regenerate with `python3 -I tools/build_agent_upload.py <V0xx>` before uploading.

| File | Why |
|---|---|
| 00_problem_brief_checkpoint.pdf | Checkpoint brief (replace with the revised brief when final). |
| 01_ont_company_strategy.md | ONT's segments, revenue mix and priorities. |
| 02_ont_whole_product.md | Whole-product gaps per segment. |
| 03_alternatives.md | Alternatives each segment compares ONT against. |
| 04_segment_evidence.md | Customer voice and adoption barriers. |
| 05_crossing_the_chasm_framework.md | Moore's checklist as a decision method. |
| 06_market_scans_digest.md | What changed Nov 14-18. |
| 07_service_providers.md | Nanopore service providers and ONT's directory. |
| scan_2026-11-17.md | Latest daily scan. |
| scan_2026-11-18.md | Latest daily scan. |
| strategy_data.json | The beachhead map's STRATEGY data from V067: segments, scores (team judgments), notes, gaps, numbered sources R1-R74. |

**Missing:** `interview_transcript_anonymized.md`. Save it in `final_package/` and re-run this script.
