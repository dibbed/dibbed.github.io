#!/usr/bin/env python3
"""Verify generated metadata for the bilingual portfolio and standalone case pages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import json
import xml.etree.ElementTree as ET

dist=Path(__file__).resolve().parents[1]/"dist"
origin="https://dibbed.github.io"
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta={}
        self.canonical=[]
        self.alternates={}
        self.lang=None
        self.title=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="html":self.lang=a.get("lang")
        if tag=="title":self.title=True
        if tag=="meta":
            key=a.get("name") or a.get("property")
            if key:self.meta[key]=a.get("content","")
        if tag=="link" and a.get("rel")=="canonical":self.canonical.append(a.get("href"))
        if tag=="link" and a.get("rel")=="alternate" and "hreflang" in a:self.alternates[a["hreflang"]]=a.get("href")
def parse(path):
    p=Page()
    p.feed((dist/path.lstrip("/")/"index.html").read_text(encoding="utf-8"))
    return p
routes=[el.text for el in ET.parse(dist/"sitemap.xml").getroot().findall("{*}url/{*}loc")]
checked=0
for url in routes:
    path=urlparse(url).path
    if path.startswith("/guides/"):continue # MkDocs owns its metadata
    page=parse(path)
    assert page.lang==("fa" if path.startswith("/fa/") else "en"),path
    assert page.title and page.canonical==[url],(path,page.canonical)
    assert page.meta.get("description"),path
    assert len(page.meta["description"])<=165,(path,len(page.meta["description"]))
    for key in ["og:title","og:description","og:image","og:url"]:
        assert page.meta.get(key),(path,key)
    assert page.meta["og:url"]==url,path
    image=urlparse(page.meta["og:image"])
    assert image.netloc=="dibbed.github.io" and (dist/image.path.lstrip("/")).is_file(),path
    if path!="/fa/guides/":
        for lang,alternate in page.alternates.items():
            if lang not in ("en","fa"):continue
            peer=parse(urlparse(alternate).path)
            assert peer.alternates.get("fa" if path.startswith("/fa/") else "en")==url,(path,alternate)
        assert {"en","fa"}<=page.alternates.keys(),path
    checked+=1
print(json.dumps({"metadata_routes_verified":checked}))
