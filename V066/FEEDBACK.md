# V066 review

**Written:** November 18, 2026. Replaces `V065/FEEDBACK.md`.

## What changed since V065

- **Next pins view** (Beachhead page, "Next pins" tab). This fixes V063 feedback item 5.
  - A left panel shows the pins ONT has **already knocked down through partners**:
    - Routine plasmid checks, crossed through mail-in providers. An arrow runs from it to the core pin, because users already trust nanopore plasmid results.
    - Outbreak surveillance, crossed through partner workflows. It has no arrow; it doesn't feed cores.
  - Each pin opens a dialog with sources.
  - Adjacency arrows are **numbered**:
    1. Core to methylation-enabled WGS. This is ONT's named research priority, now with sources R56–R58.
    2. Core to research construct teams. The note now says mail-in providers compete there too.
  - The data is in `STRATEGY.knockedDown` and `adjacencies[].order`, and it is checked when the page loads.
- **Source pack:** `agent_sources/06_market_scans_digest.md` and `07_service_providers.md` were added, and copied into this folder's `agent_sources/`.
- **New `final_package/` folder at the repo root:**
  - tracker
  - agent instructions v2
  - interview guide
  - test protocol for the five exchanges
  - training-materials register
  - AI usage log
- **Tested:**
  - Next pins renders, and the labels fit inside the left panel.
  - The knocked-down and adjacency dialogs work.
  - No horizontal overflow on any of the six pages at 375px.
  - No console errors.

## Open problems (team decisions first)

1. **Scores vs evidence.** The core compete, reason and price notes argue for lower scores.
2. **Segment framing:** "high-volume cores" or "US cores enrolled as certified ONT providers for non-routine work". The second fits the numbered path (methylation WGS first).
3. **Service providers:** scored segment, or context only?
4. **Crossing verdicts** need team sign-off.
5. **Hard-coded content in `focused.js`:** stages, whole-product parts, the stepper and the challenge cards.
6. **Unresolved research:**
   - the Jefferies replay
   - certification prices
   - Plasmidsaurus's volume and price
   - MGH's FY27 rate

## Still blocking the grade

See `final_package/README.md`:
- the agent isn't built
- the interview isn't done
- the five exchanges, evidence note, reflections and AI statement aren't written

## How to rebuild

- **Data script:** `tools/v066_next_pins.py`, run once on a fresh copy of V065. It's a record: don't rerun it.
- **Single file:** `python3 -I tools/bundle_single_html.py V066 V066/beachhead_map_single.html`.
