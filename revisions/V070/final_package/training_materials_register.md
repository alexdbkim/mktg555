# Training materials register (final package item 3)

Carried over from main's V069 for reference. This V070 snapshot includes the register and research source pack, not a newly assembled final submission or agent-upload bundle. The original preparation files and builder remain on [main at the imported commit](https://github.com/alexdbkim/mktg555/tree/63cf1f17d843011b3258c8e98a738a822e279da6/final_package).

Every file supplied to the agent, with one line on why. Upload exactly this set (assembled by `python3 -I tools/build_agent_upload.py <V0xx>` into `final_package/agent_upload/`); if you add or remove a file, update this table and the instruction version. The full source lists live inside each file (and in `research_scans/SOURCES.md` and the map's Evidence page).

| # | File to upload | Version / date | Why the agent needs it |
|---|---|---|---|
| 1 | Problem brief: `ProjectCheckpoint.pdf` (replace with the revised brief when ready) | Nov 16, 2026 | The challenge, problem statement and five-lens audit the agent must build on and challenge. |
| 2 | `agent_sources/01_ont_company_strategy.md` | Nov 4 | ONT's own segments, revenue mix and priorities, so the beachhead is tested against what ONT says it will fund. |
| 3 | `agent_sources/02_ont_whole_product.md` | Nov 4 | What ONT, partners or nobody provides for each segment: the whole-product gaps. |
| 4 | `agent_sources/03_alternatives.md` | Nov 4 | The alternatives each segment compares ONT against (Illumina, PacBio, mail-in, Sanger, EM-seq, Roche). |
| 5 | `agent_sources/04_segment_evidence.md` | Nov 4 | Customer voice and adoption barriers per segment. |
| 6 | `agent_sources/05_crossing_the_chasm_framework.md` | Nov 4 | Moore's beachhead checklist and showstopper logic as a decision method. |
| 7 | `agent_sources/06_market_scans_digest.md` | Nov 18 | What changed after Nov 4: core responses to the Sanger decline, the price to beat, competitor moves, ONT's stated priority, the funding climate. |
| 8 | `agent_sources/07_service_providers.md` | Nov 18 | Nanopore service providers as ONT's won customer, its channel and a rival to cores; ONT's provider directory. |
| 8b | `agent_sources/08_customer_evidence.md` | Nov 20 | Published customer voice (core directors, provider users, papers) by segment and criterion; not our interview. |
| 8c | `agent_sources/source_register.md` | Nov 20 | What each numbered source actually says and how well it was checked, so the agent can weigh claims. |
| 9 | Beachhead map data: `strategy_data.json`, exported from `V070/assets/strategy.js` using the builder on main | Nov 20 | Preserves V069's scores, notes, gaps and research sources R1–R97; R98–R100 are additional interface/film context, not score evidence. Scores are judgments. The interactive HTML is for people, not the agent. |
| 10 | Latest scan file(s): `research_scans/YYYY-MM-DD.md` (the newest 1–2) | daily to Dec 8 | Fresh findings not yet in the digest. |
| 11 | `final_package/interview_transcript_anonymized.md` | **not yet conducted** | Firsthand evidence on who approves purchases and what keeps users in-house; the only source for the buyer question. |

## Considered and excluded (useful at the open house: "what did your builders tell you to ignore?")

| Material | Why excluded |
|---|---|
| Course journals and weekly notes (`Documents/`) | Course learning, not company evidence; the frameworks the agent needs are in file 05 and the instructions. |
| Earlier map versions V001–V065 | Superseded; only the latest version reflects current judgments. |
| `research_scans/CANDIDATE_UPDATES.md` | Proposals about the map, not evidence; it would confuse proposals with findings. |
| Unverified sub-$15 plasmid price listings (Quintara, GenScript ≤5 kb, Bakar Labs) | Third-party listings not confirmed on vendor sites. |
| Clinical diagnosis and GMP lot-release material | Out of scope for this research-use decision. |
| Advertising, naming or other creative material | Out of scope for the assignment. |

The agent's own "ignore" rules are in the instructions (section 2) and the map's `STRATEGY.ignored` list.
