# V071 review

**Written:** November 23, 2026. Replaces `V070/FEEDBACK.md`.

## What changed since V070

Interview 1, with an academic nanopore researcher (an expert user who also builds custom pores), is folded into the map. The source is Jayson's notes written from memory; the call wasn't recorded. See `final_package/interview_notes_anonymized.md` and the draft `final_package/evidence_note.md`.

1. **Interview as evidence.**
   - Six scores now carry an "interview" basis. Their dialogs show a yellow label and cite [I1].
   - No score number changed: one person confirmed existing low scores rather than justifying new ones.
2. **Next pins reordered.** Construct and AAV checks (consensus jobs ONT is trusted on) come first. Methylation comes second, after modified-base accuracy is trusted.
3. **Recommendation.** Methylation is now an add-on. The call says what the interview did and didn't cover.
4. **Whole-product gaps.** Added accuracy users can see and compare, flow-cell reliability and warranty, and documented error profiles.
5. **Applications.** The interviewee's TB homopolymer worry and methylation-accuracy doubt are added to the evidence against. Their agreement with our crossing calls is added for plasmids.
6. **Learning page.**
   - An 11th concept card, from Levitt: a tangible product can become intangible (the model-dependent Q-score).
   - A Nov 23 entry in "How our thinking changed."
   - A sixth "Where Moore strains" card: trade secrets cut against pragmatist trust.
7. **Kill criterion.** If accuracy objections reach consensus jobs too, the core pin weakens.

## Checks run

- `APP.validateData(STRATEGY)` returns no errors.
- No horizontal overflow at 375px on all 8 pages.
- The print brief includes the new content.

## For the team

- Fill in the interview date in the notes and the evidence note.
- The buyer question (who approves a new core service) is still open. Plan a follow-up.

## Beachhead interface

The selected chart tab shows only its matching supporting section: Adoption shows "What could block adoption?", By application shows the application assessment, and Next pins shows beachhead scouting. Other sections are hidden without losing their exploration state. Both HTML variants contain this behavior.

By application numbers follow the chart from left to right, and top to bottom for applications stacked at the same position. The legend and application assessment use the same numbering and order; application IDs and evidence are unchanged.

Next pins uses a responsive roadmap: already-crossed applications, the proposed beachhead, and numbered follow-on steps. Every candidate shows a labeled score out of 5, including small plasmid labs (no X). Its ownership-counterexample label remains, and outbreak surveillance remains a separate pathway rather than feeding the core. Cards select candidates; crossed applications and step arrows open their original reasoning and sources.

The separate hypothesis panel is removed. Its summary, validation question, full reasoning, sources and caveat live in the four scouting cards; the selected card retains the dark-blue theme. Every chart tab uses the full width. Next pins restores connecting arrows from the plasmid reference to cores, then from cores to research biopharma and epigenetics. Arrows follow the saved relationships in both wide and stacked layouts, routed around the text; step controls open their reasoning. Intro product imagery is unchanged.
