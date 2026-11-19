# Jobs-to-be-done interview guide

**Requirement (brief):** at least one real conversation with a customer, employee or founder, conducted as a jobs-to-be-done inquiry, recorded and transcribed with permission, anonymized, and supplied to the agent. Online reviews don't count.

**Who to interview, in priority order:**
1. **A director or manager at a US sequencing core** that runs, or recently considered, a plasmid or long-read service. This tests the working hypothesis directly.
2. **Someone at a nanopore service provider**, or at a core listed in ONT's provider directory. This tests the channel side. It's optional, but strong evidence.
3. **A lab member** who recently chose between mail-in, a core and Sanger for plasmid checks. This tests who actually decides.

**Ask about a specific past decision, not opinions about ONT.** Don't show our strategy or the map until the end, if at all.

## Before the call

- **Permission request** (use this text or similar):

  > We're students in a UW marketing course studying how sequencing services are chosen. May we record this 20–30 minute conversation? We'll transcribe it, remove your name, your institution and any identifying details, and share the anonymized transcript only with our course AI tool and our instructor as part of the assignment. You can skip any question or stop at any time.

- **Recording:** save the recording and transcript privately. Don't commit either to GitHub. Only the anonymized transcript goes into the repo or the agent.
- **No confidential data:** don't ask for sequences, unpublished results, or confidential vendor pricing beyond what the person chooses to share.

## Questions for a core director (25 minutes)

| # | Question | What it tests (map field / kill criterion) |
|---|---|---|
| 1 | Walk me through the last time your core added, changed or dropped a sequencing service. What triggered it? | Compelling reason to buy (`core.reason`) |
| 2 | Who was involved? Who used it, who evaluated it, who approved the money, and who could have blocked it? | Target customer and economic buyer (`core.target`). This is the biggest gap in all our research |
| 3 | How was it paid for: capital request, recharge, a grant, or a vendor programme? How long did approval take? | Pricing, funding climate (`core.price`, `core.target`) |
| 4 | For plasmid checks specifically, where do your users go today: your core, Sanger, a mail-in service, a drop box? | The alternative (`core.alternative`); drop-box kill criterion |
| 5 | Do you host a mail-in drop box, or have you been asked to? Why or why not? | The channel question (cores as a channel for mail-in) |
| 6 | What would it take to keep plasmid users in-house rather than at a $15 mail-in service? Price, speed, outputs, consultation? | Expected vs augmented product (Levitt; the parity table) |
| 7 | How much routine volume would you need to run often enough to match next-day turnaround? | The volume condition (V064/V065 hypothesis) |
| 8 | When you added long reads, or if you did, how did you choose between ONT, PacBio and others? What evidence did you need? | Competition (`core.compete`); references |
| 9 | What did you need from the vendor that you didn't get: LIMS, billing templates, training, peer references? | Whole-product gaps (`core.gaps`) |
| 10 | Is your core listed in any vendor's service-provider programme? Would that matter to you? | ONT directory outreach gap (V065) |
| 11 | Looking back, would you make the same choice again? When would you not? | Outcome, limits of fit |

**Follow-up probes:** "Can you give me an example?", "What did that cost you in time?", "What happened next?" Count specifics (weeks, samples per week) only if the person offers them, and don't push for confidential numbers.

## Questions for a service provider (20 minutes, optional)

1. Why did you build your service on nanopore? What did you compare it against?
2. What would make you add PacBio or short-read capacity, or move volume to another platform?
3. What does ONT do for you today (pricing, support, certification, co-marketing), and what's missing?
4. Who are your customers: individual labs, cores, companies? Do cores refer work to you or compete with you?
5. Where do you see the next services growing: RNA-seq, bacterial genomes, methylation?

## After the call

- [ ] **Transcribe.** The tool's auto-transcript is fine, but read it against the recording.
- [ ] **Anonymize.** Replace the name with a role ("Core director, mid-size US research university"). Remove the institution, colleagues, vendor reps and exact budgets if they would identify anyone. Keep enough context to interpret the answers.
- [ ] **Save** as `final_package/interview_transcript_anonymized.md`. Raw files stay out of the repo.
- [ ] **Capture the baseline.** Before uploading the transcript, run Exchange 3 in `test_protocol.md` (the baseline) and save it.
- [ ] **Upload and rerun.** Upload the transcript and run Exchange 4.
- [ ] **Write the evidence note** (`evidence_note.md`):
  - the participant's role
  - what surprised us
  - which assumption changed
  - how the agent's answer changed
  - what we changed in the instructions or strategy

  Mark anything that only reflects this one person.
