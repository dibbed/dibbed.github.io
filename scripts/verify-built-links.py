#!/usr/bin/env python3
"""Check generated internal URLs and an explicit initial-transfer budget.

The separate periodic-table GitHub Pages project is not part of this build.
External URLs and JS-generated fragment targets are checked separately.
"""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin,urlparse,unquote
import gzip,json
ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/"dist"
ORIGIN="https://dibbed.github.io"
class Links(HTMLParser):
    def __init__(self):super().__init__();self.urls=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        for key in ("href","src","poster"):
            if key in a and a[key]:self.urls.append((tag,a[key],a))
def read(p):
    parser=Links();parser.feed(p.read_text(encoding="utf-8"));return parser
issues=[];checked=0;external=set()
for f in DIST.rglob("*.html"):
    relative=f.relative_to(DIST).as_posix()
    base=ORIGIN+"/"+(relative[:-10] if relative.endswith("index.html") else relative)
    for tag,url,attrs in read(f).urls:
        if url.startswith(("#","data:","mailto:","tel:","javascript:","blob:")):continue
        parsed=urlparse(urljoin(base,url))
        if parsed.scheme not in ("http","https"):continue
        if parsed.netloc!="dibbed.github.io" or parsed.path.startswith("/smart-periodic-table-fullstack/"):
            external.add(urljoin(base,url));continue
        p=DIST/unquote(parsed.path).lstrip("/")
        if p.is_dir():p=p/"index.html"
        checked+=1
        if not p.is_file():issues.append((relative,url))
assert not issues, f"Broken generated internal links: {issues[:30]}"
entry=read(DIST/"index.html")
assets=set()
for tag,url,attrs in entry.urls:
    if (tag=="script" and url.endswith(".js")) or (tag=="link" and attrs.get("rel") in ("stylesheet","modulepreload")):
        path=urlparse(urljoin(ORIGIN+"/",url)).path
        if path.startswith("/assets/") or path.startswith("/fonts/"):assets.add(path)
total=sum(len(gzip.compress((DIST/p.lstrip("/")).read_bytes(),mtime=0)) for p in assets)
assert total <= 230*1024, f"Initial JS/CSS gzip budget exceeded: {total} bytes"
print(json.dumps({"generated_html_files":len(list(DIST.rglob("*.html"))),"internal_link_references":checked,"external_unique_urls_not_checked_by_this_gate":len(external),"initial_js_css_gzip_bytes":total,"budget_bytes":230*1024},indent=2))
