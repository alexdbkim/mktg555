# V064 review: what changed and what's next

**Written:** November 18, 2026. Replaces `V063/FEEDBACK.md` as the current to-do list. Open items carried over from V063 are restated here.

## What changed since V063

**Daily scans for Nov 15–18 applied** (from `research_scans/CANDIDATE_UPDATES.md`):
- **Sources:** R45–R62 added (now 68 records).
  - Re-fetched and spot-checked on Nov 18: Plasmidsaurus spec, Novogene, MGH, ANU, Dartmouth, Emory, Warwick and Iowa.
  - The others are marked as scan-fetched or snippet-only on the Evidence page.
- **Core score notes** (reason, price, compete, target, partners) now record three responses to the Sanger decline:
  - **Host a mail-in drop box:** Warwick, Iowa.
  - **Batch an in-house service weekly:** ANU.
  - **Run ONT at mail-in speed:** MGH, Dartmouth.
  - The notes also cover cores choosing PacBio Vega (Emory, Miami), AXELIOS pricing, the MGI injunction, the NIH stopgap, and ONT's Jefferies priority (methylation WGS; cores not named).
- **Core gaps:** two new missing items.
  - Mail-in parity: outputs, size limit and speed.
  - ONT-authored core plasmid workflow and recharge template.
- **Methylation notes:** Vega's 5hmC parity, weighed against ONT's growing methylation content.
- **Small-lab alternative** now names the mail-in providers and prices them.
- **Kill criterion 4** now includes drop boxes, with MGH and Dartmouth as counter-examples.

**Market signals page:**
- Two new takeaways:
  - Volume is the qualifying condition.
  - ONT isn't building the core whole product.
- **Price table:** five new rows (Novogene, MGH, Dartmouth, ANU, UTHSC Sanger).
- **Timeline:** seven new rows, with new kinds "Hosts mail-in drop box" and "Chose PacBio Vega". The old "Added ONT" label now reads "Runs ONT in-house".
- **Competitor cards:** three new ones (Vega 5hmC, Novogene, MGI).
- **New table, "Can a core match the mail-in product?":** compares the published specs of Plasmidsaurus, Novogene, MGH, Dartmouth and ANU.

**V063 feedback items addressed:**
- **#4, channel decision:** new challenge card, "ONT should back mail-in instead". The First move step 1 now asks what would keep plasmid users from mail-in, and whether the core hosts a drop box.
- **#7, long "Our call":** the card shows two sentences. "Read the full reasoning" opens the full text in a dialog.

**Spot-check corrections to the scans** (the page uses the corrected facts):
- **Plasmidsaurus:** the standard service takes purified DNA. Colony or culture input is a separate ZeroPrep service, not part of the base product as SCAN-20261117-07 implied.
- **MGH:** the rapid plasmid service caps at 25 kb and needs purified DNA. Prices are on FY27 rate pages that weren't read.
- **Dartmouth:** runs its own ONT plasmid service (1–2 days, Mon/Thu runs), not just flow-cell rentals.
- **Iowa:** also lists plasmids among its in-house ONT applications, beside the drop box.

**Skipped as low confidence:**
- 11-15 #4: the first-move timing caveat (an inference).
- 11-16 #7: Edinburgh's closure (snippet only).
- 11-17 #7: AviNP-seq (abstract only).
- 11-18 #4: sub-$15 plasmid listings (unverified third-party listings).
- 11-18 #6: AXELIOS clinic pivot (paywalled). Partly covered by R59.

**Tested** in the single-file build:
- No console errors.
- No horizontal overflow on any of the six pages at 375px.
- The full-reasoning dialog and the channel challenge work.
- Parity table renders, with "not stated" marking blank cells.

Not re-tested: 320/768px, print layout, keyboard-only pass.

## Open problems, in priority order

1. **Scores vs evidence (team decision, now more urgent).** The `core.compete` note now explicitly argues for a lower score (Vega winning new core placements). `reason` and `price` notes also lean lower. Alex and Jayson should set the scores and write the rationale, ideally after the interview.
2. **The "volume" condition isn't in the model yet.** If volume decides whether a core qualifies, the beachhead should probably read "high-volume institutional cores", and the score notes, positioning and First move should say so. This is a team call; it narrows the segment.
3. **Crossing verdicts are still Claude's judgments** (V063 item 2). They need team sign-off.
4. **The next-pin map is behind the framing** (V063 item 5). `adjacencies` still lists only core→methylation and core→biopharma. The Jefferies talk strengthens core→methylation WGS as the first adjacency.
5. **Hard-coded content in `focused.js`:** stages, whole-product parts, the stepper and the challenge cards.
6. **Parity table gaps:** price for MGH (rate pages) and Plasmidsaurus (no official price page), and Dartmouth's plasmid price.

## Still blocking the grade (not the HTML's job)

- **The no-code agent:** not built.
- **The recorded JTBD interview:** not done. Best target: a core director at a mid-size core. Ask:
  - Who approves purchases?
  - Do you host a mail-in drop box?
  - What would keep plasmid users in-house?
- **Five exchanges and the before/after:** these depend on the two items above.

## How to rebuild

- **Data script:** `tools/v064_apply_scans_1115_1118.py`, run once on a fresh copy of V063. It's a record: don't rerun it on V064.
- **Single file:** `python3 -I tools/bundle_single_html.py V064 V064/beachhead_map_single.html`.
- **Scans continue through Dec 8:** apply items dated 2026-11-19 onward next.
