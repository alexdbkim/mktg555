# V063 review: critique and where to go next

**Written:** November 14, 2026 (late), after building V062 and V063 in one session.
**For:** whoever iterates next. This replaces `V061/FEEDBACK.md` as the current to-do list. Items from it that are now fixed are listed at the end.

## What changed since V061

**V062: "Has ONT already crossed the chasm? It depends on the application."**
- **The question:** the team asked whether ONT has already crossed the chasm. V062 answers it by application instead of for the company as a whole.
- **Beachhead page:** a new **By application** tab on the adoption chart places nine applications at their verdict: crossed, in the chasm, early market or not established.
- **Table:** below the chart, a table scores each application against five Moore markers: routine use, whole product, peer references, niche leader and ONT owns customer. Each row opens evidence for and against.
- **Data:** all of this is in `STRATEGY.applications`, sourced from ONT's FY2025 and H1 2026 results (read in full), an Africa scoping review, the APHL public-health lab survey, WHO TB guidance and others (R29–R44).
- **Primary-source corrections to V061's scan data:**
  - PacBio: over 90% of Q3 Vega shipments went to new customers, not about 60%.
  - UC Davis: it was a different facility, closed in June 2023.
  - NC State: it sent users to Sanger vendors, not nanopore.
  - Guelph's commercial price is $25. Added Eurofins size tiers, GENEWIZ and ONT list prices (R27, R28).
  - R11 and R18 now cite the actual paper and the 8-K.
  - All corrections are logged in `research_scans/CANDIDATE_UPDATES.md`.
- **Recommendation reframed:** ONT has crossed only where partners package the whole product, and research cores are the *next pin*. This matches ONT's own stated research target: genome centres, biobanks, core labs.
- **Bug fixed:** V062's table first caused horizontal overflow at 375px, because screen-reader-only labels escaped the scroll box. `.table-wrap{position:relative}` fixed it.

**V063: Levitt per segment and the V061 feedback fixes**
- Levitt layers (generic, expected, augmented, potential) now live in each segment's data with citations, and are concrete for cores. Example: expected = what mail-in already gives users, about $15–20 next day.
- The six-page nav scrolls instead of colliding below 1100px.
- The context ribbon states the evidence date.
- The decision card shows four citations plus "+N more sources", which opens the Evidence page filtered to that segment.
- The print brief includes the crossing verdicts, market signals and every numbered source.
- The single-file bundle no longer links to a missing attribution file.

## Biggest open problems, in priority order

### 1. Scores still don't match the evidence (team decision, unchanged since V061)
- `core.reason` is 3, `core.price` is 3 and `core.compete` is 2. The notes now argue lower on all three: NC State's exit sent users to Sanger vendors; mail-in sets a $15 floor below Guelph's $19.50; PacBio Vega is winning mostly new customers at a lower price.
- The by-application view *strengthens* the core-as-next-pin logic (ONT's own target list, existing plasmid services, lumpy project revenue to stabilize) while the scores weaken it.
- **Alex and Jayson need to reconcile this explicitly, ideally after the interview**, and write the rationale into the score notes.

### 2. The crossing verdicts are judgments; make sure the team agrees
- Nine verdicts and 45 marker ratings were set by Claude from a research agent's report.
- The most debatable calls:
  - Surveillance as "crossed": true in decentralized settings, but US public-health labs mostly run Illumina.
  - Population genomics as "in the chasm": its niche leader rating is unknown.
  - Microbiome as "early": the UK clinical metagenomics network is further along than that.
- Several marker cells are "partial", and the evidence for them is thin.

### 3. Many of the new sources are snippet-only
- R32 (Africa review), R33 (APHL survey) and R29–R31 (ONT results) were read in full.
- Read before relying on them: R34–R44 (Clear Labs, WHO TB, Deeplex, the UNSW/Monash core pages, the UK Biobank announcement, NIH CARD, NEJM, Lonza, 16S, eLife classroom, Addgene).
- Unverified claims kept *out* of the page:
  - The Stifel "47 to 15 end markets" claim.
  - All of Us, Our Future Health and 1000 Genomes long-read programmes.
  - ONT active-customer counts.

### 4. The channel decision still isn't carried through the site
- The call now ends with "ONT's real choice is whether to equip cores to compete with its own mail-in channel."
- But the Compare page, the First move stepper and the "what would overturn the call" cards still frame the decision as core vs. other segments.
- Consider:
  - A challenge card: "ONT should back mail-in services instead."
  - A First move step that tests the channel choice. For example, ask a core director what it would take to keep plasmid users from Plasmidsaurus.

### 5. The next-pin map is behind the new framing
- `STRATEGY.adjacencies` only has core→methylation and core→biopharma.
- The research suggests that cores lead next to:
  - methylation (same run, same consumable)
  - rare-disease research (which feeds into clinical)
  - microbial and AMR work
- Plasmid checks and outbreak surveillance should appear as pins ONT has *already knocked down* (via partners), feeding into cores. Update `adjacencies` and the "Next pins" drawing (`drawPins` uses hard-coded positions for the four segments).

### 6. Content still hard-coded in `focused.js`
`STAGES`, `PARTS` (whole-product components), the barrier questions, the First move stepper text and the challenge cards are still in code. `LAYERS` now falls back only when a segment has no `levitt` data. Moving the rest into `STRATEGY` would let the no-code agent update everything.

### 7. Smaller UI notes
- "Our call" on the decision card is now about 120 words: too long for a sidebar. Consider a two-sentence call with "Read the full reasoning" opening a dialog.
- On the By application chart, dot labels are numbers only; the names are in the chips below. At 375px the dots are small. The chips work as the touch targets.
- The chart's verdict bands are conceptual. The caption says so, but a visitor could still read dot position within a band as meaningful. Dots within a band are just spread evenly.
- `printBrief()` is untested on paper. The content is checked; the layout isn't.

### 8. Testing done for V062/V063
Checked in the app browser, single-file build:
- **Widths:** 1280px and 375px; every page measured for horizontal overflow (none after the fix).
- **By application:** chart selection, table row dialog, keyboard focus on chart buttons.
- **V063 changes:** Levitt layer text per segment, context ribbon, "+N more sources" filtering the Evidence page (40 records for cores), print-brief content (44 numbered sources plus the crossing table).
- **Console:** no errors.

Not done: 320px and 768px, reduced motion, deep links and back/forward with the new `app` state, and a full keyboard-only pass.

## Suggested V064 scope
1. Team reconciles scores (item 1) and the crossing verdicts (item 2). Record the rationale.
2. Carry the channel decision into Compare, First move and the challenge cards (item 4).
3. Update the next-pin map from the by-application research (item 5).
4. Read the snippet-only sources you rely on most (item 3), starting with R35 (WHO), R37 (core plasmid services) and R34 (Clear Labs).
5. Shorten "Our call" on the card (item 7).

## Not the HTML's job, still blocking the grade
- **The agent:** the no-code Claude/ChatGPT/Gemini project isn't built. The brief defines that as the agent; this page is the strategy output.
- **The interview:** the recorded, anonymized interview hasn't happened. Best fit: a core director or manager. Ask who approves purchases, and what it would take to keep plasmid users from mail-in services.
- **Before/after runs:** these need the agent and the interview first.

## How to rebuild
- `tools/bundle_single_html.py <folder> <folder>/beachhead_map_single.html` regenerates the single file for Canvas.
- One-shot data scripts (records only, **don't rerun**, they append text):
  - `tools/v061_apply_scan_20261114.py`
  - `tools/v062_source_corrections.py`
  - `tools/v062_applications.py`
  - `tools/v063_fixes.py`
- Daily scans keep landing in `research_scans/` through Dec 8. Check `CANDIDATE_UPDATES.md` for new items not yet applied.
- Preview by opening the single-file HTML in the app's browser pane; the multi-file folder needs a local server.

## Fixed from V061/FEEDBACK.md
- **Fixed:** "ONT's priorities may undercut the thesis". ONT's H1 2026 deck names core labs in its research target. The risk remains that the growth mix is shifting to applied markets; it's stated on the page.
- **Fixed:** R18 (AI summary) and R11 (news summary), now replaced with primary sources.
- **Fixed:** Levitt underused; layers are now per segment.
- **Fixed:** nav collision, context ribbon, citation overload, print brief, single-file attribution link, `marketSignals` validation.
- **Not fixed:** scores vs evidence, the remaining hard-coded content, the static channel map, the loose timeline ordering.
