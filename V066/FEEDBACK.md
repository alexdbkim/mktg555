# V066 review: ONT introduction

## What changed since V065

- Adds a plain-English ONT introduction as the first top-level tab, **Intro**, and the default opening page. Beachhead is now the second tab and starts directly with the strategic decision.
- Updates all seven page positions, Previous/Next navigation and deep links; the segment context ribbon stays hidden on Intro.
- Page navigation returns to the document top so the masthead stays visible above the tabs, while keyboard focus still moves to the destination heading.
- Shortens the introduction to a company summary and the marketing question.
- Uses the checkpoint's specific challenge—selecting ONT's next research-use pragmatist segment and the whole product needed for switching—in a blended highlight panel directly below the Intro heading. This follows the assignment's targeting/segmentation and adoption-barrier focus rather than a general product-development question.
- Uses a dark blue, two-column visual module with the official ONT film "How Oxford Nanopore sequencing works" (64 seconds), verified against ONT's technology page and YouTube metadata.
- Saves the film thumbnail locally, with source and hash in `assets/attribution.json`. The video opens on YouTube rather than relying on an embed that can be blocked in local-file previews. No third-party requests occur on page load; watching requires internet access.
- Stacks copy and media on mobile. The printed brief retains the video title and URL instead of the large thumbnail.
- Adds a three-card product showcase below the Intro module: MinION, GridION and PromethION, using official ONT images fetched November 18 and direct product-page links. Image sources and hashes are included in `assets/attribution.json`. Cards stack on mobile. The printed brief keeps the product names, descriptions and links without large images.
- Adds restrained CSS-only motion: 240 ms page fades, 360 ms product-card entrances staggered by 60 ms, and a 20% product-image zoom with a slight lift on hover or keyboard focus. Effects do not loop, respect reduced-motion preferences, and stay out of print.
- Moves the working beachhead hypothesis to the left of the adoption chart, preserving the wider chart column. On mobile, the hypothesis comes first.
- The Beachhead decision card reuses Intro's updated MinION product photograph.
- Simplifies Beachhead's default view to the selected hypothesis, chart and candidate choices. The hypothesis summary and validation question remain visible without an expander; the redundant Compare button and repeated labels are removed. Compact Full reasoning and Sources links retain access to the full explanation and evidence. Adoption questions and the application evidence table remain expandable. The two main cards no longer stretch to the same height, and adoption-stage labels appear only once. No analysis, scores or strategy data are removed.
- Embeds stage labels in the graph beneath their markers, without a separate row of boxes. The selected label is emphasized; existing native button overlays keep stages clickable and keyboard-operable.
- Adds subtle link-colored underlines to stage labels. Hover and keyboard focus strengthen the underline and marker outline without adding boxes or motion.
- R71 adds the technology overview to the Evidence page; R72 adds the official film. Both were checked November 18, 2026.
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
