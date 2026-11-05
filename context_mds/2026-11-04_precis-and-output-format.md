# Session summary: precis, company choice, and final-output format

**Dates:** November 3-4, 2026
**Purpose of this file:** let a future agent pick up where this conversation left off. Read this first, then the files linked below.

## Where the project stands

- **Company:** Oxford Nanopore Technologies (ONT), nanopore DNA sequencing, research use only.
- **Challenge:** "crossing the chasm" (Moore), brought as our own challenge. It combines two of the brief's six options: targeting/segmentation and removing adoption barriers. The question: *which pragmatist segment should ONT win first, and what whole product does that segment need before it switches?*
- **Precis:** submitted and **approved** by the instructor. Final text is in [Precis.md](../Precis.md) (197 words).
- **Next deadline:** Nov 16, noon checkpoint: problem brief (five-lens audit, 100-150 words per lens, plus a 150-250-word problem statement), the challenge named at the top, and a first draft of agent instructions. Nothing for the checkpoint has been drafted yet.

## Key decisions and why

1. **ONT over Roche SBX.** Both are DNA sequencing. ONT has won its early market (long-read researchers, field/outbreak sequencing) but not the pragmatists, so the chasm is a live decision. Roche's AXELIOS 1 launched in June 2026 and is still pre-chasm. Roche and Illumina remain *alternatives* in the analysis. Source of this reasoning: the Week 3 journal ([Documents/journal_entries/ENTRE 555 Week 3.md](../Documents/journal_entries/ENTRE%20555%20Week%203.md)).
2. **Broadened from plasmid verification to a beachhead choice.** The earlier ONT drafts in `Step 1. Precis/` and `Step 2. Strategy Audit/` were scoped to MinION plasmid verification. That is now one candidate segment, not the whole project. The existing ONT audit is reusable but must be rewritten for the beachhead framing.
3. **Clinical/diagnostic markets are out of scope** (regulatory strategy too big for five weeks). ONT itself calls clinical and biopharma its highest-value opportunities, so this boundary should be stated and defended in the audit.
4. **Precis tone:** personable, first-person plural, **no team-member names** in submitted text ("one of us uses them in research").
5. **Candidate beachhead segments (hypotheses, not findings):** sequencing core facilities; biopharma teams verifying plasmids and viral vectors; methylation/epigenetics labs; small labs doing routine plasmid checks (likely a weak pin because mail-in services already serve them). Early-market groups already won: long-read genomics researchers, field/outbreak sequencing.

## Final-output format (agreed direction)

A plain text memo was judged too dull. The direction is an **interactive HTML "beachhead map"** (the brief allows an interactive final output submitted as an HTML file). A working mockup with **placeholder data** is at [beachhead_map.html](../beachhead_map.html).

What the mockup does:
- **Chasm + bowling alley diagram:** early-market pins on the left, the chasm, then candidate segments racked as bowling pins (head pin = top score). Moore's bowling-alley idea is the interface.
- **Click a pin** to see the segment's job, who uses/buys/approves, current alternative, 1-5 scores per criterion with a note, a **fact/assumption tag** per score, whole-product gaps (ONT has / partner / missing), and which segments it would unlock next.
- **Weight sliders** to stress-test the call; a banner says whether the recommendation holds or flips. This answers the open-house question "why this and not the obvious alternative?"
- **First move + what would change our minds**, **what we told the agent to ignore**, and an **evidence ledger** (sources with dates). These answer the other two open-house questions.
- Criteria: compelling reason to buy, weakness of the current alternative, whole-product readiness, reachability and references, word of mouth inside the segment, leverage into the next pins.

**Design rule:** all strategy content lives in one `STRATEGY` JavaScript object at the top of the file; the rendering code below it never changes. The plan is for the agent's instructions to require it to output a filled `STRATEGY` object (or the full HTML) in the same shape every run, so before/after comparisons for the process trail stay like-for-like. A "fact" tag must cite a source id; anything else is an "assumption".

**Caveat to keep in mind:** the grade rewards strategy and evidence, not visuals. Every placeholder score and note in the mockup is invented for layout and must be replaced by researched evidence and the interview.

## How the agent works (explained to the team; no code needed)

The brief requires a **no-code** agent. In a Claude Project (or ChatGPT/Gemini equivalent) "building the agent" means filling in three things:

1. **Instructions box:** plain-English description of the agent's job, course frameworks to use, what to push back on, evidence rules, and the exact output. This is the most heavily graded part; a first draft is due Nov 16.
2. **Files:** uploaded source material (five-lens audit, ONT pages, competitor info, research notes, later the anonymized interview transcript).
3. **Chat with web search on:** the team asks questions; the agent also finds and cites its own sources.

Both partners share the same project.

**How the beachhead map fits:** the HTML is a fill-in template, not something the agent builds from scratch.
- **Option A (start here):** upload `beachhead_map.html` as a project file; the instructions say the final output is a filled-in copy. Claude renders HTML in chat, so the map can be viewed and downloaded directly.
- **Option B (fallback if the agent drifts from the template):** the agent outputs only the `STRATEGY` data block as text; the team pastes it into the HTML file.

**Project flow:** (1) pre-interview run produces map v1, saved; (2) real interview, transcript uploaded; (3) post-interview run produces map v2; the differences are the before/after evidence for the process trail; (4) at the open house visitors chat with the agent and ask the three standard questions, while the map is the submitted strategy.

**The team's real work:** writing good instructions, choosing useful files, doing the interview, and judging whether the agent's answers hold up. The page only makes the result legible.

## Research source pack

Research for the agent's training files lives in [agent_sources/](../agent_sources/). See its README for the source register (each source with a one-line reason, as final-package item 3 requires).

Four files (79 sources) were produced on 2026-11-04 by research subagents and reviewed for sourcing: ONT company strategy, ONT whole product, alternatives, and segment/customer evidence. Not yet human-verified. Early convergence (hypotheses):
- Small labs doing plasmid checks already switched to mail-in services that run ONT, so those services are a channel, not a beachhead.
- Sequencing core facilities look like the strongest research-use head pin, and ONT's own H1 2026 deck names cores and genome centres. Risks: grant-funding pressure, and Illumina adding methylation/long-range products to NovaSeq X.
- Biopharma plasmid/AAV QC is a bigger prize but likely a later pin (confidentiality blocks peer references; GMP documentation unverified).
- Methylation is a differentiator, not a beachhead (EM-seq is a cheaper incumbent).
- Biggest gap: who approves sequencing purchases. The interview should cover it; suggested questions are in `04_segment_evidence.md`.

The map's placeholder call (biopharma first) is just layout data and now conflicts with the research; the agent should make the real call.

A fifth file, `05_crossing_the_chasm_framework.md` (13 sources, including two of Moore's own slide decks), turns Moore into a decision method: the nine-point beachhead checklist, showstopper screening, next-pin types (word-of-mouth vs whole-product leverage), buyer roles for life-science tools, critiques, and 10 pushback rules ready for the agent's instructions. It found the map's scoring only partly matched Moore.

**Map revised on 2026-11-04 to follow Moore's checklist:**
- **Eight scored criteria:** target customer, compelling reason to buy, whole product, competition (these four are flagged as showstoppers, per book summaries), plus partners and allies, distribution, pricing, and next target customer.
- **Positioning** is now an output, not a score: each segment shows a filled Moore positioning statement ("For ... who ..., unlike ...").
- **Showstopper rule:** any showstopper score at or below `showstopperFloor` (1) eliminates the segment. Eliminated pins drop into a "knocked out" gutter, and a toggle lets viewers compare against a plain weighted average.
- **Roles** are Moore's end user, technical buyer, and economic buyer. Next pins name their leverage type (word of mouth vs whole product).
- **Placeholder data** now loosely reflects the research: core facilities are the head pin (3.35), biopharma second (3.23), methylation third, and small labs are knocked out on compelling reason to buy and competition. Still placeholder: all scores are tagged "assumption" and unverified.

The team asked not to start drafting checkpoint files yet.

## Suggested next steps (not yet started)

1. Pick the platform with the partner: a shared Claude Project is recommended (web search on, image generation off).
2. Rewrite the five-lens audit for the beachhead framing, reusing [the ONT audit](../Step%202.%20Strategy%20Audit/Oxford%20Nanopore%20Technologies.md).
3. Write the 150-250-word problem statement.
4. Draft agent instructions covering the brief's four required parts (challenge in our words; what to push back on; context and evidence rules; exact outputs and what a weak answer looks like). Pushback ideas: segments defined only by title/demographics; declaring the chasm crossed from press, funding, or unit sales; vendor claims treated as proof.
5. Start interview outreach: a core-facility manager or biopharma scientist who recently decided how their lab sequences DNA, ideally outside the team's own lab. Calendar slot: Nov 18-25.
6. Build a starter source pack: ONT product/application pages, Illumina equivalents, a sequencing service (e.g. Plasmidsaurus), ONT's annual report for stated customer priorities, researcher forum threads.

## Key reference files

- Assignment brief: [Documents/alex/W6/MKTG555_Final_Project_Marketing_Agents_Final.md](../Documents/alex/W6/MKTG555_Final_Project_Marketing_Agents_Final.md)
- Course framework synthesis: [Documents/WeeklyTopic.md](../Documents/WeeklyTopic.md)
- Work plan and responsibilities: [ProjectPlan.md](../ProjectPlan.md) (still describes Ansa as the lead option; it predates the ONT decision and needs updating)
- Earlier option analysis: [ProjectSuggestion.md](../ProjectSuggestion.md) (same caveat)
