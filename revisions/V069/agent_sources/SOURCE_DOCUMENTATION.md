# Source documentation standard

**Who this is for:** any person or AI model (daily scan, research subagent, a future Claude session) that adds, checks or cites a source in this project. Added Nov 20, 2026 after an audit found 32 of 85 map sources were snippet-only or carried over without a re-check.

**Where the documentation lives:**
- `agent_sources/source_register.md`: one entry per map source (R#, plus I1 for the interview), with what the page actually says and which map claims rest on it. **This is the file to check before leaning on a source.**
- `V0xx/assets/strategy.js` → `sources[]`: the short form shown on the Evidence page. Its `verification` string must match the register.
- `research_scans/SOURCES.md`: the scan register (SCAN IDs). A scan source becomes an R# only when a map version cites it; at that point it gets a register entry too.

## What every register entry must have

```
### R## — <short label>
- URL: <the URL cited>   (Replacement: <better primary URL>, if found)
- Publisher / page date / type: <who> / <date on the page, or "undated"> / <Fact | Vendor claim | Independent view | Customer voice | Peer-reviewed | Policy | Framework>
- Access: <full read | partial: what part | snippet-only | failed: what was tried>, <YYYY-MM-DD>, <who checked: scan, subagent, main session>
- What it says: 2–4 bullets in our own words, only what is relevant to the project
- Map claims that rest on it: each claim, with a verdict (Confirmed / Partly / Not found / Contradicted / Unverifiable)
- Limits: what it can't support (one site, vendor claim, old chemistry, paywalled, etc.)
```

## Rules

1. **Access levels are honest.** "Full read" means the whole page or PDF was read in that session. A search-result snippet is "snippet-only", even if it looks complete. An earlier session's read is not a re-check; write the date it was actually read.
2. **Claims follow the page.** If the page says less than the map does, change the map wording, not the verdict. Record the old and new wording in the version's change log.
3. **Prefer the primary source.** An RNS or SEC filing beats a transcript or press summary; a journal page beats a news write-up; the vendor's own page beats a reseller. Note the replacement URL.
4. **Don't get around paywalls or logins.** For subscriber-only articles (GenomeWeb and similar), record only what the public teaser or abstract shows and mark it partial.
5. **Customer voice is one person.** Forum posts, reviews and quoted directors are labeled Customer voice and never presented as prevalence. Name a person only if their name is public in the source.
6. **Dates matter for ONT.** Flag accuracy or workflow complaints from before 2023 (pre-R10.4.1 / Q20+ chemistry) as possibly stale.
7. **Short quotes only.** At most one quote under 15 words per source; otherwise paraphrase.
8. **Snippet-only sources can't carry a score change on their own.** Pair them with a fetched source, or soften the claim.

## When to update

- **Daily scan:** for each new source, fill the Access field in `research_scans/SOURCES.md` (column "Type" already says fetched/snippet). If the scan re-reads a page that is already an R# source, add a dated line under that entry's Access in the register.
- **New map version:** every new R# gets a register entry in the same commit. Changed `verification` strings in `strategy.js` must match.
- **Before the final package:** any source the recommendation or a score leans on should be a full read dated after Nov 14, 2026.
