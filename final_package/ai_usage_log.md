# AI usage log (draft source for final package item 8)

**Brief:** disclose every AI tool used beyond the agent itself, and the exact prompts that materially shaped the work. This file is a running log. The final statement should be written by Alex and Jayson from it.

**Rules for this log:**
- Record prompts **verbatim**. Add a one-line note on what the tool produced and what we kept or changed.
- Fill each gap from the session history of the tool that was used. Don't reconstruct prompts from memory and present them as exact.

## Tools used (known so far)

| Tool | Used for | Evidence |
|---|---|---|
| GitHub Copilot | Early document conversion, synthesis and planning (per `ProjectPlan.md` §10) | ProjectPlan.md |
| Claude Code (desktop app) | Research subagents for the source pack, beachhead map versions V001–V066, checkpoint drafting and formatting, daily market scans, service-provider research, final-package drafts | Git history (jaysumabat, Nov 3 – Dec 4); session prompts below |
| Claude scheduled task `ont-daily-market-scan` | Daily web scan, Nov 14 – Dec 8, writing to `research_scans/` | `research_scans/`, scan commits |
| GitHub Copilot (GPT 6.1-Sol), Alex | V070–V071 visual overhaul, score labels, comparison view, reflection draft | Alex's AI statement in `Reflection.md` |

## Log by session

### Nov 3–16: earlier Claude Code sessions (Jayson)

Recovered on Dec 4 from the local Claude Code session files, so these are **verbatim**, typos included. Dates are Seattle time. Housekeeping prompts ("Commit and push", "push to main") are listed but not annotated.

**Nov 3: precis**
- a. "read throughthe documentation in mktg555 and help me write an update precis. i think our idea is to focus on dna sequencing as the main topic and crossing the chasm be the focus for our project. if you need more details let me know"
  - **Produced:** the first precis draft (ONT, with Moore as the lens).
- b. "make it sound more personable and dont use our names. Write a precis of 100–200 words naming your company, product, or service and the marketing challenge you think you see. [...assignment text pasted...] here is the instructions again. as a reminder. go ahead and make edits"
  - **Produced:** the revised precis that was approved.
- c. "great i think this reads better, can you push your changes to github since its SSH based" / "no just send it through main and good dont track DS_Store put it in a git ignore"

**Nov 4: choosing the format and starting research**
- d. "can you help me get started on this project now that the precis you helped us right got approved? what do you think would be a good format for the assignment? if you need the assignment again let me know"
  - **Produced:** format options, starting with a memo.
- e. "isnt a memo just a text file? this doesnt sound super interesting unless im misunderstanding what you mean"
  - **Produced:** the interactive beachhead-map idea instead.
- f. "this sounds a little fun, can you draft up something. it can belong in the parent directory. can you also make a new folder dedicated to 'context_mds' focused on summarizing different chats we have had and write a .md file with what we discused in this chat (minus stuff like pushing stuff to github cause that was just for convinence) so another agent can read the files in that directory and have an idea of where to continue from"
  - **Produced:** the first map mockup and the `context_mds/` handoff folder.
- g. "so im confused what this website is trying to do can you explain to me?" / "so would we need to code up an agent? how would it work"
  - **Produced:** explanations of how the map and the agent fit together.
- h. "add this to the context notes. also begin doing research to help train the agent ig"
- i. "dont draft yet, can you get an agent to do research on the internet focused on crossing the chasm"
  - **Produced:** research subagents and the first source-pack files.
- j. "Commit and push first" / "Yes, update the map" / "Yes, push to main" / "is the research from the business side on the github"
- k. "go through this directory and catch up on what is going on for this project. there are subdirectories with notes and research can yyou provide feedback to improve teh project"
  - **Produced:** feedback on the project; the map aligned with Moore's checklist.

**Nov 14: map versions and the daily scan**
- l. "can you go through this directory, look at the .md files that are meant to help you with context, provide me a summary about what we are working on and help me expand on this final project. as a quick reminder, this is a entrepreneurship marketing final focused on using a frame work for our class to make some product / project about ONT nanopore sequencing"
- m. "how is our drafts that we are prepping to submit going"
- n. "what do you think of version 60 so far, i think there are ways to improve it. the course instructor definition of an agent COULD be an html file that highlights our knowlege and shows that we used what we learned in class to come up with something interactive while highlight ing stuff."
- o. "the focus of the project should focus on 1 or maybe 2 of the lenses so not having all of them is find. what i think i want you to do is to -everyday until December 8 2026- run a broad scan of ONTs / other sequencing companies marketing material to help improve this webstie with relative data / infroamtion you need. if you need non business information feel free to add it as well."
  - **Produced:** the scheduled task `ont-daily-market-scan` (its standing instructions live in the task's `SKILL.md`), and the decision to use Moore first and Levitt second.
- p. "Run it now" / "afte this first round of research, lets build v61 to improve on stuff" / "is the scan finished and did you run it"
  - **Produced:** the first scan and V061.
- q. "provide a .md file with feedback or criticism about this verison in its directory so that the next person/ claude who iterates on this has thoughts on where to proceed from here"
  - **Produced:** the per-version `FEEDBACK.md` habit.
- r. "one thing to also consider that is missing is that ONT may have been considered to already have crossed the chasm, it might be worth thinking about in what aspects they have or havent. if you think this is worth another iteration go ahead and make it, do more research then iterate again till you are satisfied for the night"
  - **Produced:** the crossed / not-crossed by application framing the final map is built on (V062–V063).
- s. "go commit and write your summary" / "what do you mean by a PR, just push to main brain"

**Nov 16: checkpoint**
- t. [checkpoint instructions pasted: problem brief, five-lens audit, first agent-instructions draft] "here is the assignment due in 3 hours, can you prep my submission for todays assignment relating to this project"
  - **Produced:** the checkpoint document draft.
- u. "Commit and push"

### Nov 18: Claude Code session (Jayson)

These are the user prompts, exactly as typed:

1. "has there been any daily market checks and can you continue improving on this project. if needed go back through and get everything added to context again"
   - **Produced:** a summary of the Nov 14–18 scans and V064, which applies the Nov 15–18 scans. Eight key pages were re-fetched and two scan claims corrected. Low-confidence items were skipped. Scores were left unchanged as a team decision.
2. "has stuff been pushing to github after each scan"
   - **Produced:** confirmation that scans did not commit or push.
3. "have scans get pushed, and we will handle actual checkpoints get pushed manually"
   - **Produced:** the scheduled task now commits and pushes `research_scans/` only. The Nov 17–18 scans were pushed.
4. "push the newest version as well if you think the changes are good. if you havent done research on sequencing services that are using nanopore sequencing (like plasmid saurus) that should be involved in the market research or outreach of ONT as well."
   - **Produced:** V064 pushed. A research subagent studied nanopore service providers, and ONT's provider directory was re-read by hand (44 listings, 4 in the US). This became V065.
5. "great if there is anything to push go ahead and push it"
   - **Produced:** nothing new to push.
6. "since i have some free time can you go through and think of areas for improvement or that are incomplete and start filling in those areas. once you are at a satisfactory level, please go ahead and push the latest versions"
   - **Produced:**
     - Agent source files 06 and 07.
     - This `final_package/` folder: instructions v2, interview guide, test protocol, register and this log.
     - V066 (next-pin map).

7. "what is our current status"
   - **Produced:** a status summary.
8. "go forward and build with that you think is needed so far, ill get feedback in a bit"
   - **Produced:**
     - The revised brief draft.
     - The open-house prep.
     - The agent upload bundle.
     - The interview outreach plan. A research subagent found Seattle cores; the Fred Hutch and MGH rates were checked by hand.
     - V067: core price parity.

9. "why no agent portion"
   - **Produced:** an explanation of why the agent must be built in the team's own account.
10. "can you push changes and updates"
    - **Produced:** nothing new to push.
11. "is there ways you can highlight our learning more in the website? the primary grading is based on our understanding of the concepts especially about crossing the chasm so i wanted to make sure that is getting across"
    - **Produced:** V068, the "What we learned" page. It needs the team's own wording.

12. "can you put v68 in the browse with claude window so i can sinspect it"
    - **Produced:** V068 opened in the browser pane.
13. "what improvements do you think are needed on the content front so far"
    - **Produced:** a ranked list of eight content gaps.
14. "i agree with 1 so do what you think is best. update the scores based on what you think is appropriate, if you need customer evidence go look through reviews of platforms using ONT or for ONT themselves. do research. we are planning to conduct interview next week. 3. i agree with this change, make .md file notes for future AI models that need to look at this. 4. critique baesed on the type of language you have seen me use for my writing, i trust your judgement. 5. its fine 6. is for next week 7. what does this mean. 8. do more indepth research on the sources provided. if you need to change the instructions to provide documentation about each source when research is done update the .md files as appropriate. you are free to accept any task for now since it is just website and reserach fixes"
    - **Produced:** V069. One research subagent gathered published customer evidence (file 08); two subagents audited 46 sources; the main session re-read the four pages that changed the call. Framing B was chosen, then sharpened to expert-led work after Plasmidsaurus's custom and genome pages were confirmed. Scores re-set with a "desk" tag, notes condensed (history kept), a "Where Moore's model strains" critique drafted in Jayson's journal voice, a source register and documentation standard written, and the daily-scan instructions updated to follow it.
15. "what is the status of the background processes going on right now and is there anything needed on my end"
    - **Produced:** a status update.

16. "can you boot up the html"
    - **Produced:** V070 served on localhost and opened in the browser pane.
17. "i accidentally didnt record my zoom meeting but i had a transcript running, is there anyway to retrieve that transcript or is it lost"
    - **Produced:** a check of local Zoom folders (nothing found) and where to look in Zoom.
18. "okay the main thing is the following then [seven interview points] ... can you make v71 with this feedback in mind. if there is any other concepts you think are missing let me know. make a document with this information in mind"
    - **Produced:** `interview_notes_anonymized.md` (the seven points, labeled as notes from memory), a draft `evidence_note.md`, and V071. The full prompt with the seven points is in the session history.

19. "Yes, push it" (after V071)
20. "their role is a researcher who is also a marketing student in my class. they do research using ONTs platform as well as custom nanopores. they are in [lab names removed to keep the participant anonymous] group so they can be considered an expert in the field" / "they give consent"
    - **Produced:** the participant's role and consent added to the interview notes and evidence note, without the lab name.
21. "interview date was Nov 23 2026, call length around 45 minutes"
    - **Produced:** date and length added to the notes, the evidence note and the V071 source label.
22. Dec 4: [brief items 7 and 8 pasted] "I think we are missing these two things. have we been logging prompts? if not help me come up with the prompts for them. for the reflection, write it as if it was me with the language you have seen me use before. can focus on how my expertise on the technical side made this a very useful exercise on how to think abotu a market i am tryign to break in to. discuss how alex was a very useful partner in various ways (look at his contributions) and how he was a pleasure to work with. ill make edits after"
    - **Produced:** the Nov 3–16 prompts above, recovered from session files; a draft of Jayson's reflection and his part of the AI usage statement in `Reflection.md`, for Jayson to edit.

**What we kept or changed:** to fill by the team.

## Prompts to the agent itself

These go in the process trail (item 5), not here. See `test_protocol.md`.
