#!/usr/bin/env python3
"""Render the 1200x630 link-preview card for each note: notes/no-NN/og.png.

  uv run --with playwright python3 scripts/og-note.py 21 [22 ...]
  uv run --with playwright python3 scripts/og-note.py --all
  uv run --with playwright python3 scripts/og-note.py 22 --page /tmp/publish-note-dryrun.html   (render before publishing)

Reads the title and long date from the published notes/no-NN/index.html, lays them out in the
site's lemon page-head look (Arial headline, mono labels in the inlined JetBrains Mono),
and shrinks the headline until it fits three lines. Playwright's Chromium only; headless Chrome is guard-blocked.
"""
import base64, html, pathlib, re, sys
from playwright.sync_api import sync_playwright

SITE = pathlib.Path(__file__).resolve().parent.parent
FONT = lambda n: "data:font/woff2;base64," + base64.b64encode((SITE/f"lab/window/fonts/{n}.woff2").read_bytes()).decode()
E = lambda s: html.escape(s, quote=False)

CARD = """<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face { font-family: "JetBrains Mono"; src: url({jetbrains-mono}) format("woff2"); font-weight: 100 800; }
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #ffda13; color: #151510; font-family: Arial, Helvetica, sans-serif; }
.top, .bottom { position: absolute; left: 64px; right: 64px; display: flex; justify-content: space-between; align-items: center; }
.top { top: 40px; padding-bottom: 28px; border-bottom: 2px solid; }
.bottom { bottom: 44px; padding-top: 26px; border-top: 2px solid; }
.name { display: flex; align-items: center; gap: 14px; font-size: 34px; font-weight: bold; letter-spacing: -.055em; }
.micro { font: 700 20px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; }
h1 { position: absolute; left: 60px; top: 324px; transform: translateY(-50%); width: 1080px; margin: 0; font-weight: bold; line-height: .94; letter-spacing: -.07em; text-wrap: balance; }
</style></head><body>
<div class="top"><span class="name"><svg width="38" height="38" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="16" cy="16" r="7" fill="currentColor"/><circle cx="24" cy="8" r="4" fill="#ffda13"/></svg>Matthew Visher</span><span class="micro">No. {nn}</span></div>
<h1>{title}</h1>
<div class="bottom micro"><span>Notes from the Field</span><span>{date}</span></div>
</body></html>"""

FIT = """() => { const h = document.querySelector('h1');
  for (let px = 148; px >= 44; px -= 2) { h.style.fontSize = px + 'px';
    if (h.getBoundingClientRect().height <= 3 * px * .94 + 2 && h.getBoundingClientRect().height <= 330 && h.scrollWidth <= 1080) return px; }
  return 0; }"""

def fields(no, page_path=None):
    page = pathlib.Path(page_path or SITE/f"notes/no-{no:02d}/index.html").read_text()
    title = re.search(r'<h1 class="article-title">(.*?)</h1>', page, re.S).group(1)
    date = re.search(r'<span>([A-Z][a-z]+ \d{1,2}, \d{4})</span>', page).group(1)
    return html.unescape(title), date

def main():
    args = sys.argv[1:]; page = None
    if len(args) == 3 and args[0].isdigit() and args[1] == "--page":
        nos, page = [int(args[0])], args[2]
    elif args == ["--all"]:
        nos = sorted(int(p.name[3:]) for p in (SITE/"notes").glob("no-*") if p.name[3:].isdigit() and (p/"index.html").is_file())
    elif args and all(a.isdigit() for a in args):
        nos = [int(a) for a in args]
    else:
        sys.exit(__doc__)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630})
        for no in nos:
            title, date = fields(no, page)
            slots = {"jetbrains-mono": FONT("jetbrains-mono"),
                     "nn": f"{no:02d}", "title": E(title), "date": date}
            pg.set_content(re.sub(r"\{([a-z-]+)\}", lambda m: slots.get(m.group(1), m.group(0)), CARD))  # one pass: inserted text is never re-substituted
            pg.evaluate("document.fonts.ready.then(() => true)")
            if not pg.evaluate("[...document.fonts].every(f => f.status === 'loaded')"): sys.exit("fonts did not load")
            px = pg.evaluate(FIT)
            if not px: sys.exit(f"NO. {no:02d}: title does not fit at 44px")
            out = SITE/f"notes/no-{no:02d}/og.png"; out.parent.mkdir(exist_ok=True)
            pg.screenshot(path=str(out))
            print(f"  NO. {no:02d}  {px}px  {out.relative_to(SITE)}")
        b.close()

if __name__ == "__main__": main()
