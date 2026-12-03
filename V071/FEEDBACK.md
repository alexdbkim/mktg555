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

## Compare readability

Compare now shows each candidate's weighted total above its context, with a green outline and "Higher total" label for the pair's leader. Totals respect the current weights, unknown scores and screening gates; they are preference results, not market-confidence measurements. Each criterion labels the higher score in green and identifies ties explicitly. The default core/biopharma pair ties on all four gates; its totals differ because the totals include all eight criteria. Compare's body text and controls are now 16px, supporting text is 14px, and scores are larger. Narrow layouts stack the cards and keep each score with its criterion. Both HTML variants include these changes.

Each comparison card's title is now its candidate selector, with heading-sized text, a subtle blue background and a chevron. The separate Explore/Alternative dropdown row is removed. Native keyboard interaction, focus after selection, shared selection and comparison links are preserved. Selecting the same candidate twice leaves both title selectors available alongside the explanation so the comparison can be corrected.

Criterion scores now appear directly below the weighted total inside each card, with research context beneath them. The separate comparison matrix is removed. Both cards use the same criterion order and aligned score rows in the wide layout; the shared Four gates/All eight control updates both. Criterion help, score-reason dialogs, source links, higher/tied labels and gate/unknown states remain available.

The criterion rows are now compact, with the score and higher/tied label on one line where space permits, reduced padding and no repeated explanatory paragraphs inside the cards. Criterion text remains 16px and score targets remain at least 44px tall. A single adjustment panel above the cards groups Four gates/All eight with the expandable Challenge the weights tool, presets, gates and reset. The legend appears once in that panel; preference and evidence caveats remain in the expanded weight tool.

The adjustment header keeps Challenge the weights on the left and Four gates/All eight on the right. The weight panel expands underneath a separate, stable header instead of changing the disclosure control's grid position. The button exposes its expanded state and controlled region to assistive technology; reset exploration also collapses the panel.

The expanded weight tool uses a compact preset/gates/reset toolbar, four-column sliders and ranking tiles on wider screens, and two-column layouts on narrow screens. Repeated explanations and the oversized ranking notice are replaced by concise supporting text. All eight weights, ranking outcomes, gates and resets remain available without shrinking the 16px weight labels or moving the stationary adjustment header.

On narrow screens, the expanded tool scrolls within a height-limited, keyboard-focusable region so it cannot push the comparison cards far down the page.

## Live spider-web comparison

A two-series radar chart follows the chosen candidates and Four gates/All eight view. Each radius is the criterion's score times its weight divided by five, on a fixed 0-5 scale, so weight changes visibly reshape the comparison without suggesting new evidence or changing the raw judgment scores. It is not the weighted-average total. Numbered spokes map to readable criterion names, current weights and exact weighted values. Solid blue and dashed amber series distinguish candidates without relying on color alone; screening status remains explicit.

Candidate changes, sliders, presets and resets animate the shapes, points and weighted values over 420ms. Rapid inputs retarget from the currently displayed values rather than restarting from the baseline. Reduced-motion preferences apply immediately and page navigation settles pending transitions. Unknown scores are labeled unassessed and omit the affected polygon instead of treating missing evidence as zero; zero weights legitimately collapse a dimension. Self-comparison hides the chart while retaining the existing corrective controls. Both HTML variants include the chart offline.

The comparison now uses a compact left-card / radar / right-card row on wider screens. The left card has a solid blue accent and the right a dashed amber accent, matching their graph series regardless of which candidate leads. Numbered card criteria map directly to the graph spokes; the duplicate visible axis-value list is removed while its accessible values remain. Candidate titles wrap cleanly while remaining native dropdowns, and each dropdown disables the candidate already selected on the opposite side. Weighted totals animate with the graph. Longer research context and sources are folded inside each card rather than dominating the default view. Narrow screens retain both cards and the graph in responsive rows.

The latest layout opens both candidates' research context and sources directly in the side cards. Criterion scores are consolidated below the radar in the middle card, ordered left score / numbered criterion / right score. Raw judgments remain distinct from the weighted graph, and both score columns retain matching colors, higher/tied labels, unknown/gate states and reasoning dialogs. The Four gates/All eight control updates this shared table and the graph together; weighted totals remain with their corresponding candidates.
