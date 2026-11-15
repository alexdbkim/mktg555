# HTML Revision Masterplan - November 14, 2026

**Status: ideas for selection, not an approved implementation plan.**

**Goal:** Make `beachhead_map.html` more interactive, appealing, and informative while helping a visitor understand and challenge our ONT beachhead decision. No HTML changes are included in this planning revision.

**How to choose:** Check the ideas you want, or refer to their IDs. A checked box means **selected**, not completed. F01-F06 are recommended foundations for a trustworthy final page; the remaining ideas are optional presentation choices. Select a small first release rather than everything.

## 1. The assignment and the decision we are supporting

Our marketing question is: **Which research-use pragmatist segment should Oxford Nanopore win first, and what minimum whole product would make switching worthwhile?**

The November 14 checkpoint compares institutional sequencing cores with recurring plasmid/long-read demand, research-stage biopharma construct/vector verification teams, and epigenetics teams needing native or phased methylation information. Small laboratories doing routine plasmid checks are a counterexample: buying a sequencing result can be more sensible than owning a sequencer.

**Core facilities are a working hypothesis, not the predetermined winner.** The page must explain why they would win, why the strongest alternative would not, and what evidence could reverse the choice. Clinical diagnosis and regulated GMP lot release are outside the current scope.

The assignment requires **one shared no-code strategy agent**, research beyond supplied files, cited evidence, a permission-based recorded/transcribed/anonymized real conversation, refinement, and a saved final agent output. The HTML is our chosen output format, **not a replacement for the agent**.

| Assignment requirement | Implication for the revision |
|---|---|
| Insight: 15 points | Apply Drucker, Levitt, Moore, Christensen, and Ries/Trout to the decision; do not merely display their names. |
| Strategy: 15 points | Make a specific, evidence-backed choice, explain the alternatives, and identify an actionable first step. |
| Testing/refinement: 10 points | Preserve actual pre-/post-interview reasoning and show what the team challenged or changed. |
| Nov 16, noon checkpoint | The problem brief and draft instructions take priority over interface work. HTML polish is not required for this checkpoint. |
| Dec 7, noon final package | Submit one PDF plus one link, with interactive output separately as HTML, not a screenshot. |
| Dec 9 open house | Visitors use the agent; the page should help them inspect its strategy without a presentation or coaching. |

The PDF still needs all eight package components: revised brief, agent instructions/settings/link, training-material register and transcript, evidence note, five selected exchanges, final output, two individual 250-300-word reflections, and AI usage statement. Putting selected material on the page does not replace these requirements. Course timezone must be confirmed in Canvas.

**Design around the three actual visitor questions:**

1. Why this recommendation and not the obvious alternative?
2. What evidence is this based on, and what did your builders tell you to ignore?
3. What would you do first, and why that?

## 2. What the existing page already does

Keep the useful foundation: a single-file HTML, one `STRATEGY` content object, light/dark system styling, selectable bowling pins, segment details, eight weighted criteria, showstopper screening, positioning statements, ranking, first move, reversal conditions, and a source list. The SVG pins already support Enter/Space.

The page is not missing interactivity altogether. Its main opportunity is to make interactions explain the decision rather than simply rearrange scores.

| Current observation | Why it matters | Relevant ideas |
|---|---|---|
| Placeholder scores produce cores 3.35, biopharma 3.23, epigenetics 2.54; small labs are screened out. | These are illustrative judgments, not measured market attractiveness or validated findings. | F01-F03 |
| The recommendation generalizes that cores are already replacing Sanger and rejects biopharma partly on QA/GMP gaps. | The checkpoint is more careful: one core example is not prevalence, and regulated lot-release barriers cannot automatically disqualify research-stage biopharma. | F01 |
| Scores are tagged assumptions, but buyer roles, gaps, positioning, and early-market labels can read as facts. | Uncertainty needs to travel with every important claim, not only score cells. | F02 |
| Source links point to five local research notes, not individual supporting claims. | The evidence is hard to inspect and those files will not accompany a standalone HTML automatically. | F02, F06, I07 |
| Ranking changes but the call and first move stay fixed. | This is acceptable only if baseline strategy and visitor scenario are visibly distinguished. | F03, I05 |
| All eight weights can be zero; the banner still says the recommendation holds. | An undefined preference model appears to validate a winner. This was reproduced in the browser. | F03 |
| Reset restores weights but leaves the showstopper toggle unchanged. | The label currently says weights; keep that meaning explicit or add a separate full-scenario reset. | F03 |
| Graph arrows join rank positions, not the segment's actual `unlocks` relationships. | A ranking order is being drawn as if it were a market-entry sequence. | I06 |
| Detail panels are long; criterion explanations are mainly hover titles. Ranking rows are mouse-clickable only. | Visitors must work too hard to scan, learn, and operate the page. | F05, V02, V03 |
| No interview transcript or actual agent-run trail was found in the project files. | Future evidence views must show an honest empty state, not invented quotes or refinement. | I08, D03 |

## 3. Selectable task and idea list

**Priority:** P0 = integrity/reliability foundation; P1 = strongest improvement; P2 = useful optional extension.

**Effort:** S = localized content/UI work; M = a component plus coordinated data/rendering changes; L = substantial data, comparison, or calculation work. These are relative implementation sizes, not time commitments; research and interview work are additional.

### Foundations: make the result trustworthy

- [ ] **F01 - Align the page with the approved direction and current checkpoint.** **P0 / S**
  Replace overstated placeholder narrative with conditional, research-use claims. Narrow each segment by job and buying situation. Label early-market groups as historical examples rather than universally "already won." Keep the small-lab counterexample visible without implying ONT must sell every lab an instrument.
  **Done when:** all recommendations, roles, exclusions, and follow-on markets agree with the current scope; cores remain a hypothesis; no fabricated result is presented as final.

- [ ] **F02 - Put evidence and uncertainty beside each material claim.** **P0 / M**
  Separate source type (vendor, independent, customer account), verification status (checked, snippet-only, stale, conflicting, unverified), and our interpretation (inference/proposal). Scores always remain judgments tagged `assumption`, even when evidence supports them. Add claim-level source IDs, dates, and limitations to roles, gaps, comparisons, positioning, and recommendations.
  **Done when:** a reader can trace a claim to its basis; "not found" is not rendered as "does not exist"; one interview or case study is not represented as market-wide proof. Vendor claims remain usable as claims, not automatically discarded or treated as independent validation.

- [ ] **F03 - Make scoring honest at the boundaries.** **P0 / M**
  Handle all-zero weights, ties, missing scores, incomplete critical evidence, and no surviving candidates explicitly. Unknown is not zero, neutral, or a free pass. Distinguish "fails a gate" from "not yet assessed." Identify the 1-5 scale, weights, and elimination floor as project conventions informed by Moore, not empirical laws or exact rules verified from the assigned book.
  **Done when:** zero weights say "no ranking"; ties do not declare an arbitrary sole winner; missing critical evidence blocks a firm recommendation; gate-off mode is labeled a diagnostic comparison. Baseline recommendation and scenario leader are distinct, and reset behavior is explicit.

- [ ] **F04 - Agree a stable content contract before adding features.** **P0 / M**
  Preserve one data object and data-only agent updates. Map selected features to the smallest necessary additions, such as evidence references, nullable scores, action owners, or version metadata. Freeze the revised structure before collecting comparable agent runs; validate required fields, references, and score ranges with visible errors.
  **Done when:** selected features can be populated without rewriting rendering code; invalid/missing data is surfaced rather than silently repaired; the old template is retained as a baseline. Any approved schema change is reflected in draft agent instructions and template documentation together.
  **Dependency:** select the desired feature set first. Do not change the existing checkpoint's "same structure" instruction silently.

- [ ] **F05 - Make every interaction usable without a mouse.** **P0 / M**
  Use proper buttons for ranking selection, visible focus, readable click/tap explanations, meaningful selected states, and restrained change announcements. Keep text labels alongside status colors; check contrast, zoom, touch targets, and small-screen reading order.
  **Done when:** a keyboard-only visitor can select, compare, adjust, inspect evidence, and reset; controls remain usable at 200% zoom and about 375px width. Preserve existing keyboard support on pins.

- [ ] **F06 - Make the submitted HTML self-contained and readable offline.** **P0 / M**
  Embed the evidence metadata and explanatory content needed to understand the recommendation. Keep original external URLs for optional online verification, but do not require local Markdown files, remote fonts, libraries, or a server to render the strategy. Add a readable print layout and a useful JavaScript-disabled notice.
  **Done when:** the HTML works when copied alone into an empty folder and opened offline; sources retain titles/dates/limitations without network access; printed strategy includes essential reasoning and references. The online agent link remains a separate dependency.

### Interactive and informative improvements

- [ ] **I01 - Add a "decision in 30 seconds" overview.** **P1 / S**
  Show the problem, provisional first segment, strongest alternative, main switching barrier, and next validation action in five short blocks. Add a brief "ONT in plain English" explanation linking long reads/native modification detection to customer jobs, not a technical product pitch.
  **Done when:** a visitor unfamiliar with sequencing can explain the decision and its main uncertainty without opening a detail panel. **Depends on:** F01-F02.

- [ ] **I02 - Compare two segments side by side.** **P1 / M**
  Let visitors choose any two candidates, with the proposed beachhead and strongest challenger as the default. Align job, buying trigger, buyer, alternative, whole-product gaps, costs/unknowns, supporting evidence, and reasons not to choose each. Include the small-lab counterexample.
  **Done when:** "why this and not that?" is answerable without remembering two long panels. Highlight decisive differences, not just total scores. **Depends on:** F02-F04.

- [ ] **I03 - Show the buyer's path from pain to purchase.** **P1 / M**
  Expand a segment into trigger -> current workaround -> evaluation -> technical approval -> budget approval -> routine use. Clicking a step shows the barrier, role, evidence needed, and current uncertainty.
  **Done when:** users, technical evaluators, economic buyers, and blockers are distinguishable; inferred approval chains are visibly unverified. **Depends on:** F02-F04; populate verified roles after research/interview.

- [ ] **I04 - Turn whole-product gaps into an ownership map.** **P1 / M**
  Use clickable rows/cards for sample intake, preparation, sequencing, compute, analysis, reporting, integration, training, and support as applicable. Show owner: ONT, named partner, customer, or unresolved; separate available capability from an integrated, buyer-ready workflow.
  **Done when:** visitors can see the minimum missing pieces and who must supply them. Include a compact Levitt view of generic/expected/augmented/potential value without equating those levels with ownership. **Depends on:** F02-F04.

- [ ] **I05 - Give the weight sliders understandable scenarios.** **P1 / M**
  Add transparent presets such as "buying authority matters most," "implementation readiness matters most," and "adjacent-market leverage matters most." Show exactly which weights change and explain which criteria drive a ranking flip. Offer baseline/scenario comparison and a full reset.
  **Done when:** visitors can distinguish a preference change from new evidence; a stable ranking is never called a probability of success. A scenario does not overwrite the saved recommendation or silently invent a new action plan. **Depends on:** F03-F04.

- [ ] **I06 - Make bowling-alley arrows explain actual expansion logic.** **P1 / M**
  Keep ranking and market-entry sequence separate. Connect only proposed, explicitly defined adjacent opportunities; click an edge to see the reusable capability or reference relationship, required additional work, and evidence.
  **Done when:** reweighting cannot invent a causal pathway. Check leverage labels against the framework: same segment/new application versus same application/new segment. Treat channel access as distinct when neither label fits. Out-of-scope opportunities stay outside the active plan. **Depends on:** F01-F04.

- [ ] **I07 - Add a searchable evidence explorer.** **P1 / M**
  Click a citation to open its title, original URL, date, source type, verification status, supported claim, and limitation. Filter by segment, criterion, source type, or unresolved evidence. Show useful counterevidence beside support.
  **Done when:** a visitor can inspect a claim and return to the same context; multiple notes repeating one source are not counted as independent confirmation. Essential content stays embedded for offline use. **Depends on:** F02, F04, F06.

- [ ] **I08 - Show what changed after the interview.** **P1 / L**
  Compare saved pre-interview and post-interview runs: recommendation, buyer assumptions, scores, whole-product needs, positioning, and first action. Link each change to an anonymized excerpt or source, with the team's interpretation.
  **Done when:** real evidence-driven changes are distinguishable from changed prompts, weights, or instructions. "Unchanged, with stronger/weaker support" is valid; a ranking reversal is not required. Show "interview pending" until actual material exists. **Depends on:** F02, F04 and saved runs plus the permission-based anonymized transcript.

- [ ] **I09 - Replace the paragraph-only first move with an action card.** **P1 / S-M**
  Show the decision to validate, responsible role, first activity, evidence to collect, proposed success/stop conditions, and what happens next. Distinguish the assignment's minimum one conversation from an optional strategy proposal to interview three to five directors.
  **Done when:** the first action is feasible, tied to a consequential uncertainty, and not presented as already performed. Any target/sample size is labeled proposed. **Depends on:** F01-F02, F04.

- [ ] **I10 - Explain the five frameworks exactly where they affect the decision.** **P1 / M**
  Add short expandable explanations: Drucker connects process need to urgency; Levitt explains the complete offer; Moore explains gates and focus; Christensen qualifies novelty versus disruption; Ries/Trout tests the proposed position against alternatives.
  **Done when:** each explanation points to an actual decision, evidence, or unresolved question. Include a small glossary for beachhead, whole product, pragmatist, core facility, plasmid, and methylation; avoid a separate textbook wall. **Depends on:** F01-F02.

### Visual and navigation choices

- [ ] **V01 - Establish one coherent visual direction.** **P1 / S-M**
  Choose one: **A. Research editorial (recommended)** - restrained teal, warm neutral surfaces, strong typography; **B. UW academic** - purple/gold accents inspired by the Week 2 preference, without implying official endorsement; **C. Decision dashboard** - compact neutral layout with emphasis on aligned comparisons.
  **Done when:** one palette, spacing scale, heading hierarchy, and consistent status vocabulary unify the page; color communicates state rather than decorating every card. Keep light/dark readability. **Dependency:** choose A, B, or C; none is selected yet.

- [ ] **V02 - Use progressive disclosure instead of long default panels.** **P1 / M**
  Show a concise segment summary first, then expandable "Buyer," "Evidence," "Whole product," and "Positioning" sections. Keep the recommendation and its largest caveat visible. Use comfortable line lengths and spacing rather than shrinking text to fit more material.
  **Done when:** the default page is scannable, all substantive content remains reachable, and print can include expanded detail. **Depends on:** F05; coordinate with I02/I04 if selected.

- [ ] **V03 - Organize navigation around the open-house questions.** **P1 / S-M**
  Add section links such as "Why this segment?", "Show the evidence", and "What happens first?" Provide an optional short guided path, not a mandatory tour. On small screens, bring selected details into view without losing the visitor's place.
  **Done when:** every navigation action leads to a real answer; anchors, back navigation, focus, and selection remain predictable. **Depends on:** F05 and the selected answer sections.

- [ ] **V04 - Add restrained interaction feedback.** **P2 / S**
  Use subtle selection highlights and brief ranking-change transitions; visually connect a selected criterion to its explanation. Honor reduced-motion preferences.
  **Done when:** feedback makes changes easier to follow without moving a focused target, creating distracting loops, or making evidence look like a game. **Depends on:** F05 and a stable layout.

### Larger optional additions: choose only if they serve the decision

- [ ] **D01 - Add a buy-versus-outsource economics scenario.** **P2 / L**
  Explore recurring volume, batch utilization, consumables, labor, compute, support, capital allocation, repeat work, and service/shipping costs over a common period. Compare equivalent usable outputs, not one Sanger read against a complete plasmid result.
  **Done when:** units, dates, assumptions, and excluded costs are explicit; missing inputs prevent a definitive break-even result; estimates/ranges remain labeled. Do not prefill unverified prices or manufacture ROI. **Depends on:** F02-F04 and researched cost inputs. Defer if those inputs are unavailable.

- [ ] **D02 - Save and reload visitor scenarios.** **P2 / M**
  Export weights, gate state, selected comparison, and strategy version as a small downloadable scenario; import with validation. Keep the baseline untouched and make reset obvious. Do not rely on browser storage for persistence.
  **Done when:** an exported scenario recreates the same state against the matching strategy version, incompatible files fail clearly, and nothing is uploaded. **Depends on:** F03-F04 and I05.

- [ ] **D03 - Add a compact five-exchange learning trail.** **P2 / M**
  Display the actual five selected agent exchanges as prompt -> relevant answer -> team critique -> change. Link the interview pair to I08 if selected. Keep the full required materials in the final package.
  **Done when:** it shows human judgment and genuine refinement, not five fabricated demonstration conversations or a full chat dump. **Depends on:** F02, F04 and real saved exchanges.

- [ ] **D04 - Add a clear handoff to the real agent.** **P2 / S**
  Include a verified agent link and copyable versions of the three visitor questions. Explain that the HTML displays a saved strategy while the shared no-code agent answers new questions.
  **Done when:** visitor access is checked; absent/unavailable links have an honest state; no fake embedded chat, exposed API key, or new custom agent backend is introduced. **Dependency:** the actual shared agent and permitted visitor access must exist.

## 4. Suggested selections, not commitments

| Route | Select | Best use |
|---|---|---|
| **Focused first release - recommended** | F01-F06, I01, I02, I09, V01, V02 | A clearer decision, comparison, evidence basis, and next action without rebuilding the entire experience. |
| **More interactive decision exploration** | First release + I04, I05, I06, I07, V03 | Visitors inspect the offer, challenge priorities, trace sources, and understand expansion logic. |
| **Refinement showcase** | First release + I08, I10, D03, D04 | Emphasize course reasoning, real interview learning, and the working agent. Requires actual runs and access. |

These routes overlap and are not cumulative obligations. Add D01 only if economics is decisive and sufficiently evidenced. D02 and V04 are lower priority than research, the interview, and a defensible recommendation.

**Not recommended:** a decorative 3D bowling game, stock laboratory imagery, autoplay tours, ad-style hero copy, a made-up certainty gauge, unnecessary live APIs, or embedding every course document into the page. A visually polished false precision problem is worse than a modest, honest strategy page.

## 5. Implementation order after selection

1. **Agree scope and design:** choose IDs and visual direction; retain the current HTML baseline. Record any change to the output contract before altering agent instructions.
2. **Repair content integrity:** reconcile scope, evidence labels, missing data, scoring boundaries, and citations. These determine what the UI may honestly claim.
3. **Build the smallest useful page:** overview, comparison, selected details, and first action; apply accessibility and standalone-file requirements throughout.
4. **Add only selected deeper interactions:** connect scenarios, sources, whole-product ownership, and real adjacency without creating parallel/conflicting strategy states.
5. **Populate from the actual agent:** save a pre-interview run, supply the permission-based anonymized transcript, rerun the same decision prompt, inspect what changed, then refine. Keep instructions/source/model/run metadata so changes can be interpreted.
6. **Finalize and review:** save the refined agent's actual final output; distinguish later team annotations from that output; conduct stranger-use and submission checks before Dec 7.

**Future acceptance checklist:** one copied HTML works offline; mouse/keyboard/touch paths work; the three open-house questions have visible answers; every consequential claim has a basis or uncertainty label; no placeholder is disguised as final; zero weights/ties/unknowns/no-survivor states are explicit; scenario reset restores the intended state; any before/after view uses comparable real runs; original citations remain traceable; no identifying interview details leak into the page.

No framework migration or new dependency is assumed. Prefer the existing plain HTML/CSS/JavaScript unless a selected feature genuinely requires otherwise.

## 6. Document review and source precedence

This plan is based on the project's **26 Markdown documents, two HTML files, ten PDFs, and four DOCX files**. The review covered text and version differences, plus the rendered beachhead page and its existing interactions. Embedded journal photos/memes are historical illustrations, not new ONT evidence. The two assignment PDF copies are byte-identical; PDF/DOCX comparisons confirmed which texts duplicate or differ from Markdown.

**Precedence:** original assignment PDF for requirements; November 14 checkpoint for the current scoped problem and instructions; November 4 decision record for approved direction; source notes for research leads; older plans/journals for background, not settled market facts.

| Reviewed material | What it contributes / how it is used |
|---|---|
| `README.md`; `Precis.md`; `context_mds\2026-11-04_precis-and-output-format.md` | Project overview, submitted-direction record, and HTML/template rationale. The precis file still says draft, while the later decision record reports approval; approval is attributed to that record, not independently verified here. |
| `ProjectCheckpoint.md`, `.pdf`, `.docx` | Current problem, five-lens audit, evidence boundaries, research-use restrictions, and full draft instructions. |
| `ProjectPlan.md`; `ProjectSuggestion.md` | Responsibilities, interview/testing/package structure, and historical Ansa/Bambu/ONT alternatives. The Ansa recommendation predates ONT selection and is not the current task. |
| Root assignment PDF; `Documents\alex\W6\MKTG555_Final_Project_Marketing_Agents_Final.md` and `.pdf` | Authoritative assignment, deadlines, grading, open-house questions, and deliverables. |
| `Documents\WeeklyTopic.md` | Course synthesis, cross-week lessons, version index, and explicit missing readings. |
| `Documents\alex\W2\Journal W2.md` and `.html` | Levitt, differentiation, visible proof of intangible value; the HTML has a distinct XBOX Data reflection and guided navigation. The earlier UW-theme preference is a design option, not a new mandate. |
| `Documents\alex\W3\Journal W3.md`, `.pdf`, `.docx` | Bambu adoption experience: useful outcome, peer references, and ecosystem matter more than technical novelty. Study-guide material and firsthand input are distinct. |
| `Documents\alex\W4\Journal W4.md`, `Journal W4 revised.md`, `.pdf`, `.docx` | Innovation classification and small learning experiments. Revised product distinctions supersede older conflicting journal claims. |
| `Documents\alex\W5\w5-assignment.md`, `w5-context.md`, `w5-journal.md`, `w5-suggestion.md`; `Journal W5.pdf`, `.docx` | Positioning, meaningful alternatives, reasons to believe, and customer assumptions. Original PDF/Word contain wording/visual-appendix differences. Journal creative examples do not authorize creative deliverables for this assignment. |
| `Documents\journal_entries\ENTRE 555 Week 2.md` through `Week 5.md`, and their four PDFs | Jayson's Costco, ONT/Roche, Illumina/ONT, and IDT/Twist/Ansa analyses. Research familiarity and buyer habit inform questions, but do not replace a new interview. |
| `agent_sources\README.md`; `01_ont_company_strategy.md` | Source register and ONT's stated priorities/constraints; company claims do not establish the selected niche's demand. |
| `agent_sources\02_ont_whole_product.md`; `03_alternatives.md` | Capabilities, partners, costs, and competing workflows, including services that both use ONT and compete with in-house ownership. |
| `agent_sources\04_segment_evidence.md`; `05_crossing_the_chasm_framework.md` | Buyer-evidence gaps, interview leads, screening, and expansion logic; exact Moore thresholds and some framework details remain secondary-source interpretations. |
| `beachhead_map.html` | Actual current data shape, rendering, controls, placeholders, and limitations recorded in Section 2. |

**Important reconciliation:** the source-pack README and the final framework note still describe older missing criteria/showstopper functionality and an older biopharma-first mockup. The current HTML already has eight criteria, gates, positioning output, and a core-first placeholder. Do not spend revision effort implementing features that are already present. The November 4 decision record also predates the now-existing checkpoint.

**Still unresolved:** Week 1 materials, the agent field guide, full assigned reading excerpts, actual purchase-approval evidence, interview material, and real agent tests are not supplied here. Research notes include stale, conflicting, inaccessible, and snippet-only sources. This review did not independently reverify their external market claims; doing so is a content prerequisite, not a completed result.

## 7. AI-use record for this planning artifact

GitHub Copilot assisted with local-document review, text/version comparison, inspection of the current HTML, and this proposed task list. It did not conduct an interview, produce a validated market recommendation, or revamp the HTML in this revision.

Preserve these exact user prompts for the eventual AI usage statement:

> my goal is making the html page more interactive, appealing and informative for the problem statement we did. understand all the documents in the project first. understand fully on the assignment. create RevisionPlan-1114.md which will use as a masterplan before revamping the html

> like list ideas of improvements so that I can choose

> basically create task/idea list
