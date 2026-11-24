# AI handoff: read this first

**For any AI model picking up this project** (a new Claude session, a scheduled scan, a subagent). Last updated **2026-11-23, V071**. Read this file, then the files it points to. Don't re-derive what's already decided.

## The project in four lines

- **Course:** UW MKTG/ENTRE 555 final project, Alex Kim and Jayson R. Sumabat. Final package due Dec 7; open house Dec 9.
- **Question:** which research-use pragmatist segment should Oxford Nanopore (ONT) win next, and what whole product does it need? Moore's *Crossing the Chasm* is the primary lens, Levitt the secondary. Use only these two.
- **Current call (V069):** ONT has crossed where partners own the whole product (routine plasmids via mail-in, outbreak surveillance). Next pin: **US research cores in ONT's service-provider programme for expert-led long-read work** (difficult samples, ultra-long and SV genomes, methylation, AAV), not $15 plasmids or standard genomes that mail-in now sells.
- **Grading weight:** understanding of the concepts, especially Crossing the Chasm. The map's "What we learned" page exists for that.

## Where things are

| What | Where |
|---|---|
| Latest map | `V071/beachhead_map_single.html` (open this one; the multi-file version needs its assets folder) |
| Version base | V070 merged V069's research into the refined V066 interface (Alex, PR #6); V071 builds on V070. Old versions are in `archive/`. |
| Map data | `V071/assets/strategy.js` (`const STRATEGY = {...}`, valid JSON after the prefix) |
| How each version was built | `tools/v0xx_*.py` (records; run once on a fresh copy of the previous version, never re-run) |
| Score notes, condensed | `tools/v069_scores.py` |
| Why scores moved | `context_mds/score_changes_v069.md` |
| Full dated score history | `context_mds/score_notes_history.md` |
| Per-source documentation | `agent_sources/source_register.md` |
| Rules for sources | `agent_sources/SOURCE_DOCUMENTATION.md` |
| Published customer evidence | `agent_sources/08_customer_evidence.md` |
| Daily scans | `research_scans/` (scheduled task `ont-daily-market-scan`, through Dec 8; pushes only `research_scans/` plus register lines) |
| Final package drafts | `final_package/` (README there tracks the 8 items) |
| Session prompts log | `final_package/ai_usage_log.md` (record user prompts verbatim) |

## Rules that have bitten before

1. **Scores are team judgments.** Tags: `interview` (cites I1), `desk` (published evidence) or `assumption`. Score changes per version: `context_mds/score_changes_v069.md`, `score_changes_v071.md`.
2. **Keep score notes short:** claim, key evidence (with R# in `refs`), what it means for the score. Put dated detail in `score_notes_history.md`, not in the note.
3. **Sources:** follow `SOURCE_DOCUMENTATION.md`. Snippet-only can't move a score alone. Don't get around paywalls. Short quotes only.
4. **Don't invent** interviews, quotes, prices or numbers. Interview 1 happened but **was not recorded**: `final_package/interview_notes_anonymized.md` holds paraphrased notes from memory (one person). Never present them as quotes. It did not cover the buyer, mail-in or price.
5. **Pushing:** the scan pushes itself. Map versions, checkpoints and final-package files are pushed only when Jayson asks in that turn.
6. **New version recipe:** `cp -R V0(n) V0(n+1)`, delete its `beachhead_map_single.html`, write and run `tools/v0(n+1)_*.py`, update `revision.json`, copy any new `agent_sources` files in, then `python3 tools/bundle_single_html.py V0(n+1) V0(n+1)/beachhead_map_single.html`. Test in the browser pane: `APP.validateData(STRATEGY)` returns `[]`, no horizontal overflow at 375px on all 7 pages (`APP.navigate(page)`), and `APP.printBrief()` with `window.print` stubbed. Then add a section to the root `README.md`.
7. **Writing voice for learning-page text:** Jayson's journals (`Documents/journal_entries/`) are first person, plain, explain the idea and then apply it, and hedge honestly ("I would not say X, but..."). The team should rewrite "Moore's idea, in our words" lines in their own words before submission.
8. **Privacy:** never put the students' names or emails in web searches or external requests.

## Open decisions (the team's, not yours)

- Whether the interview confirms the tie-break toward cores over research biopharma (see `score_changes_v069.md`).
- Final wording of the learning page.
- Whether to build the agent from `final_package/agent_instructions_v2.md` (it must be built in the team's own account).
