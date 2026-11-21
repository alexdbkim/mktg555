# V068 review

**Written:** November 18, 2026. Replaces `V067/FEEDBACK.md`.

## What changed since V067

**A new page, "What we learned" (02 in the nav), makes the team's understanding of *Crossing the Chasm* explicit.** Concepts are what's graded, and before this the site applied Moore without ever saying so.

1. **Ten Moore ideas**, each a collapsible card with four parts:
   - *Moore's idea, in our words*
   - *At ONT*
   - *What it changed in our strategy*
   - a "See it on…" link to the page where the idea is applied

   The ten ideas:
   1. adoption belongs to an application
   2. visionary vs pragmatist references
   3. the beachhead
   4. the compelling reason to buy as a fix
   5. the whole product (with Levitt)
   6. creating the competition
   7. partners and distribution
   8. pricing
   9. the bowling alley
   10. showstopper screening
2. **How our thinking changed:** seven dated before/after shifts, Nov 4 to Nov 18, each with its reason and sources. This is the clearest evidence of learning and refinement.
3. **Moore's target-customer scenario** for a high-volume core director. It's labelled as an illustrative composite from sources, not an interview.
4. **Moore's positioning formula**, filled in from our evidence and labelled as a proposal.
5. **Misreadings of Moore we avoided:** six of them, including "the chasm is a heuristic, not a law".

**Also new:**
- **Sources:** R75–R79 add Moore's own slides (2014, 2009), Schirtzinger's critique, a book summary and the EMBO core-adoption paper. These are the framework sources the concepts cite.
- **Print brief:** includes a concept table and the thinking timeline.
- **Agent bundle:** `strategy_data.json` now includes `learning`, so the agent can explain the concepts at the open house.
- **Tested:**
  - no horizontal overflow on any of the seven pages at 375px, including with all cards open
  - the "See it" links navigate
  - the print brief includes the section
  - no console errors

## Please review (important)

- **This is written in our voice, but it's a draft.** Alex and Jayson should edit the "Moore's idea, in our words" lines so they truly are your words. They should match what you'd say at the open house and in your reflections.
- **Check against the course reading.** Moore details come from his slides and a book summary, not the book. In particular: the showstopper split, "small enough to dominate", and the stage-specific reasons to buy. Correct anything that differs from the assigned chapters.
- **Use the timeline in your reflections and evidence note.** After the interview, add a dated entry for what it changed.

## Open problems

Carried from V067:
- **Scores:** a team decision.
- **Segment framing:** A or B.
- **The problem brief draft:** update it to match the final framing.
- **Crossing verdicts:** need team sign-off.

## How to rebuild

- **Data script:** `tools/v068_learning_page.py`, run once on a fresh copy of V067.
- **Single file:** `python3 -I tools/bundle_single_html.py V068 V068/beachhead_map_single.html`.
- **Agent bundle:** `python3 -I tools/build_agent_upload.py V068`.
