import { useState } from "react";
import { useLanguage } from "@/i18n/use-language";
import snapshot from "@/data/github-activity-snapshot.json";
import content from "@/data/portfolio-content.json";

type RepoRow = {repo:string; date:string; message:string};
export function GitHubActivity() {
  const {lang}=useLanguage();
  const fa=lang==="fa";
  const [rows,setRows]=useState<RepoRow[]>(snapshot.repos);
  const [asOf,setAsOf]=useState(snapshot.asOf);
  const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState("");
  async function refresh() {
    setBusy(true);setStatus("");
    const controller=new AbortController();
    const timeout=window.setTimeout(()=>controller.abort(),6000);
    try {
      const response=await fetch(snapshot.source,{signal:controller.signal});
      if(!response.ok) throw Error("GitHub unavailable");
      const data:unknown=await response.json();
      if(!Array.isArray(data)) throw Error("Invalid response");
      const curated=new Set(content.projects.map(p=>p.repo));
      const next=data.filter(r=>r&&typeof r.name==="string"&&curated.has(r.name)&&!r.fork&&typeof r.pushed_at==="string"&&Number.isFinite(Date.parse(r.pushed_at))).slice(0,5).map(r=>({repo:r.name,date:r.pushed_at,message:typeof r.description==="string"?r.description:""}));
      if(!next.length) throw Error("No curated repositories");
      setRows(next);setAsOf(new Date().toISOString());
      setStatus(fa?"اطلاعات به‌روز شد.":"Public repository data refreshed.");
    } catch {setStatus(fa?"گیت‌هاب در دسترس نبود؛ داده قبلی حفظ شد.":"GitHub unavailable; previous snapshot retained.");}
    finally {window.clearTimeout(timeout);setBusy(false);}
  }
  return <section id="github-activity" className="scroll-mt-24 px-4 py-4">
    <details className="mx-auto max-w-5xl rounded-xl border border-border bg-card/60 p-4">
      <summary className="cursor-pointer font-semibold">{fa?"فعالیت پروژه‌ها در گیت‌هاب":"Recent GitHub project activity"}</summary>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">{fa?"آخرین زمان Push ریپوهای منتخب؛ داده ذخیره‌شده در ":"Last pushed dates for curated repositories; snapshot collected "}<time dateTime={asOf}>{asOf.slice(0,10)} UTC</time></p>
      <div className="mt-3 divide-y divide-border">{rows.map(row=><div key={row.repo} className="py-2">
        <a href={"https://github.com/dibbed/"+row.repo} className="font-semibold text-primary break-words" target="_blank" rel="noopener noreferrer">{row.repo}</a>
        <p className="text-sm text-muted-foreground leading-6" dir="auto">{row.message}</p><time dateTime={row.date} className="text-xs text-muted-foreground">{row.date.slice(0,10)}</time>
      </div>)}</div>
      <button type="button" disabled={busy} onClick={()=>void refresh()} className="mt-3 min-h-11 rounded-lg border border-border px-3 text-sm text-primary disabled:opacity-50">{busy?(fa?"در حال دریافت":"Refreshing"):(fa?"دریافت اطلاعات جدید":"Refresh from GitHub")}</button>
      <p role="status" className="mt-2 text-sm text-muted-foreground">{status}</p>
    </details>
  </section>;
}
