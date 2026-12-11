import { ProjectInquiry } from "@/components/ProjectInquiry";
import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, Code2, Mail, Server, Workflow } from "lucide-react";
import content from "@/data/portfolio-content.json";
import { caseStudyUrl } from "@/data/case-studies";
import { useLanguage } from "@/i18n/use-language";
import { navigateToPortfolioSection } from "@/lib/portfolio-navigation";

const icons = [Server, Code2, BriefcaseBusiness, Workflow];
const action = "inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
function jump(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  window.history.pushState({}, "", "#" + id);
  navigateToPortfolioSection(id, "auto");
}

export function HiringTrail() {
  const { lang } = useLanguage();
  const fa = lang === "fa";
  const email = content.profile.email;
  const proposal = "mailto:" + email + "?subject=" + encodeURIComponent(fa ? "درخواست همکاری" : "Project inquiry") + "&body=" + encodeURIComponent(fa ? "سلام علی،\n\nموضوع پروژه:\nهدف و امکانات موردنیاز:\nزمان‌بندی تقریبی:\nراه ارتباط:" : "Hi Ali,\n\nProject goal:\nScope and existing stack:\nEstimated timeline:\nPreferred contact:");
  return (
    <section id="for-teams" className="scroll-mt-24 px-4 py-10 sm:py-14" aria-labelledby="work-heading">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs font-semibold tracking-widest text-primary">{fa ? "آماده همکاری" : "// AVAILABLE FOR WORK"}</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="work-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">{fa ? "همکاری با من" : "Work with me"}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{content.profile.availability[lang]}</p>
          </div>
          <a className={action + " bg-primary text-primary-foreground"} href={proposal}><Mail className="h-4 w-4" aria-hidden="true"/>{fa ? "گفت‌وگو درباره پروژه" : "Discuss a project"}</a>
        </div>
        <div className="mt-6 grid gap-3 min-[375px]:grid-cols-2 lg:grid-cols-4">
          {content.services.map((service, i) => {const Icon=icons[i];return <article key={service.title.en} className="min-w-0 rounded-xl border border-border/70 bg-card/60 p-3 sm:p-4">
            <Icon className="mb-3 h-5 w-5 text-primary" aria-hidden="true"/>
            <h3 className="font-semibold">{service.title[lang]}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.description[lang]}</p>
          </article>})}
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <article className="rounded-xl border border-primary/30 bg-card/70 p-4">
            <h3 className="font-bold">{fa ? "استخدام" : "Hire me"}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{fa ? "رزومه‌های متناسب با موقعیت و تجربه فنی." : "Role-specific resumes and source-backed engineering experience."}</p>
            <a href="#resumes" className={action + " mt-2 border border-border"}>{fa ? "انتخاب رزومه" : "Choose a CV"} <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
          </article>
          <article className="rounded-xl border border-primary/30 bg-card/70 p-4">
            <h3 className="font-bold">{fa ? "سفارش پروژه" : "Start a project"}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{fa ? "درباره هدف، محدوده، زمان‌بندی و زیرساخت گفتگو کنیم." : "Discuss the problem, scope, timeline and existing infrastructure."}</p>
            <a href="#project-inquiry" onClick={e=>{ const inquiry=document.getElementById("project-inquiry"); if(inquiry instanceof HTMLDetailsElement) inquiry.open=true; jump(e,"project-inquiry"); }} className={action + " mt-2 border border-border"}>{fa?"آماده‌سازی درخواست":"Prepare an inquiry"} <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
          </article>
          <article className="rounded-xl border border-primary/30 bg-card/70 p-4">
            <h3 className="font-bold">{fa ? "استفاده از پروژه‌ها" : "Use my projects"}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{fa ? "محصولات عمومی، دموهای واقعی و راهنماهای شروع." : "Public software, real samples and first-use documentation."}</p>
            <a href="#projects" onClick={e=>jump(e,"projects")} className={action + " mt-2 border border-border"}>{fa ? "مشاهده پروژه‌ها" : "Explore projects"} <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
          </article>
        </div>
        <ProjectInquiry />
        <p className="mt-4 text-sm leading-6 text-muted-foreground">{fa?"روند پیشنهادی همکاری: شناخت مسئله و محدوده، توافق درباره تحویل و زمان‌بندی، پیاده‌سازی مرحله‌ای و بررسی خروجی.":"Typical collaboration: clarify the problem and scope, agree on deliverables and timeline, implement in stages, and review the result."}</p>
        <a href="#experience" onClick={e=>jump(e,"experience")} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">{fa?"نمونه‌های مهندسی تجاری":"See commercial engineering examples"} <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
        <div id="resumes" className="mt-6 scroll-mt-24 rounded-xl border border-border/70 bg-card/40 p-4 sm:p-5">
          <h3 className="font-semibold">{fa ? "رزومه‌ها" : "Download a role-specific CV"}</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {content.resumes.map(cv=><a key={cv.key} href={"/"+cv.file} download={"Ali_Khalili_"+cv.key+"_CV.pdf"} className="rounded-lg border border-border px-3 py-3 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary">
              <span className="block text-sm font-semibold text-primary">{cv.title[lang]}</span>
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">{cv.description[lang]}</span>
            </a>)}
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
