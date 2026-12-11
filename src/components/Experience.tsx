import { motion } from "framer-motion";
import content from "@/data/portfolio-content.json";
import { experiences } from "@/data/resume-data";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useLanguage } from "@/i18n/use-language";
import { useLightweightMode } from "@/hooks/use-lightweight-mode-context";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45 } },
};

export function Experience() {
  const { lang } = useLanguage();
  const { isLightweight } = useLightweightMode();

  return (
    <section id="experience" className="scroll-mt-24 px-4 py-14 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={isLightweight ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-center text-3xl font-bold"
        >
          {lang === "fa" ? "تجربه تجاری و مهندسی" : "Commercial & client engineering"}
        </motion.h2>

        <p className="mx-auto mb-8 max-w-3xl text-center text-base leading-8 text-muted-foreground">{lang==="fa"?"نمونه‌هایی از کار من روی سیستم‌های تجاری: مسئله‌ای که باید حل می‌شد، مسئولیت من و تصمیم‌های مهندسی. برای حفظ محرمانگی، نام مشتریان و کد خصوصی منتشر نشده‌اند.":"A closer look at the business systems I have worked on: the problem, my contribution, and the engineering decisions. Client names and private source are withheld."}</p>
        <div className="relative">
          {/* Timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-0 hidden h-full w-px bg-border md:block rtl:left-auto rtl:right-4"
          />

          <motion.div
            variants={container}
            initial={isLightweight ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                variants={item}
                className="relative md:pl-12 rtl:md:pl-0 rtl:md:pr-12"
              >
                {/* Timeline dot */}
                <div
                  aria-hidden="true"
                  className="absolute left-2.5 top-6 hidden h-3 w-3 rounded-full border-2 border-primary bg-background md:block rtl:left-auto rtl:right-2.5"
                />

                <SpotlightCard>
                  <div className="space-y-4 p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-lg font-semibold text-foreground">
                        {lang === "fa" && exp.titleFa ? exp.titleFa : exp.title}
                      </h3>
                      <span className="text-sm text-muted-foreground">
                        {lang === "fa" && exp.periodFa ? exp.periodFa : exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {lang === "fa" && exp.roleFa ? exp.roleFa : exp.role} — {lang==="fa"?"همکاری مستقل / فریلنسری (سورس خصوصی)":exp.company}
                    </p>

                    <ul className="space-y-2">
                      {(lang === "fa" && exp.bulletsFa ? exp.bulletsFa : exp.bullets).map((b, bi) => (
                        <li key={bi} className="flex gap-2 text-base leading-7 text-muted-foreground">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <details className="rounded-md border border-border/70 p-3">
                      <summary className="cursor-pointer text-sm font-semibold">{lang==="fa"?"مسئله، روش و نتیجه":"Problem, approach and result"}</summary>
                      <dl className="mt-3 space-y-3 text-[15px] leading-7">
                        {([["problem","Problem","مسئله"],["role","My responsibility","مسئولیت من"],["approach","Approach","روش اجرا"],["outcome","Outcome and limits","نتیجه و محدودیت"]] as const).map(([key,en,fa])=><div key={key}><dt className="font-semibold">{lang==="fa"?fa:en}</dt><dd className="mt-1 text-muted-foreground">{content.commercialCases[index][key][lang]}</dd></div>)}
                      </dl>
                      <a className="mt-3 inline-flex min-h-11 items-center font-semibold text-sm text-primary" href={(lang==="fa"?"/fa":"")+"/commercial/"+content.commercialCases[index].slug+"/"}>{lang==="fa"?"مطالعه موردی":"Read case study"}</a>
                    </details>

                    {exp.metrics && (
                      <div className="ltr-content flex flex-wrap gap-2">
                        {exp.metrics.map((m) => (
                          <Badge key={m} variant="outline" className="border-primary/30 font-mono text-xs text-primary">
                            {m}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <div className="ltr-content flex flex-wrap gap-1.5">
                      {exp.tech.map((tc) => (
                        <Badge key={tc} variant="secondary" className="font-mono text-xs">
                          {tc}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
