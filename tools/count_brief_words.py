"""Count words per section of a brief against the assignment limits.

Usage: python3 -I tools/count_brief_words.py final_package/problem_brief_v2_draft.md
Counts prose only: drops [n] citations, **[interview]** markers, headings and the blockquote header.
"""
import re, sys, pathlib

text = pathlib.Path(sys.argv[1]).read_text().split("## References")[0]
sections, cur = {}, None
for line in text.splitlines():
    if line.startswith("## Problem statement") or line.startswith("### "):
        cur = line.lstrip("# ").strip(); sections[cur] = []
    elif line.startswith("## "):
        cur = None
    elif cur and not line.startswith(">"):
        sections[cur].append(line)

def words(lines):
    s = " ".join(lines)
    s = re.sub(r"\*\*\[interview\]\*\*", "", s)
    s = re.sub(r"\[\d+\]", "", s)
    s = re.sub(r"[*_`]", "", s)
    return len([w for w in s.split() if re.search(r"\w", w)])

lens_total = 0
for name, lines in sections.items():
    n = words(lines)
    lo, hi = (150, 250) if name.startswith("Problem") else (100, 150)
    if not name.startswith("Problem"):
        lens_total += n
    print(f"{n:4d}  {'OK ' if lo <= n <= hi else 'FIX'}  ({lo}-{hi})  {name}")
print(f"{lens_total:4d}  {'OK ' if 500 <= lens_total <= 750 else 'FIX'}  (500-750)  five lenses total")
