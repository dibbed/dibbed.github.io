import { ProjectInquiry } from "@/components/ProjectInquiry";
import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, Code2, Mail, Server, Workflow } from "lucide-react";
import content from "@/data/portfolio-content.json";
import { caseStudyUrl } from "@/lib/case-study-url";
import { useLanguage } from "@/i18n/use-language";
import { visitPortfolioSection } from "@/lib/portfolio-navigation";

const icons = [Server, Code2, BriefcaseBusiness, Workflow];
const action = "inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
function jump(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  visitPortfolioSection(id, "auto");
}

export function HiringTrail() {
  const { lang } = useLanguage();
  const fa = lang === "fa";
  const email = content.profile.email;
  const proposal = "mailto:" + email + "?subject=" + encodeURIComponent(fa ? "درخواست همکاری" : "Project inquiry") + "&body=" + encodeURIComponent(fa ? "سلام علی،\n\nموضوع پروژه:\nهدف و امکانات موردنیاز:\nزمان‌بندی تقریبی:\nراه ارتباط:" : "Hi Ali,\n\nProject goal:\nScope and existing stack:\nEstimated timeline:\nPreferred contact:");
  return (
    <section id="for-teams" className="scroll-mt-24 px-4 py-8 sm:py-12" aria-labelledby="work-heading">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs font-semibold tracking-widest text-primary">{fa ? "آماده همکاری" : "// AVAILABLE FOR WORK"}</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="work-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">{fa ? "همکاری با من" : "Work with me"}</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">{fa?"اگر برای یک محصول جدید به بک‌اند نیاز دارید یا سیستم فعلی‌تان باید پایدارتر و خودکارتر شود، می‌توانم در طراحی و پیاده‌سازی آن کمک کنم.":"Need a backend for a new product, an integration for an existing system, or automation that takes manual work off your team? I can help design and build it."}</p>
          </div>
          <a className={action + " bg-primary text-primary-foreground"} href={proposal}><Mail className="h-4 w-4" aria-hidden="true"/>{fa ? "گفت‌وگو درباره پروژه" : "Discuss a project"}</a>
        </div>
        <div className="mt-5 grid gap-2 min-[375px]:grid-cols-2 lg:grid-cols-4">
          {content.services.map((service, i) => {const Icon=icons[i];return <article key={service.title.en} className="min-w-0 rounded-xl border border-border/70 bg-card/60 p-3 sm:p-4">
            <Icon className="mb-3 h-5 w-5 text-primary" aria-hidden="true"/>
            <h3 className="text-base font-semibold">{service.title[lang]}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.description[lang]}</p>
          </article>})}
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <article className="rounded-xl border border-primary/30 bg-card/70 p-3">
            <h3 className="font-bold">{fa ? "استخدام" : "Hire me"}</h3>
            <a href="#resumes" onClick={e=>jump(e,"resumes")} className={action + " mt-2 border border-border"}>{fa ? "انتخاب رزومه" : "Choose a CV"} <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
          </article>
          <article className="rounded-xl border border-primary/30 bg-card/70 p-3">
            <h3 className="font-bold">{fa ? "سفارش پروژه" : "Start a project"}</h3>
            <a href="#project-inquiry" onClick={e=>{ const inquiry=document.getElementById("project-inquiry"); if(inquiry instanceof HTMLDetailsElement) inquiry.open=true; jump(e,"project-inquiry"); }} className={action + " mt-2 border border-border"}>{fa?"آماده‌سازی درخواست":"Prepare an inquiry"} <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
          </article>
          <article className="rounded-xl border border-primary/30 bg-card/70 p-3">
            <h3 className="font-bold">{fa ? "استفاده از پروژه‌ها" : "Use my projects"}</h3>
            <a href="#projects" onClick={e=>jump(e,"projects")} className={action + " mt-2 border border-border"}>{fa ? "مشاهده پروژه‌ها" : "Explore projects"} <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
          </article>
        </div>
        <ProjectInquiry />
        <details className="mt-3 rounded-lg border border-border/70 bg-card/50 px-4 py-3">
          <summary className="cursor-pointer font-semibold">{fa?"روند همکاری و خروجی پروژه":"How we work together & what you receive"}</summary>
          <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
            <ol className="list-decimal space-y-1 ps-5">
              {(fa?["شناخت مسئله و بررسی سیستم موجود","توافق درباره محدوده، زمان‌بندی و معیار پذیرش","توسعه مرحله‌ای و بررسی خروجی","تحویل، مستندات و توافق درباره پشتیبانی"]:["Understand the problem and existing system","Agree on scope, timeline and acceptance criteria","Build in stages and review working results","Deliver, document and agree on support"]).map(x=><li key={x}>{x}</li>)}
            </ol>
            <p>{fa?"بسته به قرارداد: سورس و راهنمای نصب، مستندات API، تست‌های مرتبط، راهنمای استقرار و تحویل فنی. محدوده پشتیبانی و مالکیت پیش از شروع توافق می‌شود.":"Depending on the agreed scope: source code, setup notes, API documentation, relevant tests, deployment instructions and a technical handover. Support and ownership are agreed before work starts."}</p>
          </div>
        </details>
        <a href="#experience" onClick={e=>jump(e,"experience")} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">{fa?"نمونه‌های مهندسی تجاری":"See commercial engineering examples"} <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
        <div id="resumes" className="mt-6 scroll-mt-24 rounded-xl border border-border/70 bg-card/40 p-4 sm:p-5">
          <h3 className="font-semibold">{fa ? "رزومه‌ها" : "Download a role-specific CV"}</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {content.resumes.map(cv=><div key={cv.key} className="rounded-lg border border-border px-3 py-2">
              <a href={"/"+cv.file} download={"Ali_Khalili_"+cv.key+"_CV.pdf"} className="block min-h-11 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary">
                {cv.title[lang]} <span className="text-xs text-muted-foreground">PDF</span>
                <span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">{cv.description[lang]}</span>
              </a>
              <a href={"/"+cv.file.replace(/\.pdf$/,".txt")} aria-label={(fa?"نسخه متنی ":"Plain text version ")+cv.key} className="inline-flex min-h-11 items-center text-xs font-medium text-primary underline">{fa?"نسخه متنی":"Plain text"}</a>
            </div>)}
          </div>
        </div>
        <details className="mt-4 rounded-lg border border-border/60 px-4 py-3">
          <summary className="cursor-pointer text-sm font-semibold">{fa ? "مسیر بررسی فنی برای کارفرما" : "Evidence-first hiring trail"}</summary>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-primary">
            <Link to={caseStudyUrl("computerpilot-mcp",lang)}>{fa ? "معماری ComputerPilot" : "ComputerPilot architecture"}</Link>
            <Link to={caseStudyUrl("tenant-rag",lang)+"#case-evidence"}>{fa ? "شواهد TenantRAG" : "TenantRAG evidence"}</Link>
            <Link to={caseStudyUrl("psychology-atlas",lang)}>{fa ? "حدود علمی اطلس" : "Psychology Atlas scope"}</Link>
          </div>
        </details>
      </div>
    </section>
  );
}
