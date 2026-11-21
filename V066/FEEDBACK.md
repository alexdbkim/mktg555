# V066 review: ONT introduction

## What changed since V065

- Adds a plain-English ONT introduction as the first top-level tab, **Intro**, and the default opening page. Beachhead is now the second tab and starts directly with the strategic decision.
- Updates all seven page positions, Previous/Next navigation and deep links; the segment context ribbon stays hidden on Intro and Beachhead.
- Page navigation returns to the document top so the masthead stays visible above the tabs, while keyboard focus still moves to the destination heading.
- Shortens the introduction to a company summary and the marketing question.
- Explicitly frames the Intro question around crossing the chasm and selecting ONT's next research-use beachhead, with the whole product as the condition for adoption. The blended highlight panel sits directly below the heading and stays aligned with the checkpoint's targeting and adoption-barrier challenge.
- Uses a dark blue, two-column visual module with ONT's official 33-second MinION Mk1D product film, verified against the MinION page and Vimeo metadata (video 1035927800).
- Opening Intro loads the Vimeo film inline and requests muted autoplay, with its privacy option (`dnt=1`). Reduced-motion preferences keep the locally saved poster until manual playback. Watching requires internet access; View on ONT provides an official-page fallback. Closing the video, leaving Intro or resetting unloads the player.
- Playback waits for Vimeo's ready acknowledgement, confirms mute before requesting Play, and starts fresh when Intro is reopened. Player errors are shown beside the fallback link rather than silently ignored.
- The current app preview rejects automatic playback with `NotAllowedError` even after mute is confirmed. The player displays a manual-play message; browser autoplay policies cannot be overridden by this page.
- Stacks copy and media on mobile. The printed brief retains the video title and URL instead of the large thumbnail.
- Adds a three-card product showcase below the Intro module: MinION, GridION and PromethION, using official ONT images fetched November 18 and direct product-page links. Image sources and hashes are included in `assets/attribution.json`. Cards stack on mobile. The printed brief keeps the product names, descriptions and links without large images.
- Adds restrained CSS-only motion: 240 ms page fades, 360 ms product-card entrances staggered by 60 ms, and a 20% product-image zoom with a slight lift on hover or keyboard focus. Effects do not loop, respect reduced-motion preferences, and stay out of print.
- Moves the working beachhead hypothesis to the left of the adoption chart, preserving the wider chart column. On mobile, the hypothesis comes first.
- The Beachhead decision card reuses Intro's updated MinION product photograph.
- Simplifies Beachhead's main view to the selected hypothesis, chart and candidate choices. The hypothesis summary and validation question remain visible; compact Full reasoning and Sources links retain access to detail. Adoption questions and the application evidence table are permanently open, without fold controls. Adoption cards use large centered icons, solid borders and centered labels. The unclear "Click an application" instruction is removed. The two main cards match heights when side by side, and adoption-stage labels appear only once. No analysis, scores or strategy data are removed.
- Embeds stage labels in the graph beneath their markers, without a separate row of boxes. The selected label is emphasized; existing native button overlays keep stages clickable and keyboard-operable.
- Stage labels use soft, embedded pill buttons instead of underlines. Hover, focus and selection subtly highlight the pill and marker. Selecting a stage moves the active dot along the curve over 540 ms and fades the explanation out/in over 260 ms. Rapid clicks retarget from the current dot position; changing pages or chart modes cancels motion. Reduced-motion preferences switch stages immediately.
- Makes the adoption curve 25% taller to use more of the matched card height, with stage markers and click targets using the same geometry. Label sizes stay unchanged.
- Reserves the height of the tallest candidate's decision content at each screen width, keeping the hypothesis and chart stable when candidates change. Invisible, inert sizing copies preserve responsive wrapping without exposing duplicate content to assistive technology.
- The application-crossing introduction spans the full available width, without its earlier 900-pixel cap.
- R71 adds the technology overview and R72 the earlier technology explainer (checked November 18). R73 records the MinION product film used in Intro, checked November 20.
- Included in the offline folder, single-file export and printed decision brief. Scores and the recommendation are unchanged.

**Rebuild the single file:** `python3 -I tools/bundle_single_html.py V066 V066/beachhead_map_single.html`.

The V065 research findings and open decisions below are carried forward unchanged.

## V065 review: nanopore service providers

**Written:** November 18, 2026. Replaces `V064/FEEDBACK.md`; V064's open problems still apply (restated below).

## What changed since V064

The research asked who sells nanopore-based sequencing services and how they fit Moore's model. A research agent did the first pass, and I re-checked ONT's provider directory by hand (all 44 listings).

- **New section on Market signals: "Nanopore service providers: customer, channel and rival".**
  - **Directory figures:** 44 listings. 21 are academic, hospital or public institutes. 4 are in the US, and only one of those is academic (UCSD microbiome). Eurofins, GenScript and GENEWIZ aren't listed, though all three sell nanopore plasmid sequencing.
  - **Four roles:**
    - A customer ONT has already won: Industrial revenue £27.5m, +27.2% in FY2025; Plasmidsaurus claims $40M ARR (early 2025).
    - The channel that delivers the whole product.
    - A rival to cores, moving into RNA-seq and bacterial genomes.
    - A maturing pin: Industrial growth was 6.2% in H1 2026.
  - **Provider table:** nine providers, with services, price, other platforms and directory status.
  - **Risks:** multi-platform providers, PacBio Vega, MGI blocked only in Europe, thin margins.
  - **Proposed outreach:** labelled as a team proposal, not a finding.
- **Sources:** R63–R70 added (76 records).
  - The ONT directory was read in full by me.
  - Eurofins, GenScript, GENEWIZ, Source BioScience, ASeq and the FY2025 results were fetched by the agent.
  - GenomeWeb is snippet-only.
- **Core segment:**
  - The partners note adds the directory finding.
  - A new missing gap: US cores enrolled in ONT's programme.
- **First move:** now suggests a second conversation with a service provider.
- **Print brief:** includes the section.
- **Tested:**
  - The section renders.
  - No horizontal overflow on any of the six pages at 375px.
  - The print brief includes the new section and sources.
  - The only console error comes from the preview pane loading the file, not from the page.

## Why it matters for the call

ONT's routine-plasmid crossing happened by selling to service providers. That fits the existing verdict ("crossed where partners package the whole product"), but it sharpens two things:
1. **ONT's own programme already treats cores as service providers**, mostly outside the US. The "cores as next pin" idea could be framed as: *enroll US cores as certified providers for non-routine work* (methylation, ultra-long reads, full-length RNA). That would mean not fighting mail-in on $15 plasmids. This is a team decision; it would change the positioning and First move text.
2. **Provider concentration is a risk.** The biggest outsourcers run several platforms and aren't in ONT's directory.

## Open problems (carried from V064, plus new)

1. **Scores vs evidence.** A team decision, still open.
2. **"High-volume cores" vs "cores as certified providers for non-routine work":** pick a framing for the segment.
3. **Should service providers become a scored candidate segment, or stay as context?** They're currently context only (no scores), because scoring them is a team judgment.
4. **Crossing verdicts** need team sign-off.
5. **Next-pin map:** still only core→methylation and core→biopharma.
6. **Unresolved research:**
   - What was said at the Jefferies talk (the transcript's speaker names are wrong).
   - Certification prices.
   - Plasmidsaurus sample volume.
   - Quintara, Macrogen and SeqCenter pricing.

## Still blocking the grade

- **Agent and interview:** the no-code agent and the recorded interview. A provider interview is now a useful second conversation.
- **Five exchanges:** the five exchanges, including the before/after.

## How to rebuild

- **Data script:** `tools/v065_service_providers.py`, run once on a fresh copy of V064. It's a record: don't rerun it.
- **Single file:** `python3 -I tools/bundle_single_html.py V065 V065/beachhead_map_single.html`.
