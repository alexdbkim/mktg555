# V061 review: critique and where to go next

**Written:** November 14, 2026, right after V061 was built.
**For:** whoever iterates next (Alex, Jayson, or a Claude session). Read this before touching V062.

## What V061 is

V061 is V060 plus the first automated market scan ([research_scans/2026-11-14.md](../research_scans/2026-11-14.md)). It added:

- **Market signals page** (page 3 of 6): three Moore/Levitt takeaways, a channel-conflict map, a plasmid price table, a core-facility timeline and competitor moves. Data lives in `STRATEGY.marketSignals`.
- **17 new sources** (R10–R26). Evidence cards now show each source's date and verification status instead of a blanket "referenced in checkpoint" line.
- **A stated recommendation.** `recommendation.call` and the core segment's `position` now take a stated position (cores that can hold users against $15 mail-in services). "Our call" appears on the Beachhead decision card.
- **Score notes** for core, methylation, small-lab and biopharma updated from the scan; a fourth kill criterion; a new methylation gap.
- **`beachhead_map_single.html`**: everything inlined (CSS, JS, fonts, images) for Canvas upload. Regenerate it after any change (see "How to rebuild" below).

**Project direction to respect:** the team chose to focus on **one or two lenses**: Moore (crossing the chasm) first, Levitt (whole/total product) second. Don't add Drucker, Christensen or Ries/Trout pages.

## Biggest problems, in priority order

### 1. The scores no longer match the evidence (strategy, highest priority)
The notes now argue against the core hypothesis, but the scores weren't touched:
- `core.reason` is still **3**, while its note says Sanger exits send users elsewhere, not to in-house nanopore. The scan suggested 2 if confirmed.
- `core.price` is still **3**, while the note says a core cannot win on price against $15 same-day mail-in.
- `core.compete` is **2**: one point above the showstopper floor, with new evidence (PacBio Vega price cut, cores running ONT beside Revio) pushing down.

If those drop, cores may fall below research biopharma in the ranking. **The team must decide this deliberately**, ideally after the interview, and record why. Don't silently tweak numbers to keep cores on top.

### 2. The recommendation wording is Claude's, not the team's
The new call frames ONT's choice as a channel decision: equip cores to compete with mail-in partners, or let services own the routine plasmid job. Alex and Jayson haven't approved it. Also consider whether the real beachhead is "cores **plus** an ONT-supplied service kit," or whether mail-in services themselves are the pragmatist channel ONT should back. The Market signals page raises this question; the Compare and First move pages don't answer it yet.

### 3. ONT's own priorities may undercut the thesis (unresolved evidence)
The scan's ONT investor-conference finding (Stifel, Nov 10, 2026) suggests ONT has narrowed to 15 priority areas and treats research as its slow-growth base, favoring clinical and biopharma. It was **excluded from V061** because the write-up contradicted itself. Verify it against an ONT RNS or a primary transcript. If true, the strategy must explain why a research-core beachhead still makes sense for ONT.

### 4. Evidence quality is thin in places
- Most new sources are **snippet-only** (R10, R12–R17, R19–R22). Fetch and read them before the final.
- **R18** is an AI-generated earnings summary. Replace it with PacBio's own Q3 release or 8-K.
- **R11** is a news summary of a Nature Communications paper. Read the paper (DOI 10.1038/s41467-026-75183-6) and cite it directly.
- Plasmidsaurus's ~$15 is a 2023–2025 figure; Guelph's page is undated. The price table needs date-stamped checks.
- Two turnaround cells say "Not checked" on purpose: no source gave them. Fill them only with a sourced value.
- Still no source on **who approves a core's purchase**. Only the interview will fix that.

### 5. Levitt is underused even though it's one of the two chosen lenses
`LAYERS` (generic/expected/augmented/potential) and `PARTS` (whole-product components) are **hard-coded in `assets/focused.js`** and are the same for every segment. For Levitt to carry weight:
- Move both into `STRATEGY` per segment, so the agent can fill them.
- Make the core segment's layers concrete. For example, expected = "same-day result at or under $15–20, annotated map, internal billing"; augmented = "consultation, bundled long-read work"; potential = "ONT-supplied core plasmid kit with reporting and LIMS hooks."

### 6. Too much content lives in code, not data
Besides `LAYERS` and `PARTS`, the Beachhead barrier questions, the First move stepper text, the "what would overturn the call" challenges and `STAGES` are all hard-coded in `focused.js`. That breaks the project's design rule ("strategy content lives in one `STRATEGY` object") and means the no-code agent can't update them. `validateData()` also doesn't check `marketSignals`. Bad data there would throw instead of showing a clear error.

### 7. UI issues seen while testing
- **Six-item nav is cramped** at narrow widths. At about 576px, "Market signals" and "Whole product" run together. At 320–375px it likely scrolls or wraps badly. Not tested at those widths.
- **Decision card citation list is long** (10 refs for cores). Show the 3–4 most decisive and put the rest behind "more".
- **Context ribbon still says "No evidence changed."** That made sense for weight scenarios but reads oddly now that evidence did change in this version. Reword it to something like "Scenario only; saved evidence as of Nov 14."
- **Channel map is static.** Nodes and edges aren't clickable or keyboard-focusable, unlike the chasm chart. Clicking an edge to show its evidence would match the rest of the site.
- **Timeline order is loose.** Several entries are "Undated", so the list isn't truly chronological. Consider grouping by kind ("Added ONT", "Left Sanger", "ONT beside PacBio") instead.
- **Print.** `printBrief()` doesn't include Market signals content, and the `@media print` rule forcing `#page-market` visible hasn't been tested.
- **Single file:** the footer's "Asset credits" link points to `assets/attribution.json`, which doesn't travel with the single file. Inline it or drop the link in the bundle.

### 8. Testing was lighter than V026–V060
V061 was checked in the app browser at 1280px and about 576px. Checks covered page navigation, a citation dialog, the Evidence page count (27 records), the decision card, image loading in the single file and console errors (none). It did **not** rerun the V050/V060 validation sweep: 320/375/768px layouts, keyboard-only paths, touch, reduced motion, deep links, reset behavior and print. No `validation.json` or `review.html` exists for V061.

## Not the HTML's job, but still blocking the grade
- **The agent itself** (Claude/ChatGPT/Gemini project) isn't built. The brief defines the agent as instructions + files + chat; this HTML is the strategy *output*, not the agent.
- **The real interview** (recorded, transcribed, anonymized) hasn't happened. A core director or manager who recently handled Sanger decline or a nanopore/outsourcing decision is the best fit. Ask who approves purchases.
- **Before/after runs.** Save a pre-interview agent run, then rerun after the transcript. The page should eventually show that comparison with real data only.

## Suggested V062 scope (small, high value)
1. Team decision on items 1–2 above; update scores and notes with a written rationale.
2. Move `LAYERS`/`PARTS` into per-segment data and write concrete core-facility Levitt layers.
3. Fold in the next scan's `CANDIDATE_UPDATES.md` items. Verify R18 and R11 at primary sources.
4. Fix the nav at small widths, reword the context ribbon, trim the decision-card citations.
5. Rerun the responsive/keyboard/print checks and save a short `validation.json`.

## How to rebuild

- **Daily scans** write to `research_scans/` (scheduled task `ont-daily-market-scan`, through Dec 8, 2026). Read `research_scans/CANDIDATE_UPDATES.md` first; it notes which items V061 already applied.
- **Single file:** from the project root, run `python3 -I tools/bundle_single_html.py V062 V062/beachhead_map_single.html`. It inlines `<link>` CSS (and its fonts), `<script src>` files, and `assets/*.webp|png|svg` references.
- **`tools/v061_apply_scan_20261114.py`** is a record of exactly what V061 changed in `strategy.js`. **Don't rerun it**: it appends to notes and would duplicate text.
- **Preview:** opening the HTML from disk in the app's browser pane works for the single file. The multi-file folder needs a local server, which may need permission.
- Copy the folder to V062 rather than editing V061, to keep the version trail.
