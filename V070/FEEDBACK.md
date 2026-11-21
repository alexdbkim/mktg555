# V070: V069 research with the refined visual interface

**Created:** November 20, 2026.

**Research base:** main's V069, commit `63cf1f17d843011b3258c8e98a738a822e279da6`.
**Visual base:** this branch's V066, commit `beca3d146da75c32eeaa09ee087ca5c8b4a15cb0`.

## What is integrated

- V069's recommendation, scores, score-basis dialogs, source audit, whole-product data, price-parity updates, next-pin map and complete What we learned page are preserved.
- V066's Intro tab, official product images and MinION film, page-top navigation, stable-height left-hand hypothesis card, permanently open adoption/application sections and centered adoption icons are retained.
- The embedded stage buttons, moving curve marker, explanation crossfade, 20% product-image hover zoom and reduced-motion behavior are retained.
- Eight tabs: Intro, Beachhead, What we learned, Compare, Market signals, Whole product, Evidence and First move.
- Original research sources R1-R97 keep their identifiers. V066's three interface sources are R98-R100, with matching register entries. No research data or scores were rewritten to fit the interface.
- The original V066 and remote V069 are unchanged. The source pack, score histories and training-material register are included locally.

**Rebuild the single file:** `python3 -I tools/bundle_single_html.py V070 V070/beachhead_map_single.html`.

**Verified for V070:** V069's data is unchanged apart from the three added interface sources; its renderer additions and source pack are preserved. Both HTML variants render all eight pages. Navigation, score-basis/history dialogs, learning links, next-pin explanations, stable candidate heights and the combined printed brief work. All eight pages fit 320, 375, 768 and 1280px layouts, including expanded learning and comparison detail. The current animation and video-fallback helpers are preserved.

**Boundaries:** the interview and actual agent before/after runs remain pending. The film requests muted autoplay, but the current app preview can reject it; manual playback and the official-page fallback remain available.

## V069 research review (preserved)

**Written:** November 20, 2026. Replaces `V068/FEEDBACK.md`.

## What changed since V068

1. **Framing B is the call, sharpened by evidence the same day.**
   - The call is now US research cores in ONT's service-provider programme for **expert-led** long-read work: difficult samples, ultra-long and structural-variant genomes, methylation and AAV checks.
   - Plasmidsaurus's own pages show it now sells custom long-read projects from $500, with methylation calls, and human genomes at $1,750 a flow cell. So "work mail-in can't do" was too strong; the core's edge is expertise.
   - "Certification" became "provider programme," because ONT may be turning certification into a training menu (that evidence is a snippet only).
2. **Scores re-set on published customer evidence.**
   - 18 of 32 scores are now tagged *desk* (published evidence, not our interview).
   - Each score dialog shows its basis, its sources and any change from V068.
   - Cores and research biopharma now tie (25 each on raw totals). The map breaks the tie on Moore's terms: public references, and leverage through hospital cores. See `context_mds/score_changes_v069.md`.
3. **Score notes condensed** to claim, evidence and implication. The dated history is kept in `context_mds/score_notes_history.md`.
4. **"Where Moore's model strains for ONT"** is a new section on the What we learned page. It covers five places the model didn't fit, written in the voice of Jayson's journals.
5. **Source audit.**
   - 46 sources re-read and 24 corrected (wrong dates, overstated claims, dead links swapped for primary sources).
   - Sources R80–R97 added.
   - Per-source notes are in `agent_sources/source_register.md`.

## Checks reported for V069

- `APP.validateData(STRATEGY)` returns no errors, and no app error banner shows.
- No horizontal overflow at 375px on any of the seven pages.
- The print brief includes the critique and the new sources.

## For the team

- **Read the five critique cards** and change anything that doesn't sound like you.
- **Review the score notes** in `tools/v069_scores.py`, especially core target (3) and price (2), and biopharma compete (2).
- **The interview decides the tie.** If directors can't approve services, or users happily mail out the difficult jobs, the call should flip.
