#!/usr/bin/env python3
"""Measured local release QA: page length, axe scan and keyboard focus."""
from pathlib import Path
import argparse, functools, http.server, json, threading
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser()
parser.add_argument("--axe",required=True)
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Handler,directory=str(root/"dist")))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
rows=[]
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True)
        for lang,width,height,theme in [("en",1440,900,"dark"),("fa",390,844,"light"),("en",390,844,"dark"),("fa",1440,900,"light")]:
            ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce",color_scheme=theme)
            ctx.add_init_script(f"localStorage.setItem('theme','{theme}')")
            ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(base+"/") else r.abort())
            page=ctx.new_page()
            page.goto(base+("/fa/" if lang=="fa" else "/")+"#contact")
            page.locator("#contact").wait_for()
            page.wait_for_function("!document.querySelector('[data-deferred-placeholder]')")
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(500)
            length=page.evaluate("document.documentElement.scrollHeight")
            assert not page.locator("#cinematic-disclosure").evaluate("(el)=>el.open")
            page.evaluate("window.scrollTo(0,0)")
            page.keyboard.press("Tab")
            focus=page.evaluate("document.activeElement?.textContent?.trim()")
            page.add_script_tag(path=args.axe)
            results=page.evaluate("""async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>({id:v.id,count:v.nodes.length}))}}""")
            rows.append(dict(lang=lang,width=width,height=height,theme=theme,page_height=length,screen_lengths=round(length/height,2),first_tab=focus,**results))
            ctx.close()
        browser.close()
finally:server.shutdown()
Path("quality-reports").mkdir(exist_ok=True)
Path("quality-reports/accessibility.json").write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding="utf-8")
for row in rows:
    print(json.dumps({**row,"violations":[{"id":v["id"],"nodes":len(v["nodes"])} for v in row["violations"]]},ensure_ascii=False))
# Report every violation, and gate definite serious/critical automated issues.
assert not any(v["impact"] in ("critical","serious") for row in rows for v in row["violations"]),"Serious accessibility violations; inspect the artifact."
