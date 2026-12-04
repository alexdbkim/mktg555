"""Inline a V0xx folder's CSS, JS, fonts and images into one self-contained HTML file."""
import base64, re, sys, pathlib
from html import escape

folder = pathlib.Path(sys.argv[1])
out = pathlib.Path(sys.argv[2])
html = (folder / "beachhead_map.html").read_text()
mime = {".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png"}

def data_uri(path):
    return f"data:{mime[path.suffix]};base64," + base64.b64encode(path.read_bytes()).decode()

def inline_css(m):
    css_path = folder / m.group(1)
    css = css_path.read_text()
    css = re.sub(r'url\("([^"]+)"\)', lambda u: f'url("{data_uri(css_path.parent / u.group(1))}")', css)
    return f"<style>\n{css}\n</style>"

html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_css, html)
html = re.sub(r'<script src="([^"]+)"></script>',
              lambda m: "<script>\n" + (folder / m.group(1)).read_text().replace("</script", "<\\/script") + "\n</script>", html)
html = re.sub(r'<img src="(assets/[^"]+)"', lambda m: f'<img src="{data_uri(folder / m.group(1))}"', html)
html = re.sub(r'(?<=["(])assets/([\w-]+\.(?:webp|png|svg))', lambda m: data_uri(folder / "assets" / m.group(1)), html)
# Footer links to local files that won't travel with a single file
html = html.replace('<a href="review.html">Revision &amp; bug review</a>', "")
credits = escape((folder / "assets/attribution.json").read_text())
license_text = "\n".join(
    escape(line.rstrip()) for line in (folder / "assets/OFL.txt").read_text().splitlines()
)
html = html.replace(
    '<a href="assets/attribution.json">Asset credits</a>',
    '<details style="max-width:100%;min-width:0"><summary>Asset credits and font license</summary>'
    f'<pre style="white-space:pre-wrap;overflow-wrap:anywhere">{credits}</pre>'
    '<h3>Noto Sans: SIL Open Font License</h3>'
    f'<pre style="white-space:pre-wrap;overflow-wrap:anywhere">{license_text}</pre></details>'
)
out.write_text(html)
print(out, round(out.stat().st_size / 1024), "KB")
