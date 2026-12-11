import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Github, ArrowUpRight, ChevronDown, FileDown } from "lucide-react";
import { profile, achievements } from "@/data/resume-data";
import { Button } from "@/components/ui/button";
import { TypewriterText } from "@/components/TypewriterText";
import { CountUp } from "@/components/CountUp";
import { useLanguage } from "@/i18n/use-language";
import { translations } from "@/i18n/translations";
import content from "@/data/portfolio-content.json";
import { getResumeUrl } from "@/lib/utils";
import { navigateToPortfolioSection } from "@/lib/portfolio-navigation";
import { useLightweightMode } from "@/hooks/use-lightweight-mode-context";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export function Hero() {
  const { t, lang } = useLanguage();
  const { isLightweight } = useLightweightMode();
  const { depthEnabled, motionEnabled } = useCinematicMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 155, damping: 36, mass: 0.45 });
  const contentY = useTransform(smooth, [0, 1], [0, -90]);
  const contentScale = useTransform(smooth, [0, 1], [1, 0.9]);
  const contentRotateX = useTransform(smooth, [0, 1], [0, -11]);
  const contentOpacity = useTransform(smooth, [0, 1], [1, 0.3]);
  const lightY = useTransform(smooth, [0, 1], [0, -28]);
  const depthRotate = useTransform(smooth, [0, 1], [-17, 24]);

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

      {depthEnabled && (
        <motion.div
          aria-hidden="true"
          data-testid="hero-depth-orbit"
          className="hero-depth-orbit pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{ rotateY: depthRotate, transformPerspective: 1300 }}
        >
          <div className="hero-depth-frame hero-depth-frame-one" />
          <div className="hero-depth-frame hero-depth-frame-two" />
          <div className="hero-depth-frame hero-depth-frame-three" />
        </motion.div>
      )}

      <motion.div
        variants={container}
        initial={isLightweight ? false : "hidden"}
        animate="show"
        style={depthEnabled
          ? { y: contentY, scale: contentScale, rotateX: contentRotateX, opacity: contentOpacity, transformPerspective: 1400 }
          : motionEnabled
            ? { y: lightY }
            : undefined}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div variants={fadeUp} className="mb-4 inline-block rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5">
          <span className="font-mono text-xs font-medium tracking-widest text-primary">
            {t(translations.hero.badge)}
          </span>
        </motion.div>

        <motion.h1 variants={fadeUp} className="mb-3 font-mono text-[clamp(1.9rem,9vw,3.25rem)] font-bold tracking-tight sm:text-7xl" dir="ltr" aria-label={profile.name}>
          {isLightweight || !depthEnabled ? profile.name : <span aria-hidden="true"><TypewriterText text={profile.name} /></span>}
        </motion.h1>

        <p className="mb-4 text-base font-semibold text-foreground sm:text-lg">{lang==="fa"?"توسعه‌دهنده بک‌اند پایتون | هوش مصنوعی و اتوماسیون":content.profile.title}</p>

        <motion.p variants={fadeUp} className="mx-auto mb-6 max-w-2xl text-base leading-7 text-muted-foreground lg:mb-10 lg:text-lg">
          {content.profile.summary[lang]}
        </motion.p>

        <p className="mb-5 text-sm font-semibold text-primary">{content.profile.availability[lang]}</p>
        <div className="flex flex-col">
        {/* Stats: mobile prioritizes evidence-relevant figures after the calls to action. */}
        <motion.div variants={fadeUp} className="order-2 mt-7 grid grid-cols-3 gap-3 lg:order-1 lg:mb-10 lg:mt-0 lg:flex lg:flex-wrap lg:items-center lg:justify-center lg:gap-8">
          {achievements.filter((a) => ["Project Showcases", "Published PyPI Projects", "Research Studies"].includes(a.label)).sort((a,b) => ["Project Showcases", "Published PyPI Projects", "Research Studies"].indexOf(a.label)-["Project Showcases", "Published PyPI Projects", "Research Studies"].indexOf(b.label)).map((a) => (
            <div key={a.label} className={"text-center " + (["Supported OS Targets", "Chemistry Elements"].includes(a.label) ? "hidden lg:block" : "")}>
              <div className="font-mono text-3xl font-bold tabular-nums text-foreground">
                {isLightweight || !depthEnabled ? a.value : <CountUp value={a.value} />}
              </div>
              <div className="text-xs text-muted-foreground">
                {translations.achievements[a.label]
                  ? t(translations.achievements[a.label])
                  : a.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Employer-first: links to real evidence, code and contact. */}
        <motion.div variants={fadeUp} className="order-1 grid grid-cols-2 items-center justify-center gap-3 lg:order-2 lg:flex lg:flex-wrap" dir="ltr">
          <Button asChild className="min-h-11 gap-2 font-mono text-xs sm:text-sm">
            <a href="#for-teams" onClick={(event) => {
              event.preventDefault();
              window.history.pushState({}, "", "#for-teams");
              navigateToPortfolioSection("for-teams", "auto");
            }}>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              {lang === "fa" ? "همکاری با من" : "Work with me"}
            </a>
          </Button>
          <Button asChild variant="outline" className="min-h-11 gap-2 border-border/60 bg-card/50 font-mono text-xs backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 sm:text-sm">
            <a href={lang==="fa"?"/resume-fa.pdf":getResumeUrl()} download="Ali_Khalili_CV.pdf">
              <FileDown className="h-4 w-4" aria-hidden="true" />
              {t(translations.hero.downloadCv)}
            </a>
          </Button>
          <Button variant="outline" asChild className="hidden min-h-11 gap-2 border-border/60 bg-card/50 font-mono text-xs backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 lg:inline-flex sm:text-sm">
            <a href={"https://" + profile.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
          </Button>
          <Button variant="outline" asChild className="hidden min-h-11 gap-2 border-border/60 bg-card/50 font-mono text-xs backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 lg:inline-flex sm:text-sm">
            <a href="#projects" onClick={(event) => { event.preventDefault(); window.history.pushState({}, "", "#projects"); navigateToPortfolioSection("projects", "auto"); }}>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              {t(translations.hero.exploreWork)}
            </a>
          </Button>
        </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={isLightweight ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:bottom-8 lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {t(translations.hero.scroll)}
        </span>
        <ChevronDown className="h-4 w-4 animate-scroll-bounce text-muted-foreground" aria-hidden="true" />
      </motion.div>
    </section>
  );
}
