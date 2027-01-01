import { lazy, Suspense, useRef } from "react";
import { Github, ArrowUpRight, ChevronDown, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/use-language";
import { translations } from "@/i18n/translations";
import content from "@/data/portfolio-content.json";
import identity from "@/data/identity.json";
import { getResumeUrl } from "@/lib/utils";
import { navigateToPortfolioSection } from "@/lib/portfolio-navigation";
import { useLightweightMode } from "@/hooks/use-lightweight-mode-context";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

const HeroDepth = lazy(() => import("./HeroDepth"));
const profile = content.profile;
const achievements = [
  { label: "Project Showcases", value: String(content.projects.length) },
  { label: "Published PyPI Projects", value: String(content.projects.filter(p => p.status === "published" || p.status === "alpha").length) },
  { label: "Research Studies", value: String(content.projects.filter(p => p.finding).length) },
];

export function Hero() {
  const { t, lang } = useLanguage();
  const { isLightweight } = useLightweightMode();
  const { depthEnabled } = useCinematicMotion();
  const sectionRef = useRef<HTMLElement>(null);
  return (
    <section ref={sectionRef} id="hero" className="relative flex min-h-[min(640px,90dvh)] items-center justify-center overflow-hidden px-4 pb-12 pt-24 lg:min-h-[min(740px,86dvh)] lg:pb-12 lg:pt-16">
      {/* Ambient glowing orbs (disabled in lightweight / reduced-motion mode) */}
      {!isLightweight && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-orb-pulse absolute hidden lg:block left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[140px]" />
          <div className="animate-orb-pulse-delayed absolute hidden lg:block left-1/3 top-2/3 h-[350px] w-[350px] rounded-full bg-accent/15 blur-[120px]" />
          <div className="animate-orb-pulse absolute hidden lg:block right-1/4 top-1/4 h-[250px] w-[250px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
      )}

      {depthEnabled && <Suspense fallback={null}><HeroDepth sectionRef={sectionRef}/></Suspense>}

      <div
        data-reading-plane="hero" className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <div className="mb-4 inline-block rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5">
          <span className="font-mono text-xs font-medium tracking-widest text-primary">
            {t(translations.hero.badge)}
          </span>
        </div>

        <h1 className="mb-3 text-[clamp(1.9rem,9vw,3.25rem)] font-bold tracking-tight sm:text-7xl" dir="ltr" aria-label={profile.name}>
          {profile.name}
        </h1>

        <p className="mb-4 text-base font-semibold text-foreground sm:text-lg">{lang==="fa"?"توسعه‌دهنده بک‌اند پایتون | هوش مصنوعی و اتوماسیون":content.profile.title}</p>

        <p className="mx-auto mb-6 max-w-3xl text-base leading-8 text-muted-foreground lg:mb-8 lg:text-lg">
          {identity.intro[lang]}
          {" "}
          {lang === "fa" ? "در کنار ساخت نرم‌افزار، ویدیوهای کوتاه من را ببینید:" : "Find my animated shorts on:"}
          {" "}
          {identity.links.filter(link => link.label === "YouTube" || link.label === "Instagram").map(link => (
            <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="mx-1 underline underline-offset-2 hover:text-primary">{link.displayLabel ?? link.label}</a>
          ))}
          <span className="mx-1">·</span>
          <a href={lang === "fa" ? "/fa/about/" : "/about/"} className="mx-1 underline underline-offset-2 hover:text-primary">{lang === "fa" ? "درباره علی خلیلی" : "About Ali Khalili"}</a>
          <a href={lang === "fa" ? "/fa/creator/" : "/creator/"} className="mx-1 underline underline-offset-2 hover:text-primary">{lang === "fa" ? "هویت هنری ItsDibbed" : "ItsDibbed Creator"}</a>
        </p>
        <p className="mb-5 text-sm font-semibold text-primary">{content.profile.availability[lang]}</p>
        <div className="flex flex-col">
        {/* Stats: mobile prioritizes evidence-relevant figures after the calls to action. */}
        <div className="order-2 mt-7 grid grid-cols-3 gap-3 lg:order-1 lg:mb-10 lg:mt-0 lg:flex lg:flex-wrap lg:items-center lg:justify-center lg:gap-8">
          {achievements.map((a) => (
            <div key={a.label} className={"text-center " + (["Supported OS Targets", "Chemistry Elements"].includes(a.label) ? "hidden lg:block" : "")}>
              <div className="font-mono text-3xl font-bold tabular-nums text-foreground">
                {a.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {translations.achievements[a.label]
                  ? t(translations.achievements[a.label])
                  : a.label}
              </div>
            </div>
          ))}
        </div>

        {/* Employer-first: links to real evidence, code and contact. */}
        <div className="order-1 grid grid-cols-2 items-center justify-center gap-3 lg:order-2 lg:flex lg:flex-wrap" dir="ltr">
          <Button asChild className="min-h-11 gap-2 text-sm">
            <a href="#for-teams" onClick={(event) => {
              event.preventDefault();
              window.history.pushState({}, "", "#for-teams");
              navigateToPortfolioSection("for-teams", "auto");
            }}>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              {lang === "fa" ? "همکاری با من" : "Work with me"}
            </a>
          </Button>
          <Button asChild variant="outline" className="min-h-11 gap-2 border-border/60 bg-card/70 text-sm backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 sm:text-sm">
            <a href={lang==="fa"?"/resume-fa.pdf":getResumeUrl()} download="Ali_Khalili_CV.pdf">
              <FileDown className="h-4 w-4" aria-hidden="true" />
              {t(translations.hero.downloadCv)}
            </a>
          </Button>
          <Button variant="outline" asChild className="hidden min-h-11 gap-2 border-border/60 bg-card/70 text-sm backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 lg:inline-flex sm:text-sm">
            <a href={"https://" + profile.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
          </Button>
          <Button variant="outline" asChild className="hidden min-h-11 gap-2 border-border/60 bg-card/70 text-sm backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 lg:inline-flex sm:text-sm">
            <a href="#projects" onClick={(event) => { event.preventDefault(); window.history.pushState({}, "", "#projects"); navigateToPortfolioSection("projects", "auto"); }}>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              {t(translations.hero.exploreWork)}
            </a>
          </Button>
        </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:bottom-8 lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {t(translations.hero.scroll)}
        </span>
        <ChevronDown className="h-4 w-4 animate-scroll-bounce text-muted-foreground" aria-hidden="true" />
      </div>
    </section>
  );
}
