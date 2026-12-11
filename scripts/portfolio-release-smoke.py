#!/usr/bin/env python3
"""Real Chromium smoke for built portfolio, including offline dependency fallback."""
import argparse, functools, http.server, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument("--screenshots",default="")
parser.add_argument("--browser", choices=["chromium","firefox","webkit"], default="chromium")
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
shots=Path(args.screenshots) if args.screenshots else None
if shots: shots.mkdir(parents=True,exist_ok=True)
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Handler,directory=str(root/"dist")))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
def assert_width(page,label):
    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+1"), label
def shot(page,name):
    if shots: page.screenshot(path=str(shots/(name+".png")),animations="disabled")
def block_external(route):
    if route.request.url.startswith(base+"/"):route.continue_()
    else:route.abort()
try:
    with sync_playwright() as pw:
        print("Browser:",args.browser,flush=True)
        browser=getattr(pw,args.browser).launch(headless=True)
        for width,height,lang in [(1440,900,"en"),(390,844,"en"),(320,800,"fa"),(390,844,"fa")]:
            ctx=browser.new_context(viewport={"width":width,"height":height},is_mobile=width<500 and args.browser!="firefox",has_touch=width<500,reduced_motion="reduce")
            ctx.route("**/*",block_external)
            page=ctx.new_page();errors=[]
            page.on("pageerror",lambda e: errors.append(str(e)))
            prefix="/fa" if lang=="fa" else ""
            url=base+prefix+"/"
            assert page.goto(url,wait_until="domcontentloaded").status==200
            page.locator("#hero h1").wait_for(state="visible")
            page.wait_for_function("document.querySelector('#hero') && document.querySelector('#for-teams')")
            assert page.locator("#hero h1").get_attribute("aria-label")=="ALI KHALILI"
            assert page.evaluate("document.documentElement.dir")==("rtl" if lang=="fa" else "ltr")
            assert not page.locator('[aria-label="Portfolio boot sequence"]').count()
            assert_width(page,(width,lang,"hero"))
            shot(page,f"hero-{width}-{lang}")
            page.locator("#hero a[href='#for-teams']").click()
            page.wait_for_function("document.getElementById('for-teams').getBoundingClientRect().top < 170")
            assert_width(page,(width,lang,"work"))
            shot(page,f"work-{width}-{lang}")
            for pdf in ["resume.pdf","resume-ai.pdf","resume-research.pdf","resume-fa.pdf"]:
                assert page.request.get(base+"/"+pdf).body().startswith(b"%PDF-")
            assert page.locator("#resumes a[download]").count()==4
            inquiry=page.locator("#project-inquiry")
            page.locator('a[href="#project-inquiry"]').click()
            assert inquiry.evaluate("(el)=>el.open")
            inquiry.locator("select").select_option(index=1)
            inquiry.locator("textarea").first.fill("   ")
            inquiry.locator('button[type="submit"]').click()
            assert inquiry.get_by_role("alert").is_visible()
            inquiry.locator("textarea").first.fill("Synthetic smoke test: backend integration")
            inquiry.locator('button[type="submit"]').click()
            assert "Synthetic%20smoke%20test" in inquiry.locator('a[href^="mailto:"]').get_attribute("href")
            assert inquiry.locator("textarea[readonly]").count()==1
            assert "Synthetic%20smoke%20test" in inquiry.locator('a[href*="t.me"]').get_attribute("href")
            assert page.locator("#resumes a[href$='.txt']").count()==4
            assert not page.evaluate("Object.keys(localStorage).some(k=>k.includes('inquiry'))")
            inquiry.locator("summary").click()
            page.locator("#for-teams a[href='#projects']").click()
            page.locator("#projects h3").first.wait_for(state="visible",timeout=12000)
            page.wait_for_function("document.getElementById('projects').getBoundingClientRect().top >= 0 && document.getElementById('projects').getBoundingClientRect().top < 170",timeout=12000)
            assert page.locator("#projects [id^='project-']").count()==15
            assert not page.locator("#projects details").first.evaluate("(el)=>el.open")
            assert_width(page,(width,lang,"projects"))
            page.locator("#projects h3").first.scroll_into_view_if_needed()
            shot(page,f"projects-{width}-{lang}")
            search=page.get_by_role("searchbox")
            search.fill("Rahvane")
            page.wait_for_function("document.querySelectorAll('#projects h3').length===1")
            assert page.locator("#projects details").first.evaluate("(el)=>el.open")
            assert page.locator("#projects").inner_text().lower().find("rahvane")>=0
            search.fill("")
            page.locator("#projects details summary").click()
            assert page.locator("#projects details").first.evaluate("(el)=>el.open")
            assert_width(page,(width,lang,"expanded projects"))
            assert not errors,errors
            print(f"PASS {width}x{height} {lang}: work CTA, 4 CVs, 15 projects, filter/disclosure, width and runtime")
            ctx.close()
        for lang in ["en","fa"]:
            ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
            ctx.route("**/*",block_external)
            page=ctx.new_page();errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            prefix="/fa" if lang=="fa" else ""
            for slug in ["computerpilot-mcp","tenant-rag","ttskit","telegram-voice-streamer","psychology-atlas"]:
                assert page.goto(base+prefix+"/case-studies/"+slug+"/",wait_until="domcontentloaded").status==200
                page.locator("#case-content h1").wait_for(state="visible")
                assert page.locator("#case-evidence").count()==1
                assert_width(page,(lang,slug))
            for slug in ["rt-retest-transfer-research","adhd-rt-clustering-public"]:
                assert page.goto(base+prefix+"/research/"+slug+"/",wait_until="domcontentloaded").status==200
                assert page.locator("main h1").count()==1
                assert_width(page,(lang,slug))
            for slug in ["service-platform","transactional-workflows","operational-reliability"]:
                assert page.goto(base+prefix+"/commercial/"+slug+"/",wait_until="domcontentloaded").status==200
                assert page.locator("main h1").count()==1
                assert page.locator("main h2").count()==4
                assert_width(page,(lang,slug))
            assert not errors,errors
            print(f"PASS {lang}: 5 case studies, 2 research and 3 commercial routes")
            ctx.close()
        # Explicit URLs override persisted language, malformed hashes stay safe.
        ctx=browser.new_context(viewport={"width":1440,"height":900},reduced_motion="reduce")
        ctx.route("**/*",block_external)
        page=ctx.new_page();errors=[]
        page.on("pageerror",lambda e: errors.append(str(e)))
        page.goto(base+"/fa/");page.locator("#hero h1").wait_for()
        page.evaluate("localStorage.setItem('portfolio-lang','fa')")
        page.goto(base+"/#%ZZ");page.locator("#hero h1").wait_for()
        assert page.evaluate("document.documentElement.lang")=="en"
        page.goto(base+"/case-studies/ttskit/");page.locator("#case-content h1").wait_for()
        assert page.evaluate("document.documentElement.lang")=="en"
        page.goto(base+"/#project-inquiry");page.locator("#project-inquiry textarea").first.wait_for()
        assert not errors,errors
        ctx.close()
        print("PASS locale, malformed hash and inquiry deep link")
        # Test the actual desktop motion path, not only reduced-motion mode.
        ctx=browser.new_context(viewport={"width":1440,"height":900},reduced_motion="no-preference")
        ctx.route("**/*",block_external)
        page=ctx.new_page()
        page.goto(base+"/",wait_until="domcontentloaded")
        plane=page.locator('[data-reading-plane="hero"]')
        plane.wait_for(state="visible")
        page.wait_for_function("document.fonts.status==='loaded'")
        page.wait_for_function("getComputedStyle(document.querySelector('[data-reading-plane=hero]')).transform==='none'")
        depth_expected=page.evaluate("matchMedia('(min-width: 1024px) and (min-height: 720px) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches")
        orbit=page.locator('[data-testid="hero-depth-orbit"]')
        orbit.wait_for(state="attached" if depth_expected else "detached")
        assert orbit.count()==int(depth_expected)
        print("Depth eligibility:",depth_expected,flush=True)
        page.evaluate("window.scrollTo(0,200)")
        page.wait_for_timeout(350)
        assert plane.evaluate("(e)=>getComputedStyle(e).transform")== "none"
        page.wait_for_function("getComputedStyle(document.querySelector('[data-reading-plane=hero]')).opacity==='1'")
        page.locator("#hero a[href='#for-teams']").click()
        page.locator("#for-teams a[href='#projects']").click()
        card=page.locator('#projects [data-reading-plane="card"]').first
        card.wait_for(state="visible")
        card.hover()
        assert card.evaluate("(e)=>getComputedStyle(e).transform")== "none"
        assert float(card.locator("p").first.evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)"))>=16
        assert_width(page,"motion reading planes")
        ctx.close()
        print("PASS normal desktop motion: stable Hero and project text planes, decorative depth follows capability")
        # Real gallery interaction and JS-independent public content.
        ctx=browser.new_context(viewport={"width":390,"height":844})
        ctx.route("**/*",block_external)
        page=ctx.new_page()
        assert page.goto(base+"/try/",wait_until="domcontentloaded").status==200
        page.locator("#language").select_option("fa")
        page.locator("#question option").first.wait_for(state="attached")
        assert page.locator("#question option").count()==3
        assert page.locator("#answer").inner_text()
        assert page.request.get(base+"/try/persian-offline-demo.mp3").status==200
        for path in ["/try/","/fa/try/"]:
            page.goto(base+path)
            page.locator("#tenant-choice").select_option("A")
            assert "A-101" in page.locator("#tenant-result").inner_text()
            assert "B-201" not in page.locator("#tenant-result").inner_text()
            page.locator("#tenant-choice").select_option("B")
            assert "B-201" in page.locator("#tenant-result").inner_text()
            assert "A-101" not in page.locator("#tenant-result").inner_text()
            page.locator("#question option").first.wait_for(state="attached")
            assert page.locator("#answer").inner_text()
            assert_width(page,path)
        ctx.close()
        ctx=browser.new_context(java_script_enabled=False)
        page=ctx.new_page()
        assert page.goto(base+"/").status==200
        assert page.locator("main").inner_text().find("Work with me")>=0
        assert page.locator("main a[href='/resume.pdf']").count()==1
        ctx.close()
        browser.close()
        print("PASS real reference gallery, audio asset, no-JS fallback")
finally:
    server.shutdown()
