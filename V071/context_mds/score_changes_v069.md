# Score changes in V069 (2026-11-20)

**For future AI models and the team.** This is the log of why each score moved in V069. Read it before changing a score again. The full pre-V069 notes are in `score_notes_history.md`; the condensed notes now in the map are in `tools/v069_scores.py` (and `V069/assets/strategy.js`).

## What happened

1. **Framing B chosen.** Jayson agreed (Nov 20) to commit to framing B: US cores in ONT's service-provider programme for work beyond $15 plasmids.
2. **Framing B sharpened by evidence the same day.** Plasmidsaurus's own pages (re-read in the main session) show it now sells custom long-read projects from $500 with methylation calls, and human genomes at $1,750 a flow cell (R84, R85). So "work mail-in can't do" was too strong. The core's edge is **expert-led** work: consultation, difficult or high-molecular-weight samples, raw data, samples kept on campus, AAV checks. ONT's certification may be turning into a training menu (R97, snippet only), so the map now says "provider programme", not "certification".
3. **Scores re-set on published customer evidence.** Desk research (`agent_sources/08_customer_evidence.md`, 32 items) gave outside support for 18 of 32 scores. Those are tagged `desk`. The other 14 stay `assumption`. **None of this is our interview.**
4. **Rule applied:** a snippet-only source can't move a score on its own (`agent_sources/SOURCE_DOCUMENTATION.md`, rule 8). That is why core *partners* stayed at 3 despite the certification snippet.

## Result: a tie, broken on Moore's terms

Cores and research biopharma now tie on raw totals (25 each); default weights give cores 82 and biopharma 81. The evidence pushed core scores down more than biopharma's, partly because cores have more published voice to find problems in: four biopharma scores (target, partners, price, next) are untested assumptions. The tie-break is written into the recommendation and the learning page ("Scores make Moore look more precise than it is"):
- **References:** peer cores are public (MGH, Fred Hutch, Boston Children's); biopharma references stay confidential.
- **Leverage:** hospital cores already carry ONT to local biopharma (R88, R89), so cores lead to biopharma, not the reverse.

If the interview shows directors can't approve services, or users mail out even the difficult jobs, the tie-break flips and biopharma (or backing providers) becomes the call.

## Changes by segment

### US research cores (expert-led ONT providers) (`core`, was "Institutional sequencing cores")

| Criterion | V068 | V069 | Basis | Sources |
|---|---|---|---|---|
| Target customer | 4 | 3 **(-1)** | desk | R81, R82, R61 |
| Compelling reason to buy | 3 | 4 **(+1)** | desk | R80, R25, R69, R81, R12 |
| Whole product | 3 | 2 **(-1)** | desk | R49, R23, R86, R95, R96 |
| Competition | 2 | 2 | desk | R84, R85, R17, R51, R91, R92 |
| Partners and allies | 3 | 3 | assumption | R63, R88, R97 |
| Distribution | 4 | 4 | desk | R49, R88, R89 |
| Pricing | 3 | 2 **(-1)** | desk | R72, R71, R49, R85, R83 |
| Next target customer | 5 | 5 | desk | R88, R89 |

Raw total 27 → 25; default-weighted 87 → 82.

### Research-stage biopharma teams (`biopharma`, was "Research-stage biopharma teams")

| Criterion | V068 | V069 | Basis | Sources |
|---|---|---|---|---|
| Target customer | 3 | 3 | assumption |  |
| Compelling reason to buy | 4 | 4 | desk | R90, R89 |
| Whole product | 2 | 2 | desk | R90, R6 |
| Competition | 3 | 2 **(-1)** | desk | R22, R92, R64, R66, R68 |
| Partners and allies | 3 | 3 | assumption |  |
| Distribution | 3 | 3 | desk | R88, R89 |
| Pricing | 4 | 4 | assumption |  |
| Next target customer | 4 | 4 | assumption |  |

Raw total 26 → 25; default-weighted 84 → 81.

### Methylation and epigenetics labs (`methyl`, was "Methylation and epigenetics labs")

| Criterion | V068 | V069 | Basis | Sources |
|---|---|---|---|---|
| Target customer | 3 | 3 | desk | R56, R57 |
| Compelling reason to buy | 3 | 3 | assumption | R11 |
| Whole product | 2 | 2 | desk | R11, R49, R23 |
| Competition | 2 | 2 | desk | R7, R58, R84 |
| Partners and allies | 2 | 2 | assumption |  |
| Distribution | 2 | 2 | assumption |  |
| Pricing | 3 | 3 | assumption |  |
| Next target customer | 3 | 3 | assumption |  |

Raw total 20 → 20; default-weighted 66 → 66.

### Small labs with routine plasmid checks (`small`, was "Small labs with routine plasmid checks")

| Criterion | V068 | V069 | Basis | Sources |
|---|---|---|---|---|
| Target customer | 2 | 2 | assumption |  |
| Compelling reason to buy | 1 | 1 | desk | R93, R2 |
| Whole product | 2 | 2 | desk | R95, R96 |
| Competition | 1 | 1 | desk | R2, R93, R94 |
| Partners and allies | 3 | 3 | assumption | R19 |
| Distribution | 3 | 3 | assumption |  |
| Pricing | 1 | 1 | desk | R27 |
| Next target customer | 2 | 2 | assumption |  |

Raw total 15 → 15; default-weighted 47 → 47.

## Why each change

**Core**
- **Target 4 → 3:** directors are identifiable and openly defending campus share (R81), but capital and recharge rates go through institutional finance under funding pressure (R82, R61). Not yet one economic buyer.
- **Reason 3 → 4:** published voice that routine work is leaving (Guelph R80, Michigan State R25, GenomeWeb R69 snippet, ABRF R81, NC State R12). The pull is defensive, not a request for certification.
- **Whole 3 → 2:** the expert-led services are where the whole product is thinnest: no delivered super-accuracy or methylation calls (Cornell R49), no output guarantee (MD Anderson R23), month-long reagent waits (HKU R86), flow-cell faults (R95), basecalling bottlenecks (R96).
- **Compete 2 (held):** mail-in now sells custom long-read and genomes (R84, R85); some cores choose PacBio (R17, R51, R91, R92). One point above the gate floor.
- **Price 3 → 2:** plasmid parity at volume (R71, R72) but a core PromethION run is $2,900–4,750 vs $1,750 mail-in (R49, R85). Capital write-off helps (R83).
- **Next 5 (held, now evidenced):** Boston Children's built its PromethION service for biopharma (R88); MGH sells AAV QC (R89).

**Biopharma**
- **Compete 3 → 2:** mail-in already sells construct and AAV checks and courts biotechs (R64, R66, R68); PacBio stays the accuracy reference (R92). GENEWIZ finds GridION and Revio comparable for AAV QC (R22), which limits the drop to one point.

**Methylation and small labs:** no score changes; notes condensed, and evidence added where it exists (Plasmidsaurus sells methylation calls by mail, R84; ONT ends P2 Solo sales, R96).

## Open for the team
- Edit any note you disagree with in `tools/v069_scores.py` and rebuild. Keep each note to claim, evidence, implication.
- After the interview, re-tag scores it informs as a new tag (suggest `interview`) and log the change here or in a new `score_changes_v0xx.md`.
