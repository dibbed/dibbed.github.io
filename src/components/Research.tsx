import content from "@/data/portfolio-content.json";
import { useLanguage } from "@/i18n/use-language";
import { BookOpen, ArrowUpRight } from "lucide-react";

export function Research() {
  const { lang }=useLanguage();
  const fa=lang==="fa";
  return <section id="research" className="scroll-mt-24 px-4 py-10 sm:py-14" aria-labelledby="research-heading">
    <div className="mx-auto max-w-5xl">
      <p className="font-mono text-xs tracking-widest text-primary">// {fa ? "پژوهش بازتولیدپذیر" : "REPRODUCIBLE RESEARCH"}</p>
      <h2 id="research-heading" className="mt-2 text-3xl font-bold">{fa ? "روان‌شناسی و پژوهش محاسباتی" : "Psychology & computational research"}</h2>
      <p className="mt-3 max-w-3xl text-base leading-8 text-muted-foreground">{fa ? "به عنوان دانشجوی روان‌شناسی، با تحلیل داده‌های عمومی بررسی می‌کنم که چگونه می‌توان عملکرد شناختی و الگوهای زمان واکنش را اندازه گرفت. این پژوهش‌ها اکتشافی، داوری‌نشده و غیرتشخیصی‌اند." : "As a psychology student, I use public datasets and reproducible analysis to explore how cognitive performance is measured. These studies are exploratory. Not peer-reviewed or validated for clinical diagnosis."}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {content.projects.filter(p=>p.finding).map(p=><article key={p.repo} className="rounded-xl border border-border bg-card/65 p-5">
          <BookOpen className="mb-3 h-5 w-5 text-primary" aria-hidden="true"/>
          <h3 className="font-bold" dir="ltr">{p.name}</h3>
          <p className="mt-3 font-medium leading-7">{p.summary[lang]}</p>
          <p className="mt-2 text-base leading-8 text-muted-foreground">{p.finding?.[lang]}</p>
          {p.repo==="rt-retest-transfer-research"&&<details className="mt-3"><summary className="cursor-pointer text-sm font-semibold text-primary">{fa?"نمودار و تفسیر":"Figure and interpretation"}</summary><figure className="mt-4"><img src="/showcase/rt-trim-grid.png" alt={fa?"نمودار واقعی تحلیل حساسیت حذف زمان واکنش":"Actual reaction-time trimming sensitivity figure"} loading="lazy" className="w-full rounded-md bg-white"/><figcaption className="mt-2 text-xs text-muted-foreground">{fa?"نمودار گزارش تحلیل حساسیت؛ نه اثبات اثر عمومی.":"Source-linked sensitivity report; not evidence of a universal benefit."}</figcaption></figure><p className="mt-2 text-sm leading-6 text-muted-foreground">{fa?"هر خانه یک روش متفاوت حذف پاسخ‌های سریع و کند را نشان می‌دهد. تغییر نتیجه با روش محاسبه، دلیل احتیاط در تعمیم یافته است.":"The grid compares alternative trimming choices. Changes across choices illustrate why the finding must be interpreted with caution."}</p></details>}
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-primary">
            <a href={(fa?"/fa":"")+"/research/"+p.repo+"/"}>{fa?"روش و نتایج":"Methods & results"} <ArrowUpRight className="inline h-4 w-4" aria-hidden="true"/></a>
            {p.demo&&<a href={p.demo.url}>{p.demo[lang]}</a>}
            {p.repo==="adhd-rt-clustering-public"&&<a href="https://github.com/dibbed/adhd-rt-clustering-code">{fa?"نرم‌افزار پژوهشی":"Research software"}</a>}
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
