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
        self.json_ld=[]
        self.in_json_ld=False
        self.links=set()
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="html":self.lang=a.get("lang")
        if tag=="title":self.title=True
        if tag=="a" and a.get("href"):self.links.add(a["href"])
        if tag=="script" and a.get("type")=="application/ld+json":self.in_json_ld=True
        if tag=="meta":
            key=a.get("name") or a.get("property")
            if key:self.meta[key]=a.get("content","")
        if tag=="link" and a.get("rel")=="canonical":self.canonical.append(a.get("href"))
        if tag=="link" and a.get("rel")=="alternate" and "hreflang" in a:self.alternates[a["hreflang"]]=a.get("href")
    def handle_data(self,data):
        if self.in_json_ld:self.json_ld.append(json.loads(data))
    def handle_endtag(self,tag):
        if tag=="script":self.in_json_ld=False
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
identity=json.loads((dist.parent/"src/data/identity.json").read_text(encoding="utf-8"))
expected_links={link["url"] for link in identity["links"]}
for path in ["/","/fa/"]:
    page=parse(path)
    profiles=[schema for schema in page.json_ld if schema.get("@type")=="ProfilePage"]
    assert len(profiles)==1,(path,profiles)
    person=profiles[0]["mainEntity"]
    assert person["@type"]=="Person" and person["@id"]==origin+"/#person",path
    assert person["name"]==identity["name"] and person["alternateName"]==identity["alternateName"],path
    assert set(person["sameAs"])==expected_links and expected_links<=page.links,path
    assert "ItsDibbed" in page.meta.get("og:title",""),path

# About and creator entrypoints must resolve to the exact same Person entity.
for path in ["/about/","/fa/about/","/creator/","/fa/creator/"]:
    page=parse(path)
    schemas=[schema for schema in page.json_ld if schema.get("@type") in ("AboutPage","WebPage")]
    assert len(schemas)==1,(path,schemas)
    person=schemas[0].get("mainEntity")
    assert person and person.get("@type")=="Person",path
    assert person.get("@id")==origin+"/#person",path
    assert person.get("name")==identity["name"],path
    assert person.get("alternateName")==identity["alternateName"],path
    assert set(person.get("sameAs",[]))==expected_links,path
    assert "ItsDibbed" in page.meta.get("og:title",""),path

print(json.dumps({"metadata_routes_verified":checked,"identity_profiles_verified":2,"about_creator_pages_verified":4}))
