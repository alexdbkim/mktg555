# AI usage log (draft source for final package item 8)

**Brief:** disclose every AI tool used beyond the agent itself, and the exact prompts that materially shaped the work. This file is a running log. The final statement should be written by Alex and Jayson from it.

**Rules for this log:**
- Record prompts **verbatim**. Add a one-line note on what the tool produced and what we kept or changed.
- Fill each gap from the session history of the tool that was used. Don't reconstruct prompts from memory and present them as exact.

## Tools used (known so far)

| Tool | Used for | Evidence |
|---|---|---|
| GitHub Copilot | Early document conversion, synthesis and planning (per `ProjectPlan.md` §10) | ProjectPlan.md |
| Claude Code (desktop app) | Research subagents for the source pack, beachhead map versions V001–V066, checkpoint drafting and formatting, daily market scans, service-provider research, final-package drafts | Git history: commits by jaysumabat, Nov 3–18 |
| Claude scheduled task `ont-daily-market-scan` | Daily web scan, Nov 14 – Dec 8, writing to `research_scans/` | `research_scans/`, scan commits |
| Others (Alex's tools?) | **To fill** | |

## Log by session

### Nov 1–16: earlier sessions (to fill)

Fill these in from Claude Code session history and Copilot chat history:
- **Nov 3–4:** precis draft, source pack (four research subagents), map mockup.
- **Nov 4:** aligning the map with Moore's checklist.
- **Nov 14:** checkpoint, V001–V063, scheduled scan setup.
- **Nov 16:** checkpoint revision.

Commits `fd71bf3`, `182ef35`, `bc43f3b`, `2362f02` and `8c87604` mark the outputs.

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

**What we kept or changed:** to fill by the team.

## Prompts to the agent itself

These go in the process trail (item 5), not here. See `test_protocol.md`.
