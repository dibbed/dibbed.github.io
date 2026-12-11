import content from "@/data/portfolio-content.json";
import { useLanguage } from "@/i18n/use-language";
import { ArrowUpRight } from "lucide-react";

export function Experience() {
  const { lang }=useLanguage();
  const fa=lang==="fa";
  return <section id="experience" className="scroll-mt-24 px-4 py-10 sm:py-14">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-3xl font-bold">{fa?"تجربه تجاری و مهندسی":"Commercial & client engineering"}</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{fa?"نمونه‌های واقعی از همکاری مستقل و پروژه‌های مشتری. نام و سورس خصوصی منتشر نشده‌اند.":"Selected independent and client engineering work. Client names and private source are withheld."}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {content.commercialCases.map(c=><article key={c.slug} className="flex flex-col rounded-xl border border-border bg-card/70 p-4">
          <h3 className="text-lg font-semibold">{c.title[lang]}</h3>
          <p className="mt-3 flex-1 text-[15px] leading-7 text-muted-foreground">{c.cv[lang]}</p>
          <p className="mt-3 text-xs leading-6 text-muted-foreground" dir="ltr">{c.tech.join(" · ")}</p>
          <a className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary" href={(fa?"/fa":"")+"/commercial/"+c.slug+"/"}>{fa?"مسئله، روش و نتیجه":"Problem, approach and result"}<ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
        </article>)}
      </div>
    </div>
  </section>;
}
