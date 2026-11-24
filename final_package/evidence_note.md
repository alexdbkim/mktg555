# Evidence note: Interview 1 (DRAFT)

> **Final package item 4.** Draft written Nov 23, 2026 from `interview_notes_anonymized.md`. Jayson leads; both interpret. Edit it into your own words before submitting.
>
> **Still to fill:** the interview date. Consent was given for use in this class project, identified by role only.
>
> **Labels:** everything below reflects **one person**, recalled from memory because the call wasn't recorded. Where we read more into it than they said, the line is marked *(our inference)*.

## Participant

An academic nanopore researcher who uses Oxford Nanopore's platform and also builds custom nanopores, so an expert in the field. They are also a classmate in MKTG 555. The interview was on [date] over Zoom. It was not recorded, and the live transcript couldn't be recovered, so the notes were written down from memory afterward.

## How to weigh this interview

In Moore's terms, this participant is closer to a technical expert than to a pragmatist buyer. *(Our inference throughout this section.)*
- **Where their view counts most:** they know the technology from the inside, so their view on accuracy, Q-scores, error modes and flow-cell reliability is strong evidence about the **whole product**.
- **Where it counts least:** they don't run a core or approve purchases, so it says little about the **target customer, channel or price**.
- **A possible higher bar:** they build custom nanopores, so they may hold ONT to a higher technical standard than a typical pragmatist user, and value openness about pore design more. The trade-secrets point especially may matter more to them than to a core's users.
- **Why the scores barely moved:** this is why the interview informs whole-product and competition scores, but not target or price.

## What surprised us

- **Accuracy is still the first objection.** We had come to think accuracy was largely solved and that the real barrier was the whole product around the sequencer. The participant disagreed: DNA and modified-base accuracy still isn't good enough. When we pointed out that ONT does well at the consensus level, the notes don't record them changing their view.
- **They framed the Q-score in Levitt's terms without being asked.** On fluorescence platforms the quality score comes from a physical signal. ONT's comes from a basecalling model's confidence, so a different model gives a different score for the same signal. In their words, ONT turned something tangible into something intangible.
- **Trade secrets came up as a trust problem.** Not knowing the pore's structure or chemistry is a negative for the researchers who use the platform, though it doesn't matter to the general public.

## Which assumptions changed

1. **"Accuracy is solved" became "accuracy splits by job."** ONT is trusted where the answer comes from consensus or read length: plasmids, assemblies and structural variants. It is doubted for per-read calls such as modified bases and homopolymers. *(Our inference: the participant raised accuracy in general and TB homopolymers in particular. The split is how we reconcile that with their agreement that ONT crossed in plasmid work.)*
2. **The order of the next pins.** We had methylation as the first follow-on pin from cores. A nanopore expert doesn't yet trust modified-base calls, so construct and AAV checks, which are consensus jobs, now come first and methylation second.
3. **The whole product needs proof, not just features.** Two items moved into the core segment's whole-product gaps:
   - Accuracy users can see and compare: model-pinned Q-scores, and consensus accuracy on a reference standard.
   - Flow-cell reliability: pore counts that match what users actually get, and a replacement window long enough to use.

## What held up

- **Our crossed / not-crossed calls by application.** The participant broadly agreed. Their one worry was TB targeted sequencing, because of homopolymer regions. TB is already marked "in the chasm" on the map; we added their concern to the evidence against.
- **Long and ultra-long reads are ONT's biggest strength** and the reason it crossed. This matches the map's thesis.
- **Usability and small devices are fine.** These are not barriers, which supports focusing the whole product on accuracy proof and reliability rather than hardware.

## What we changed in the strategy (V071)

- **Recommendation:** cores still lead, but methylation is now an add-on until modified-base accuracy earns trust. The call now says what the interview did and didn't cover.
- **Scores:** six scores now carry the interview as evidence (core whole and competition; whole product for methylation, biopharma and small labs; core next pin). **No score number changed.** One person's view confirmed existing low scores rather than justifying new ones. The core and biopharma tie (25 each) still stands, and is still broken toward cores.
- **Next pins:** construct and AAV teams are first; methylation labs second, after accuracy is trusted.
- **Whole-product gaps added:**
  - accuracy proof
  - flow-cell reliability and warranty
  - documented error profiles
- **Kill criterion added:** if accuracy objections reach consensus jobs too, the core pin weakens.
- **Learning page:**
  - a Levitt card ("a tangible product can become intangible")
  - a Nov 23 entry in "How our thinking changed"
  - a sixth "Where Moore strains" card on trade secrets and pragmatist trust

## How the agent's answer changed

**Not run yet.** To keep the before-and-after honest:
1. **Baseline:** build the agent and run Exchange 3 (`test_protocol.md`) **before** uploading the interview notes.
2. **Upload:** add `interview_notes_anonymized.md` (it stands in for the missing transcript; say so in the exchange).
3. **Rerun:** run Exchange 4 and its follow-up question.
4. **Fill in this section:** what changed in the agent's answer, what didn't, and whether it overweighted one person.

## What this interview could not tell us

The call did not reach the questions the map most depends on:
- **Who approves a new core service** (Moore's economic buyer). This is still the weakest part of the call.
- **Mail-in competition:** whether users would keep difficult jobs on campus rather than send them to Plasmidsaurus's custom service.
- **Price**, and whether ONT's provider programme would matter to a core.

**Next step:** a short recorded follow-up, or a second interview with a US core director, to cover these.
