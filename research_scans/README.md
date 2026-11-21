# Daily market scans: Nov 15 – Dec 8, 2026

A scheduled Claude task (`ont-daily-market-scan`, 7:00 am local) scans Oxford Nanopore's and other sequencing companies' marketing material, plus relevant scientific, technical and core-facility information, to supply data for the beachhead map (latest: `V069/`).

**Lens focus:** Moore (crossing the chasm: beachhead, whole product, references, next pins) first, with Levitt's total product as the secondary lens. Change this in the task prompt if the team picks different lenses.

## Files

| File | What it holds |
|---|---|
| `YYYY-MM-DD.md` | That day's scan: new findings with source, date, type (vendor claim, independent, customer voice, scientific) and which segment or map field they affect. |
| `CANDIDATE_UPDATES.md` | Running list of proposed changes to the map's `STRATEGY` data (scores, notes, gaps, positioning, sources). Nothing is applied automatically; the team decides. |
| `SOURCES.md` | Cumulative register of every source the scans have cited, so later runs skip duplicates and the final package's training-material register can draw on it. |

The scans never edit the HTML or `strategy.js`, never commit or push, and label vendor claims as claims. They aren't human-verified: spot-check anything you plan to rely on.
