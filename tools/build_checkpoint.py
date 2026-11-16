"""Build ProjectCheckpoint.md (numbered IEEE citations) and ProjectCheckpoint.html from tools/checkpoint_source.md.

Usage: python3 -I tools/build_checkpoint.py
Then: Chrome headless -> PDF, textutil -> DOCX (see the commands in the commit/README).
"""
import html, re, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "tools/checkpoint_source.md").read_text()

A = "Accessed: Nov. 14, 2026. [Online]. Available: "
REFS = {
    "vanparys": ('Oxford Nanopore Technologies, "Francis Van Parys outlines our priorities for customers in Oxford Nanopore\'s next phase of growth," 2026.', "https://nanoporetech.com/news/francis-van-parys-outlines-our-priorities-for-customers-in-oxford-nanopore-s-next-phase-of-growth"),
    "plasmidsaurus": ('Plasmidsaurus, "Whole plasmid sequencing."', "https://plasmidsaurus.com/plasmid"),
    "eurofins": ('Eurofins Genomics, "Whole plasmid sequencing."', "https://eurofinsgenomics.com/en/products/nanopore-sequencing/whole-plasmid-sequencing"),
    "ncstate": ('NC State University Genomic Sciences Laboratory, "Sunsetting Sanger sequencing and fragment genotyping," effective Feb. 2, 2026.', "https://research.ncsu.edu/gsl/?p=1471"),
    "onth1": ('Oxford Nanopore Technologies, "H1 2026 results presentation," Aug. 2026.', "https://nanoporetech.com/api/assets/f/196663/x/3eb76db2d2/ont-h1-26-results-presentation-final.pdf"),
    "guelph": ('University of Guelph Advanced Analysis Centre, "Plasmid & PCR amplicon sequencing."', "https://www.uoguelph.ca/aac/node/407"),
    "minion": ('Oxford Nanopore Technologies, "MinION."', "https://nanoporetech.com/products/sequence/minion"),
    "epi2me": ('Oxford Nanopore Technologies, "Clone validation," EPI2ME documentation.', "https://epi2me.nanoporetech.com/epi2me-docs/workflows/wf-clone-validation/"),
    "dorado": ('Oxford Nanopore Technologies, "Modified basecalling," Dorado documentation.', "https://software-docs.nanoporetech.com/dorado/latest/basecaller/mods/"),
    "africa": ('E. Bastug et al., "Utilization of Oxford Nanopore Technologies for infectious disease detection and surveillance in Africa: a scoping review," Access Microbiology, Jul. 15, 2025.', "https://pmc.ncbi.nlm.nih.gov/articles/PMC12263285/"),
    "onti": ('Oxford Nanopore Technologies, "Interim results for the six months ended 30 June 2026," Aug. 19, 2026.', "https://www.directorstalkinterviews.com/wp-content/uploads/2026/08/ont-interim-results-for-the-six-months-ended-30-june-2026-rns.pdf"),
    "vega": ('Pacific Biosciences, "PacBio announces faster runs, up to 50% more HiFi data, and new compliance controls for the Vega system," Aug. 5, 2026.', "https://www.pacb.com/press_releases/pacbio-announces-faster-runs-up-to-50-more-hifi-data-and-new-compliance-controls-for-the-vega-system/"),
    "pacbvega": ('Pacific Biosciences, "Vega benchtop system."', "https://www.pacb.com/vega/"),
    "illumina5b": ('Illumina, "Go big and go ome," Oct. 21, 2025.', "https://www.illumina.com/company/news-center/feature-articles/go-big-and-go-ome-ASHG-2025.html"),
    "sandiegomics": ('S. Baker, "The state of the DNA sequencing market: Incredibly boring excitement," SanDiegOmics, Jun. 1, 2026.', "https://sandiegomics.com/the-state-of-the-dna-sequencing-market-incredibly-boring-excitement/"),
}

order = []
for key in re.findall(r"\[@(\w+)\]", src):
    if key not in order:
        order.append(key)
unknown = [k for k in order if k not in REFS]
assert not unknown, unknown
unused = [k for k in REFS if k not in order]
num = {k: i + 1 for i, k in enumerate(order)}
body = re.sub(r"\[@(\w+)\]", lambda m: f"[{num[m.group(1)]}]", src)
refs_md = "\n\n".join(f"[{num[k]}] {REFS[k][0]} {A}[{REFS[k][1]}]({REFS[k][1]})" for k in order)
md = body.replace("@@REFERENCES@@", refs_md) + "\n"
(root / "ProjectCheckpoint.md").write_text(md)

# Word counts for the brief's limits
sections = re.split(r"\n(#{2,3} .*)\n", md)
counts = {}
for i in range(1, len(sections), 2):
    text = re.sub(r"\[\d+\]", "", sections[i + 1])
    counts[sections[i].lstrip("# ").strip()] = len(text.split())

# Minimal Markdown -> HTML (headings, paragraphs, bold, code, links, numbered lists)
def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\[(https?://[^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2">\1</a>', s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return s
out, in_list = [], False
for block in md.strip().split("\n\n"):
    b = block.strip()
    m = re.match(r"^(#{1,3}) (.*)$", b)
    if m:
        lvl = len(m.group(1)); out.append(f"<h{lvl}>{inline(m.group(2))}</h{lvl}>"); continue
    if re.match(r"^\d+\. ", b):
        items = re.split(r"\n(?=\d+\. )", b)
        out.append("<ol>" + "".join(f"<li>{inline(re.sub(r'^\d+\. ', '', it))}</li>" for it in items) + "</ol>"); continue
    cls = ' class="ref"' if re.match(r"^\[\d+\] ", b) else ""
    out.append(f"<p{cls}>{inline(b)}</p>")
page = f"""<!doctype html><html><head><meta charset="utf-8"><title>MKTG 555 Project Checkpoint - Oxford Nanopore</title>
<style>
@page {{ size: Letter; margin: 0.9in 0.9in; }}
body {{ font-family: Georgia, 'Times New Roman', serif; font-size: 11pt; line-height: 1.45; color: #111; max-width: 6.8in; margin: auto; }}
h1 {{ font-size: 18pt; margin: 0 0 6pt; }} h2 {{ font-size: 14pt; margin: 18pt 0 6pt; border-bottom: 1px solid #999; padding-bottom: 2pt; }}
h3 {{ font-size: 12pt; margin: 12pt 0 4pt; }} p {{ margin: 0 0 8pt; }} ol {{ margin: 0 0 8pt 18pt; padding: 0; }} li {{ margin-bottom: 4pt; }}
p.ref {{ font-size: 9.5pt; padding-left: 2.2em; text-indent: -2.2em; margin-bottom: 4pt; }} a {{ color: #1a4f8a; word-break: break-all; }}
code {{ font-family: Menlo, monospace; font-size: 9.5pt; }}
</style></head><body>
{chr(10).join(out)}
</body></html>"""
(root / "ProjectCheckpoint.html").write_text(page)

print("citations in order:", ", ".join(f"[{num[k]}] {k}" for k in order))
print("unused references:", unused or "none")
for k, v in counts.items():
    print(f"{v:4d}  {k}")
lens = [v for k, v in counts.items() if k[:2] in ("1.", "2.", "3.", "4.", "5.") and "-" in k]
print("audit total:", sum(lens))
