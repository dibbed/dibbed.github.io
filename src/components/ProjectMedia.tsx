import type { Project } from "@/data/resume-data";
import { useLanguage } from "@/i18n/use-language";

const shots: Record<string, { src: string; href: string; en: string; fa: string }> = {
  "ComputerPilot MCP": {src:"/showcase/computerpilot-browser.png",href:"https://github.com/dibbed/computerpilot-mcp/blob/b0eafd880092408c9f9cdb07521217e9e6c20d82/docs/media/browser-walkthrough-v0.11.0.gif",en:"Recorded Chromium workflow, v0.11.0",fa:"اجرای ضبط‌شده Chromium، نسخه 0.11.0"},
  "Psychology Atlas": {src:"/showcase/atlas-home.png",href:"https://github.com/dibbed/psychology-atlas#visual-tour",en:"Actual application screenshot",fa:"تصویر واقعی نرم‌افزار"},
  "Smart Periodic Table": {src:"/showcase/periodic-live.png",href:"https://dibbed.github.io/smart-periodic-table-fullstack/",en:"Live static application screenshot",fa:"تصویر واقعی دموی آنلاین"},
};
export function ProjectMedia({project}:{project:Project}) {
  const {lang}=useLanguage();
  const fa=lang==="fa";
  const shot=shots[project.name];
  if(shot) return <figure className="overflow-hidden rounded-lg border border-border/60 bg-background/70">
    <a href={project.name==="ComputerPilot MCP"?(fa?"/fa": "")+"/try/#computerpilot":project.name==="Psychology Atlas"?(fa?"/fa":"")+"/try/#atlas":shot.href} target="_blank" rel="noopener noreferrer" aria-label={shot[lang]}><img src={shot.src} alt={shot[lang]} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-contain"/></a>
    <figcaption className="px-3 py-2 text-xs text-muted-foreground">{shot[lang]}</figcaption>
  </figure>;
  if(project.name==="TTSKit") return <div className="rounded-lg border border-border/60 bg-background/70 p-3">
    <p className="text-xs font-semibold">{fa?"نمونه واقعی Piper فارسی آفلاین":"Real offline Persian Piper audio"}</p>
    <audio className="mt-2 w-full" controls preload="none" src="/try/persian-offline-demo.mp3"><a href="/try/persian-offline-demo.mp3">MP3</a></audio>
    <p className="mt-1 text-xs text-muted-foreground">{fa?"ضبط از پیش تولیدشده؛ نه تولید زنده.":"Pre-generated recording, not live synthesis."}</p>
  </div>;
  if(project.name==="TenantRAG") return <div className="rounded-lg border border-border/60 bg-background/70 p-4">
    <p className="text-xs font-semibold text-primary">{fa?"شواهد بازیابی دومستاجری":"Tenant-scoped retrieval"}</p>
    <div className="mt-3 grid grid-cols-2 gap-2 text-center font-mono text-xs" dir="ltr">
      {["Tenant A","Tenant B"].map(n=><div key={n} className="rounded-md border border-primary/30 p-2">{n}<div className="mt-2 rounded bg-primary/10 py-2">Scoped store</div></div>)}
    </div><p className="mt-2 text-xs text-muted-foreground">{fa?"نمودار مفهومی؛ نمونه‌های مرجع و دموی اجرایی جدا هستند.":"Illustrative isolation diagram; reference examples and executable demo are separate."}</p>
    <a className="mt-2 inline-block text-xs font-semibold text-primary" href={(fa?"/fa":"")+"/try/#isolation"}>{fa?"مثال آموزشی و کد اجرای واقعی":"Interactive example and executable source"}</a>
  </div>;
  if(project.name==="Telegram Voice Streamer") return <div className="rounded-lg border border-border/60 bg-background/70 p-4">
    <p className="text-xs font-semibold text-primary">{fa?"گردش‌کار معماری پخش":"Playback architecture"}</p>
    <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs" dir="ltr">{["Queue","Helper pool","FFmpeg","Voice chat"].map((n,i)=><span key={n} className="rounded border border-border px-2 py-1">{i+1}. {n}</span>)}</div>
    <p className="mt-2 text-xs text-muted-foreground">{fa?"نمودار مفهومی، نه اسکرین‌شات پخش زنده.":"Illustrative flow, not a live playback screenshot."}</p>
    <a className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary" href={(fa?"/fa":"")+"/try/#voice-streamer"}>{fa?"شواهد و نحوه نصب":"Evidence and setup"}</a>
  </div>;
  return null;
}
