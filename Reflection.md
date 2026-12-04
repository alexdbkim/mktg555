# Reflection

## Reflection (Jayson R. Sumabat)

> DRAFT by Claude in Jayson's voice, Dec 4. Jayson to edit.

Going into this project, I already knew the technical side of nanopore sequencing well, i.e., I do research in this field and use these platforms. However, I had never thought about ONT as a market, and sequencing is the market I am trying to break into, so this was a very useful exercise for me. Knowing how a pore reads DNA does not tell you who will pay for it, and Moore made that gap obvious. I would not say ONT has failed to cross the chasm, but I now read it as having crossed in some applications, where partners own the whole product, and not in others.

What worked was treating the map as something we kept revising. The daily web scans kept our data current, and our interview with a nanopore researcher pushed back on things I thought were solved, like accuracy. The main challenge was evidence. Most of what we had was desk research, and the interview never reached the buyer or price. If I did it again, I would record interviews and talk to a core director earlier.

Alex was a very useful partner. He set up our repo, kept the precis and checkpoints moving, and led the visual overhaul in V070 and V071. Since he came in without a sequencing background, he was the best test of whether the map made sense to non-experts, and his push for interactivity (criteria toggles, side-by-side comparisons, clear score labels) made it easier to read. He was also a pleasure to work with: responsive, honest about what he didn't follow, and easy to split work with.

I think ONT's product marketing and service-provider teams could use a tool like this quarterly to decide which segment to fund next, and which whole-product gaps to close before going after it.

## Reflection (Alex Kim)

This was a great project that we could experience what aspects and considerations to put into to come up with a strategy to cross the chasm. Thanks to my partner Jayson came up with Oxford Nanopore Technologies (ONT) which I had no awareness that DNA squencing technology is making an impressive advancement by easing the barrier of having a full blown lab to perform DNA sequencing which reminds me how personal computer was once a toy of geeky electronic hobbyists became every household item after crossing the chasm. 

During this project, given the subject domain was I am not familar with, I had to entirely rely on Jayson to provide direction and contents. In return, I put a lot of efforts to organize the contents such way that non domain experts could also understand the strategy we came up with. Our solution submitted is revision 71 went through major contents and visual overhaul. 

On content design side, I wanted to introduce interactivity as much as we could so that the audience can try out different criterion and side-by-side comparison which would help understanding the trade off each suggestion is making.

Jayson also came up with a way to pump latest data from the web daily basis that the content is being refreshed as we were building the solution which will be appealing to our audience, ONT.

Overall, I was very grateful and fortunate to partner with Jayson working closely on this project.

## AI Usage Statement

GitHub Copilot with GPT 6.1-Sol was used to build outcome. We ran over 70 iterations on the solution to make additonal improvements on our solution discussing with AI. Lots of visual presentation improvement were coded entirely by Copilot while Jayson and I were focusing on correctness and validity of the contents presented.

### Tools and their roles

- **GitHub Copilot:** The project records identify assistance with document conversion, synthesis, planning, and recommendations. Alex's available conversation history also documents assistance with the V071 interactive map's organization, score labels, navigation, and presentation. In this session, Copilot inspected project materials and drafted the reflection and AI disclosure.
- **Native Word generation capability through GitHub Copilot:** Created the initial Word draft of the reflection and disclosure. At Alex's request, Copilot subsequently wrote this Markdown version into the local repository.
- **Claude Code (desktop app):** The team's AI usage log records Jayson's use for source-pack research, research subagents, map development and revisions, checkpoint and final-package drafts, and sequencing-service-provider research. These are team-recorded uses, not a claim that Alex personally performed every activity.
- **Claude scheduled task, `ont-daily-market-scan`:** The repository records recurring desk research and market-scan updates. Automated research is not customer validation, and its findings require source checking.

### Exact prompts that materially shaped the work

The following prompts are reproduced from the available records, preserving their original wording and errors.

**Alex to GitHub Copilot - project context**

> first let's understand this project. read all the documents to build context. I will revise visual of the outcome in this session

This established the context for Alex's revisions to the project's interactive output.

**Alex to GitHub Copilot - interpreting scores**

> Next pins, what is this 3.14, 3.12, 2.54 means?

This prompted clarification that the numbers were weighted judgment-based scores, not adoption rates or evidence of a meaningful difference between closely ranked segments.

**Alex to GitHub Copilot - communicating scores**

> Label it like "Score 3.15" or 3.2 out of 5 so make it clear. Don't "x" on Small plasmid labs" circle. Also overall chart looks very daunting dull make it look more professional and engaging and clear

This shaped the score labels and presentation of the next-pin comparison.

**Alex to GitHub Copilot - connecting the hypothesis to its rationale**

> I don't think we need to keep the working beachhead hypothesis section at all, remove it but move the contents to the bottom 4 boxes. also I liked the arrows in the previous chart, ressurect them as it's going to be wider with left module removed

This shaped the organization of the scouting cards and expansion sequence.

**Jayson to Claude Code - making conceptual learning visible**

> is there ways you can highlight our learning more in the website? the primary grading is based on our understanding of the concepts especially about crossing the chasm so i wanted to make sure that is getting across

The team's log associates this prompt with the "What we learned" page.

**Jayson to Claude Code - challenging scores and strengthening research**

> i agree with 1 so do what you think is best. update the scores based on what you think is appropriate, if you need customer evidence go look through reviews of platforms using ONT or for ONT themselves. do research. we are planning to conduct interview next week. 3. i agree with this change, make .md file notes for future AI models that need to look at this. 4. critique baesed on the type of language you have seen me use for my writing, i trust your judgement. 5. its fine 6. is for next week 7. what does this mean. 8. do more indepth research on the sources provided. if you need to change the instructions to provide documentation about each source when research is done update the .md files as appropriate. you are free to accept any task for now since it is just website and reserach fixes

The team's log associates this prompt with V069, source auditing, revised desk-evidence scores, and a narrower expert-led core hypothesis.

**Alex to GitHub Copilot - drafting this reflection**

> write reflection for this assignment. I really don't know what to say but see repo and history and see what you can come up with. add Reflection (Alex Kim).docx This is Step 6 reflect. You need to use AI usage statement too write something now. I will review

This requested AI assistance with the reflection itself, including the AI usage statement.

**Alex to GitHub Copilot - requesting the local Markdown version**

> create MD in the working local repo this word doc things is super annoying

This requested the local Markdown deliverable instead of continuing with Word.

### Jayson's prompts to Claude Code (added Dec 4, recovered from session history)

Jayson's prompts were recovered from the local Claude Code session files, so they are exact, typos included. The full list, with what each produced, is in `final_package/ai_usage_log.md`. These are the ones that shaped the project:

**Choosing the company and lens (Nov 3)**

> read throughthe documentation in mktg555 and help me write an update precis. i think our idea is to focus on dna sequencing as the main topic and crossing the chasm be the focus for our project. if you need more details let me know

**Choosing an interactive format over a memo (Nov 4)**

> isnt a memo just a text file? this doesnt sound super interesting unless im misunderstanding what you mean

This led to the interactive beachhead map instead of a written memo.

**Handoff notes for future AI sessions (Nov 4)**

> can you also make a new folder dedicated to 'context_mds' focused on summarizing different chats we have had and write a .md file with what we discused in this chat [...] so another agent can read the files in that directory and have an idea of where to continue from

**Narrowing the lenses and setting up the daily scan (Nov 14)**

> the focus of the project should focus on 1 or maybe 2 of the lenses so not having all of them is find. what i think i want you to do is to -everyday until December 8 2026- run a broad scan of ONTs / other sequencing companies marketing material to help improve this webstie with relative data / infroamtion you need. if you need non business information feel free to add it as well.

This created the scheduled task `ont-daily-market-scan`, and set Moore as the primary lens with Levitt second.

**Asking where ONT has already crossed (Nov 14)**

> one thing to also consider that is missing is that ONT may have been considered to already have crossed the chasm, it might be worth thinking about in what aspects they have or havent. if you think this is worth another iteration go ahead and make it, do more research then iterate again till you are satisfied for the night

This became the crossed / not-crossed by application framing that the final map is built on.

**Bringing service providers into the market research (Nov 18)**

> if you havent done research on sequencing services that are using nanopore sequencing (like plasmid saurus) that should be involved in the market research or outreach of ONT as well.

This led to the service-provider research and, later, to cores as the recommended next pin.

**Turning the interview into V071 (Nov 23)**

> okay the main thing is the following then [seven paraphrased interview points] [...] can you make v71 with this feedback in mind. if there is any other concepts you think are missing let me know. make a document with this information in mind

This produced the anonymized interview notes, the draft evidence note and V071. Claude was told the notes came from memory, and labeled them as paraphrase rather than quotes.

**Drafting this reflection and statement (Dec 4)**

> have we been logging prompts? if not help me come up with the prompts for them. for the reflection, write it as if it was me with the language you have seen me use before. [...] ill make edits after

Claude drafted Jayson's reflection from his earlier journal writing and the project history. Jayson edited it before submission.

### Limits of this disclosure and draft

This statement reflects the available records, not a verified exhaustive account of every project session. Jayson's early-November Claude Code prompts were later recovered from session files and added to `final_package/ai_usage_log.md`. That log still has incomplete records of which outputs were retained or changed. Those gaps and any additional tools need team verification before submission; missing prompts have not been reconstructed and presented as exact quotations.

The reflection draws on documented project developments and Alex's recorded visual revisions. It does not claim that Alex conducted Jayson's interview, that interview notes are a verbatim transcript, or that the planned before-and-after agent exchanges and stranger testing have been completed. Personal interpretations and proposed future uses remain draft language for Alex to confirm.
