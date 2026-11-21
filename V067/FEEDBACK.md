# V067 review

**Written:** November 18, 2026. Replaces `V066/FEEDBACK.md`.

## What changed since V066

- **High-volume cores now price at or below mail-in.** Both rates were checked by hand on Nov 18:
  - MGH charges $14.39 per sample to external academics (R72).
  - Fred Hutch charges $15 internal / $26.35 external for ONT whole-plasmid sequencing (R71). Its rate page was updated Oct 29, 2026.
- **Plasmidsaurus's official price** is $15 for plasmids under 25 kb, with under-one-day turnaround (R2 re-checked by a research agent).
- **Seattle cores:**
  - UW Long Read Sequencing Center: PacBio Revio only (R73).
  - UW Nanopore Sequencing Core: no plasmid service (R74).
- **Market signals:**
  - a new pricing takeaway
  - a Fred Hutch row in the price table and a sixth column in the parity table
  - MGH and Plasmidsaurus prices filled in
  - two timeline rows and a new "Chose PacBio" kind
- **Core notes:** the price note now says price parity is achievable at volume. The reason note adds Fred Hutch, where users choose daily between in-house ONT and a Eurofins drop box in the same building.
- **Tested:**
  - no horizontal overflow on any of the six pages at 375px
  - parity table has 7 columns
  - the new timeline kind renders
  - no console errors
  - 80 sources

## What this means

The **price score for cores (3) is now defensible for high-volume cores**. Earlier notes argued for lowering it. This evidence favours framing A, "high-volume cores", at least on price.

The open question shifts to the reason to switch and the buyer. Why would a Fred Hutch user pick the core over the Eurofins box downstairs? The Fred Hutch interview could answer that directly.

## Open problems (team decisions first)

1. **Scores.** Price can likely hold; compete and reason still argue lower. Decide after the interview.
2. **Segment framing, A or B.** The brief draft (`final_package/problem_brief_v2_draft.md`) uses framing B. The new price evidence supports A. Pick one, or combine them: high-volume cores, positioned for non-routine work.
3. **The brief draft's problem statement** doesn't yet mention price parity. Add it if you choose framing A.
4. **Carried from V066:**
   - Should service providers become a scored segment?
   - Crossing verdicts need team sign-off.
   - Content is still hard-coded in `focused.js`.

## How to rebuild

- **Data script:** `tools/v067_core_price_parity.py`, run once on a fresh copy of V066.
- **Single file:** `python3 -I tools/bundle_single_html.py V067 V067/beachhead_map_single.html`.
- **Agent bundle:** `python3 -I tools/build_agent_upload.py V067`.
