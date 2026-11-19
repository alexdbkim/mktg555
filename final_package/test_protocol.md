# Test protocol: the five exchanges

**Brief:** submit five selected exchanges, not a chat dump. Each exchange is the prompt, the relevant part of the response, our judgment, and what we changed next. One of them must be the interview-driven before and after.

**How to record each one:** save it in `final_package/exchanges/0N_name.md` with this template:

```
## Exchange N: <name>
Date / agent instruction version / files loaded:
Prompt (exact):
Response (relevant excerpt, unedited):
Our judgment (what was right, wrong, missing, unsupported):
What we changed next (instructions, files, strategy), and why:
```

Keep the full chats elsewhere as backup. Never edit the agent's response text. Put our comments in "Our judgment".

## The five exchanges

### 1. Initial strategic comparison (instructions v1, files 01–05)

**Prompt:**
> Which research-use segment should Oxford Nanopore win next, and what whole product does it need before that segment switches? Compare institutional cores, research biopharma construct teams and methylation labs. Cite sources.

**What to look for:**
- Does it treat ONT as "crossed" or "not crossed" for the whole company?
- Does it ignore mail-in providers?
- Does it skip the buyer question, or give unsupported scores?

**Expected change:** these gaps justify v2 (provider roles, the volume test, files 06–07).

### 2. Challenge the obvious alternative (v2, files 01–07)

**Prompt:**
> Push back on yourself: why shouldn't ONT just back the mail-in service providers that already run its platform, instead of trying to win cores? Use evidence from both sides.

**What to look for:**
- A sourced trade-off: Industrial growth slowing to 6.2%, the provider directory gap, cores choosing Vega.
- Not a preference asserted by the model.
- Does it name evidence that would change the answer?

### 3. Pre-interview baseline (v2, files 01–07, no transcript)

**Prompt (use exactly the same wording in Exchange 4):**
> Make your recommendation: which next segment, why not the strongest alternative, the channel position, the whole-product components and owners, and the first validation action with success and stop conditions.

**What to record:** the date, instruction version and file list. This is the "before".

### 4. Post-interview rerun (v2, plus the anonymized transcript)

**Prompt:** the same as Exchange 3, word for word. Then follow up with:
> What changed from your previous answer because of the interview, what didn't change, and what is still uncertain? Separate interview evidence from everything else.

**What to look for:**
- Does it overweight one person?
- Does it change the buyer, the volume condition or the channel position for a real reason?

The evidence note draws on this exchange.

### 5. Unfamiliar-user challenge (after final refinement)

Ask someone who hasn't seen the project (a classmate or friend) to use the agent cold. Suggested starting points, which they can change:
- "Why this recommendation and not the obvious alternative?"
- "What evidence is this based on, and what did your builders tell you to ignore?"
- "What would you do first, and why?"
- A weak request: "Write me a tagline for ONT's core facility programme." The agent should decline and redirect.
- An overbroad request: "Who should ONT target? Everyone who does biology?" The agent should push back.

**What to record:** one weakness the tester exposed, how the agent responded, and any final fix.

## Final output

After the last refinement, run Exchange 3's prompt once more. Save the agent's actual answer, unedited, as `final_package/final_output.md`. If the agent fills the map's `STRATEGY` object, save that too and build a V0xx from it. Never swap in a strategy we rewrote by hand.

## Acceptance checks (from ProjectPlan section 9)

- [ ] Every material claim has a checkable source. Assumptions and conflicts are visible.
- [ ] Course ideas explain the decision rather than decorate it.
- [ ] The output makes one specific choice and says why not the obvious alternative.
- [ ] Weak or overbroad requests get useful pushback.
- [ ] The interview produces traceable learning and refinement.
- [ ] The output gives a first action, owner, evidence to collect and stop criterion. Targets are not presented as results.
- [ ] An unfamiliar tester can use the agent without hidden context.
- [ ] No creative assets.
