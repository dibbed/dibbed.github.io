#!/usr/bin/env python3
"""Generate role-specific CVs from the shared, reviewed portfolio registry.

English PDFs: PyMuPDF. Persian PDF: Playwright Chromium with an RTL-capable font.
Install: pip install pymupdf playwright; python -m playwright install chromium.
No employer names, client identities, employment dates or metrics are invented.
"""
from pathlib import Path
import argparse, base64, hashlib, html, json
import fitz

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src/data/portfolio-content.json"
PUBLIC = ROOT / "public"
MANIFEST = PUBLIC / "resume-manifest.json"
DATA = json.loads(SOURCE.read_text(encoding="utf-8"))
P = DATA["profile"]
PROJECTS = {p["name"]: p for p in DATA["projects"]}
W,H=fitz.paper_size("a4")
M=42
INK=(.11,.16,.23)
MUTED=(.29,.35,.42)
ACC=(.02,.37,.46)
RULE=(.81,.85,.89)

def text(p,x,y,s,size=10,bold=False,color=INK,url=None):
    face="hebo" if bold else "helv"
    p.insert_text((x,y),s,fontsize=size,fontname=face,color=color)
    width=fitz.get_text_length(s,fontname=face,fontsize=size)
    if url:
        p.insert_link({"kind":fitz.LINK_URI,"from":fitz.Rect(x,y-size-2,x+width,y+2),"uri":url})
    return width

def para(p,s,y,x=M,size=10.8,leading=15,color=INK):
    lines=[]; line=""
    for word in s.split():
        trial=(line+" "+word).strip()
        if line and fitz.get_text_length(trial,fontname="helv",fontsize=size)>W-M-x:
            lines.append(line);line=word
        else: line=trial
    if line: lines.append(line)
    for line in lines: text(p,x,y,line,size,color=color);y+=leading
    return y

def section(p,label,y):
    text(p,M,y,label.upper(),11,True,ACC)
    p.draw_line((M,y+5),(W-M,y+5),color=RULE,width=.6)
    return y+23

def bullet(p,s,y):
    text(p,M+1,y,"-",10,color=ACC)
    return para(p,s,y,M+12,11,15)+5

def english(cfg):
    key=cfg["key"]; doc=fitz.open();p=doc.new_page(width=W,height=H)
    title={"backend":"PYTHON BACKEND ENGINEER | AI & AUTOMATION",
           "ai":"AI INFRASTRUCTURE & PYTHON ENGINEER",
           "research":"PSYCHOLOGY STUDENT | COMPUTATIONAL RESEARCH"}[key]
    text(p,M,57,P["name"],25,True)
    text(p,M,77,title,11,True,ACC)
    text(p,M,96,P["location"],9.8,color=MUTED)
    text(p,M+135,96,P["email"],9.8,color=ACC,url="mailto:"+P["email"])
    text(p,M,112,P["github"],9.8,color=ACC,url="https://"+P["github"])
    text(p,M+143,112,"dibbed.github.io",9.8,color=ACC,url=P["site"])
    text(p,M+286,112,P["telegram"],9.8,color=ACC,url="https://"+P["telegram"])
    p.draw_line((M,124),(W-M,124),color=RULE,width=.8)
    y=145
    summary={
      "backend":"Python backend developer with independent client work in subscription services, order workflows, Telegram systems and operational automation. Experienced with asynchronous Python, SQL databases and Redis. Open to full-time and freelance roles.",
      "ai":"Python developer building tools that connect AI to real software and data: MCP computer-use tools, tenant-scoped retrieval and multilingual speech synthesis. Focused on controlled execution, isolation and reproducible evaluation.",
      "research":"Psychology student combining cognitive measurement with Python-based analysis. My research examines how reaction-time scoring and response sequences affect interpretation of behavioral data. Exploratory work; not peer reviewed."
    }[key]
    y=para(p,summary,y,size=11,leading=15.8)+9
    if key!="research":
        y=section(p,"Independent / freelance engineering",y)
        for exp in DATA["experience"]:
            y=bullet(p,exp["description"]["en"],y)
        y+=4
    else:
        y=section(p,"Research interests & methods",y)
        y=para(p,"Cognitive measurement and secondary-data analysis: paired Stroop/Flanker scores, 10% tail trimming and ICC(A,1); context-conditioned adjacency of slow correct Go responses in public stop-signal datasets. Reproducible protocols and aggregate results, with explicit uncertainty.",y)+7
    y=section(p,"Selected projects" if key!="research" else "Selected exploratory studies & software",y)
    for name in cfg["projects"]:
        project=PROJECTS[name]
        text(p,M,y,name,12,True,ACC,url="https://github.com/dibbed/"+project["repo"])
        y+=17
        y=para(p,project["cv"],y,size=11,leading=15.3)+8
    y+=2
    y=section(p,"Technical skills",y)
    groups=["backend","data","systems","frontend"] if key!="research" else ["backend","data"]
    for group in groups:
        y=para(p,DATA["skills"][group],y,size=10.5,leading=14.7)
    if key=="research": y=para(p,"Reaction-time analysis | reproducibility | reliability estimation",y,size=9.5)
    y+=7
    y=section(p,"Education",y)
    for e in DATA["education"]:
        y=para(p,e["en"]+" - "+e["institution"],y,size=10.4,leading=14.7)
    y=para(p,"Persian: native | English: technical documentation and communication",y,size=10,leading=14.1,color=MUTED)
    if y>H-42: raise RuntimeError(f"{key} overflows: {y}")
    p.draw_line((M,H-34),(W-M,H-34),color=RULE,width=.6)
    text(p,M,H-20,"ALI KHALILI  |  Reviewed "+DATA["reviewed"],8.1,color=MUTED)
    doc.set_metadata({"title":"Ali Khalili | "+cfg["title"]["en"],"author":"Ali Khalili","subject":"Role-specific resume; source-linked project evidence"})
    doc.save(str(PUBLIC/cfg["file"]),garbage=4,deflate=True,clean=True,no_new_id=True)
    doc.close()

def persian(cfg):
    from playwright.sync_api import sync_playwright
    esc=html.escape
    project_html="".join(f'<div class="project"><a dir="ltr" href="https://github.com/dibbed/{esc(PROJECTS[n]["repo"])}">{esc(n)}</a><p>{esc(PROJECTS[n].get("cvFa", PROJECTS[n]["summary"]["fa"]))}</p></div>' for n in cfg["projects"])
    exp_html="".join(f'<li>{esc(e["description"]["fa"])}</li>' for e in DATA["experience"])
    edu_html="".join(f'<p>{esc(e["fa"])} | {esc(e["institutionFa"])}</p>' for e in DATA["education"])
    skills_html="".join(f'<p dir="ltr" class="skills">{esc(v)}</p>' for v in DATA["skills"].values())
    # Use the same reviewed OFL assets as the website; no OS/network font dependency.
    font_dir=PUBLIC/"fonts"
    latin=base64.b64encode((font_dir/"vazirmatn-latin-wght-normal.woff2").read_bytes()).decode()
    arabic=base64.b64encode((font_dir/"vazirmatn-arabic-wght-normal.woff2").read_bytes()).decode()
    page_html=f'''<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>Ali Khalili | Persian CV</title>
<style>@font-face{{font-family:Vazirmatn;src:url(data:font/woff2;base64,{latin}) format("woff2");font-weight:100 900;unicode-range:U+0000-024F,U+2000-206F}}@font-face{{font-family:Vazirmatn;src:url(data:font/woff2;base64,{arabic}) format("woff2");font-weight:100 900;unicode-range:U+0600-06FF,U+0750-077F,U+0870-089F,U+08A0-08FF,U+200C-200F,U+FB50-FDFF,U+FE70-FEFF}}@page{{size:A4;margin:13mm 16mm}}*{{box-sizing:border-box}}body{{font-family:Vazirmatn,"Segoe UI",Tahoma,"Noto Sans Arabic",sans-serif;font-size:11pt;color:#1b2736;line-height:1.53}}h1{{font-size:23pt;margin:0;color:#142337}}h2{{font-size:12pt;color:#075e74;border-bottom:1px solid #d6e0e6;margin:9px 0 4px;padding-bottom:2px}}p{{margin:3px 0}}a{{color:#075e74;text-decoration:none}}ul{{margin:4px 0;padding-right:18px}}li{{margin:4px 0}}.contact{{direction:ltr;display:flex;flex-wrap:wrap;gap:6px 15px;font-size:9pt;margin:8px 0}}.project{{margin:5px 0}}.project a{{font-weight:600;display:inline-block}}.skills{{font-size:9.6pt;text-align:right}}footer{{border-top:1px solid #d6e0e6;color:#4b596a;font-size:8.5pt;margin-top:8px;padding-top:4px}}</style>
<h1>علی خلیلی</h1><p style="font-size:13pt;color:#075e74;font-weight:600">توسعه‌دهنده بک‌اند پایتون | هوش مصنوعی و اتوماسیون</p>
<p>گرگان، ایران | {esc(P["availability"]["fa"])}</p><div class="contact"><a href="mailto:{esc(P["email"])}">{esc(P["email"])}</a><a href="https://{esc(P["github"])}">{esc(P["github"])}</a><a href="{esc(P["site"])}">dibbed.github.io</a><a href="https://{esc(P["telegram"])}">{esc(P["telegram"])}</a></div>
<p>{esc(P["summary"]["fa"])}</p><h2>تجربه مستقل و فریلنسری</h2><ul>{exp_html}</ul><h2>پروژه‌های منتخب</h2>{project_html}<h2>مهارت‌های فنی</h2>{skills_html}<h2>تحصیلات</h2>{edu_html}<p>فارسی: زبان مادری | انگلیسی: ارتباط و مستندات فنی</p><footer>تاریخ بررسی: <span dir="ltr">{DATA["reviewed"]}</span></footer></html>'''
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True)
        page=browser.new_page()
        page.set_content(page_html)
        page.evaluate("document.fonts.ready")
        page.pdf(path=str(PUBLIC/cfg["file"]),prefer_css_page_size=True,print_background=True)
        browser.close()

def text_export(cfg):
    key=cfg["key"]
    if key!="fa":
        with fitz.open(PUBLIC/cfg["file"]) as doc:
            content=doc[0].get_text(sort=True).strip()
    else:
        rows=["علی خلیلی",P["title"],P["location"],P["email"],P["site"],"https://"+P["github"],"https://"+P["telegram"],P["summary"]["fa"],"تجربه مستقل و فریلنسری"]
        rows.extend(e["description"]["fa"] for e in DATA["experience"])
        rows.append("پروژه‌های منتخب")
        for name in cfg["projects"]:
            project=PROJECTS[name]
            rows.extend([name,project.get("cvFa",project["summary"]["fa"])])
        rows.append("مهارت‌های فنی")
        rows.extend(DATA["skills"].values())
        rows.append("تحصیلات")
        rows.extend(e["fa"]+" | "+e["institutionFa"] for e in DATA["education"])
        rows.append("تاریخ بررسی: "+DATA["reviewed"])
        content="\n".join(rows)
    urls="\n".join(name+": https://github.com/dibbed/"+PROJECTS[name]["repo"] for name in cfg["projects"])
    return content+"\n\n"+("پیوند پروژه‌ها" if key=="fa" else "Project links")+"\n"+urls+"\n"

def digest(path):
    data = path.read_bytes()
    if path == SOURCE: data = data.replace(b"\r\n", b"\n")
    return hashlib.sha256(data).hexdigest()

def verify():
    manifest=json.loads(MANIFEST.read_text(encoding="utf-8"))
    assert manifest["source_sha256"]==digest(SOURCE),"CV source changed: regenerate"
    for cfg in DATA["resumes"]:
        file=PUBLIC/cfg["file"]
        assert manifest["files"][cfg["file"]]==digest(file),f"CV hash mismatch: {file}"
        txt_file=file.with_suffix(".txt")
        assert txt_file.read_text(encoding="utf-8")==text_export(cfg),f"Stale text CV: {txt_file}"
        assert manifest["files"][txt_file.name]==digest(txt_file),f"Text CV hash mismatch: {txt_file}"
        with fitz.open(file) as doc:
            assert len(doc)==1,f"Expected one page: {file}, got {len(doc)}"
            p=doc[0]; txt=p.get_text()
            assert len(txt)>350 and len(p.get_links())>=6,f"Text/link check failed: {file}"
            assert "Rahvane" not in txt
            assert all(any(name.replace(" ","") in txt.replace(" ","").replace("\n","") for name in [n]) for n in cfg["projects"]),f"Missing selected project in {file}"
            for block in p.get_text("blocks"):
                assert block[0]>=0 and block[1]>=0 and block[2]<=p.rect.width+.5 and block[3]<=p.rect.height+.5,f"Overflow: {file}"
    print("Verified four one-page CVs, source hash, text, bounds and links.")

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--verify",action="store_true")
    args=parser.parse_args()
    if not args.verify:
        for cfg in DATA["resumes"]:
            if cfg["key"]=="fa": persian(cfg)
            else: english(cfg)
            (PUBLIC/cfg["file"]).with_suffix(".txt").write_text(text_export(cfg),encoding="utf-8",newline="\n")
        manifest={"reviewed":DATA["reviewed"],"source_sha256":digest(SOURCE),"files":{name:digest(PUBLIC/name) for cfg in DATA["resumes"] for name in (cfg["file"],cfg["file"].replace(".pdf",".txt"))}}
        MANIFEST.write_text(json.dumps(manifest,indent=2)+"\n",encoding="utf-8")
    verify()
