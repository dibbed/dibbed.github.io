import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { caseStudyUrl } from "@/data/case-studies";
import { skills } from "@/data/resume-data";
import content from "@/data/portfolio-content.json";
import { useLanguage } from "@/i18n/use-language";
import { Badge } from "@/components/ui/badge";
const Radar=lazy(()=>import("@/components/RadarChart"));
const links: Record<string,string> = {
  Languages:"computerpilot-mcp", Frameworks:"tenant-rag", "Automation & Telegram":"computerpilot-mcp",
  "RAG & Language Tools":"tenant-rag", Databases:"tenant-rag", Infrastructure:"computerpilot-mcp",
  Security:"tenant-rag", "Research & Product":"psychology-atlas",
};
export function Skills({onFilterProjects}:{onFilterProjects?:(area:string)=>void}) {
  const {lang,t}=useLanguage();
  const fa=lang==="fa";
  const [open,setOpen]=useState(false);
  const groups=[["backend","Backend","بک‌اند"],["data","Data & retrieval","داده و بازیابی"],["systems","Automation & infrastructure","اتوماسیون و زیرساخت"],["frontend","Frontend","فرانت‌اند"]] as const;
  return <section id="skills" className="scroll-mt-24 px-4 py-10 sm:py-14">
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 rounded-xl border border-primary/25 bg-card/65 p-4">
        <h2 className="text-xl font-bold">{fa?"چطور فکر می‌کنم و می‌سازم":"How I think & build"}</h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{fa?"برایم مهم است بفهمم یک سیستم چرا به این شکل رفتار می‌کند، نه فقط اینکه کار کند. همین نگاه به مهندسی نرم‌افزار و پژوهش شناختی‌ام شکل می‌دهد.":"I want to understand why systems behave as they do, not just make them work. That perspective connects my software engineering and cognitive research."}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">{(fa?[["نگاه سیستم‌محور","فهم وابستگی‌ها پیش از تغییر"],["پایداری در طراحی","توجه به خطا، بازیابی و رفتار قابل پیش‌بینی"],["شواهد به جای فرض","آزمون، اندازه‌گیری و بازبینی"]]:[["Systems thinking","Understand dependencies before changing them."],["Reliability by design","Plan for failure, recovery and predictable behavior."],["Evidence over assumptions","Test, measure and revisit conclusions."]]).map(([a,b])=><div key={a}><h3 className="text-sm font-semibold text-primary">{a}</h3><p className="text-sm leading-6 text-muted-foreground">{b}</p></div>)}</div>
      </div>
      <h2 className="text-3xl font-bold">{fa?"مهارت‌های فنی":"Technical skills"}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {groups.map(([key,en,per])=><article key={key} className="rounded-xl border border-border bg-card/60 p-4">
          <h3 className="font-semibold">{fa?per:en}</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground" dir="ltr">{content.skills[key].split(" | ").join(" · ")}</p>
        </article>)}
      </div>
      <details className="mt-4 rounded-lg border border-border px-4 py-3" onToggle={e=>setOpen(e.currentTarget.open)}>
        <summary className="cursor-pointer font-semibold text-primary">{fa?"جزئیات مهارت‌ها و ارتباط با پروژه‌ها":"Skill evidence and interactive project map"}</summary>
        {open&&<div className="mt-4 space-y-4">
          <div className="hidden sm:block"><Suspense fallback={<p role="status">{fa?"در حال بارگذاری":"Loading chart"}</p>}><Radar onFilterProjects={onFilterProjects}/></Suspense></div>
          <div className="grid gap-3 sm:grid-cols-2">{skills.map(cat=><article className="rounded-lg border border-border p-3" key={cat.category}>
            <h3 className="mb-2 font-semibold">{fa?cat.categoryFa:cat.category}</h3><div className="flex flex-wrap gap-1.5" dir="ltr">{cat.items.map(sk=><Badge key={sk.name} variant="secondary">{sk.name}</Badge>)}</div>
            {links[cat.category]&&<Link className="mt-2 inline-flex min-h-11 items-center text-sm text-primary underline" to={caseStudyUrl(links[cat.category],lang)}>{t({en:"Related project evidence",fa:"شواهد پروژه مرتبط"})}</Link>}
          </article>)}</div>
        </div>}
      </details>
    </div>
  </section>;
}
