import { useMemo } from "react";
import { Link } from "react-router-dom";
import { caseStudies, caseStudyUrl } from "@/data/case-studies";
import { motion } from "framer-motion";
import { Github, ExternalLink, Search, X, Link2 } from "lucide-react";
import { ProjectMedia } from "@/components/ProjectMedia";
import { projects, type Project } from "@/data/resume-data";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ArchitectureLauncher } from "@/components/ArchitectureLauncher";
import { toast } from "sonner";
import { projectAnchor, projectShareUrl } from "@/lib/project-links";
import { useLanguage } from "@/i18n/use-language";
import { useLightweightMode } from "@/hooks/use-lightweight-mode-context";
import { translations } from "@/i18n/translations";

const FOCUS_AREAS = [
  { key: "All", en: "All", fa: "همه" },
  { key: "Backend", en: "Backend", fa: "بک‌اند" },
  { key: "Automation", en: "Automation", fa: "اتوماسیون" },
  { key: "AI/ML", en: "AI / ML", fa: "هوش مصنوعی" },
  { key: "DevOps", en: "DevOps", fa: "زیرساخت" },
  { key: "Frontend", en: "Frontend", fa: "فرانت‌اند" },
  { key: "Psychology", en: "Psychology", fa: "روانشناسی" },
  { key: "Research", en: "Research", fa: "پژوهش" },
] as const;

function ProjectStatus({project}:{project:Project}) {
  const {lang}=useLanguage();
  const p=project.portfolio;
  if(!p) return null;
  const labels:Record<string,[string,string]>={released:["Released","منتشرشده"],published:["PyPI","PyPI"],alpha:["Alpha","آلفا"],public:["Public","عمومی"],live:["Live demo","دموی آنلاین"],paused:["Paused","متوقف‌شده"],experiment:["Experiment","آزمایشی"],research:["Research","پژوهشی"]};
  return <span className="rounded-md border border-border/70 px-2 py-1 text-xs font-medium text-muted-foreground" dir="ltr">{labels[p.status]?.[lang==="fa"?1:0]}{p.version?" · "+p.version:""}</span>;
}

interface ProjectsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Projects({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
}: ProjectsProps) {
  const { t, lang } = useLanguage();
  const { isLightweight } = useLightweightMode();

  const isFiltered = activeFilter !== "All" || searchQuery.trim().length > 0;

  const copyProjectLink = async (name: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(projectShareUrl(name, window.location.href));
      toast.success(t(translations.projects.linkCopied));
    } catch {
      toast.error(t(translations.projects.linkCopyFailed));
    }
  };

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesArea =
        activeFilter === "All" || project.focus?.includes(activeFilter);
      if (!matchesArea) return false;
      if (!query) return true;
      const haystack = [
        project.name,
        project.description,
        project.descriptionFa ?? "",
        project.portfolio?.summary.en ?? "",
        project.portfolio?.summary.fa ?? "",
        project.packageName ?? "",
        ...project.tech,
        ...(project.focus ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeFilter, searchQuery]);

  const secondaryProjects = useMemo(
    () => (isFiltered ? filteredProjects : projects.filter((p) => !p.featured)),
    [filteredProjects, isFiltered]
  );

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-14 sm:py-24">
      <div className="mx-auto max-w-5xl">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
            <a href={lang==="fa"?"/fa/try/":"/try/"} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-primary/40 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2">
              {lang === "fa" ? "دموها و نمونه‌های واقعی" : "Try real project samples"}
            </a>
            <a href={lang==="fa"?"/fa/guides/":"/guides/"} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2">
              {lang === "fa" ? "راهنمای جست‌وجوپذیر پروژه‌ها" : "Searchable project guides"}
            </a>
          </div>
        <motion.h2
          initial={isLightweight ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-8 text-center text-3xl font-bold"
        >
          {t(translations.sections.projects)}
        </motion.h2>

        {/* Interactive Filter Bar & Quick Search */}
        <div className="mb-10 flex flex-col gap-3 rounded-xl border border-border/60 bg-card/55 p-3.5 backdrop-blur-sm md:flex-row md:items-center md:justify-between">
          <div
            className="mobile-filter-rail -mx-1 flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
            role="group"
            aria-label={lang === "fa" ? "فیلتر پروژه‌ها بر اساس حوزه" : "Filter projects by area"}
          >
            {FOCUS_AREAS.map((area) => {
              const count =
                area.key === "All"
                  ? projects.length
                  : projects.filter((p) => p.focus?.includes(area.key)).length;
              const active = activeFilter === area.key;
              return (
                <button
                  key={area.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFilterChange(area.key)}
                  className={`inline-flex min-h-11 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? "border-primary/60 bg-primary/15 font-semibold text-primary"
                      : "border-border/50 bg-background/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  <span>{lang === "fa" ? area.fa : area.en}</span>
                  <span className="text-[10px] opacity-75 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="relative flex min-w-0 items-center md:w-64">
            <Search
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-muted-foreground rtl:left-auto rtl:right-2.5"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t(translations.projects.searchPlaceholder)}
              aria-label={t(translations.projects.searchPlaceholder)}
              className="h-11 w-full rounded-md border border-border/60 bg-background/60 pl-9 pr-9 text-base lg:h-11 lg:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rtl:pl-8 rtl:pr-8"
            />
            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  onFilterChange("All");
                  onSearchChange("");
                }}
                aria-label={t(translations.projects.clearFilter)}
                className="absolute right-0 inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground hover:text-primary rtl:left-0 rtl:right-auto"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Five products, one concise responsive card per project. */}
        {!isFiltered && featuredProjects.length > 0 && (
          <div className="mb-10">
            <h2 className="mb-4 text-xl font-bold">{lang === "fa" ? "پروژه‌های شاخص" : "Featured products"}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {featuredProjects.map((p, index) => (
                <SpotlightCard id={projectAnchor(p.name)} key={p.name} className={"flex h-full scroll-mt-24 flex-col border-primary/30 bg-card/75 " + (index===0 ? "md:col-span-2" : "")}>
                  <div className={"flex h-full flex-col gap-4 p-5 " + (index===0 ? "md:grid md:grid-cols-2 md:items-start" : "")}>
                    <div className="min-w-0 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xl font-bold" dir="ltr">{p.name}</h3>
                        <ProjectStatus project={p}/>
                      </div>
                      <p className="text-base leading-7 text-muted-foreground">{p.portfolio?.summary[lang] ?? (lang==="fa"?p.descriptionFa:p.description)}</p>
                      <div className="flex flex-wrap gap-1.5" dir="ltr">{p.tech.slice(0,5).map(tc=><Badge key={tc} variant="secondary" className="font-mono text-xs">{tc}</Badge>)}</div>
                      <div className="flex flex-wrap items-center gap-2">
                        {caseStudies.filter(c=>c.projectName===p.name).map(c=><Link key={c.slug} to={caseStudyUrl(c.slug,lang)} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground">{lang==="fa"?"مطالعه موردی":"Case study"}<ExternalLink className="h-4 w-4" aria-hidden="true"/></Link>)}
                        {p.portfolio?.primary&&<a href={p.portfolio.primary.url} className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-xs font-semibold text-primary">{p.portfolio.primary[lang]}</a>}
                        {p.portfolio?.demo&&<a href={p.portfolio.demo.url} className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-xs font-semibold text-primary">{p.portfolio.demo[lang]}</a>}
                        {p.repoUrl&&<a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 px-2 text-xs text-primary"><Github className="h-4 w-4" aria-hidden="true"/>{t(translations.projects.source)}</a>}
                        {p.architecture&&<ArchitectureLauncher data={p.architecture} projectName={p.name} terminalPreview={p.terminalPreview} caseStudy={p.caseStudy}/>}
                        <button type="button" onClick={()=>void copyProjectLink(p.name)} aria-label={t(translations.projects.copyLink)+": "+p.name} className="inline-flex min-h-11 items-center gap-1 px-2 text-xs text-primary"><Link2 className="h-4 w-4" aria-hidden="true"/>{t(translations.projects.copyLink)}</button>
                      </div>
                      {p.portfolio?.note&&<p className="border-t border-border/60 pt-3 text-sm leading-6 text-muted-foreground">{p.portfolio.note[lang]}</p>}
                    </div>
                    <ProjectMedia project={p}/>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        )}

        {/* Active filter notice */}
        {isFiltered && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              {t(translations.projects.filteredBy)}{" "}
              <strong className="font-mono text-primary">
                {activeFilter !== "All" ? activeFilter : ""}
                {activeFilter !== "All" && searchQuery.trim() ? " · " : ""}
                {searchQuery.trim() ? `"${searchQuery.trim()}"` : ""}
              </strong>{" "}
              ({secondaryProjects.length})
            </span>
            <button
              type="button"
              onClick={() => {
                onFilterChange("All");
                onSearchChange("");
              }}
              className="font-mono text-xs text-primary underline underline-offset-2 hover:text-primary/80"
            >
              {t(translations.projects.clearFilter)}
            </button>
          </div>
        )}

        {/* Main / Secondary Projects Grid */}
        <details open={isFiltered || undefined} className="rounded-xl border border-border/60 bg-card/25 p-3 sm:p-4">
          <summary className="cursor-pointer py-2 text-sm font-semibold">{lang==="fa" ? "سایر پروژه‌ها و ابزارها" : "More projects & tools"} ({secondaryProjects.length})</summary>
          <div className="mt-3">
        {secondaryProjects.length === 0 ? (
          <div className="rounded-xl border border-border/50 bg-card/50 p-10 text-center">
            <p className="mb-3 text-sm text-muted-foreground">{t(translations.projects.noMatches)}</p>
            <button
              type="button"
              onClick={() => {
                onFilterChange("All");
                onSearchChange("");
              }}
              className="inline-flex min-h-11 items-center font-mono text-sm text-primary underline underline-offset-2"
            >
              {t(translations.projects.clearFilter)}
            </button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryProjects.map((p) => (
              <SpotlightCard id={projectAnchor(p.name)} key={p.name} className="h-full scroll-mt-24">
                <div className="flex h-full flex-col justify-between space-y-3 p-5">
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-semibold text-foreground" dir="ltr">
                      {p.name}
                    </h3>
                    <ProjectStatus project={p}/>
                    <p className="text-[15px] leading-7 text-muted-foreground">
                      {p.portfolio?.summary[lang] ?? (lang === "fa" && p.descriptionFa ? p.descriptionFa : p.description)}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {p.name === "Smart Periodic Table" && <ProjectMedia project={p}/>}
                    <div className="ltr-content flex flex-wrap gap-1.5">
                      {p.tech.map((tc) => (
                        <Badge key={tc} variant="secondary" className="font-mono text-xs">
                          {tc}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      {caseStudies.filter((caseStudy) => caseStudy.projectName === p.name).map((caseStudy) => (
                        <Link key={caseStudy.slug} to={caseStudyUrl(caseStudy.slug,lang)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 font-mono text-xs font-semibold text-primary underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                          {lang === "fa" ? "جزئیات مهندسی" : "Full case study"}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ))}
                      {p.architecture && (
                        <ArchitectureLauncher
                          data={p.architecture}
                          projectName={p.name}
                          terminalPreview={p.terminalPreview}
                          caseStudy={p.caseStudy}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => void copyProjectLink(p.name)}
                        aria-label={t(translations.projects.copyLink) + ": " + p.name}
                        title={t(translations.projects.copyLink)}
                        className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 font-mono text-xs font-medium text-primary transition-colors active:scale-[0.98] hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:mt-2 lg:min-h-0 sm:px-0 sm:text-xs"
                      >
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {t(translations.projects.copyLink)}
                      </button>
                      {p.repoUrl && (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded px-2 font-mono text-xs font-medium text-primary underline underline-offset-2 hover:text-primary/80"
                        >
                          <Github className="h-3 w-3" aria-hidden="true" />{" "}
                          {t(translations.projects.source)}
                        </a>
                      )}
                      {p.startUrl && (
                        <a
                          href={p.startUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded px-2 font-mono text-xs font-medium text-primary underline underline-offset-2 hover:text-primary/80"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          {lang === "fa" ? "راهنمای شروع" : "Get started"}
                        </a>
                      )}
                      {p.packageUrl && (
                        <a
                          href={p.packageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded px-2 font-mono text-xs font-medium text-primary underline underline-offset-2 hover:text-primary/80"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          {lang === "fa" ? "بسته PyPI" : "PyPI package"}
                        </a>
                      )}
                      {p.demoUrl && (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded px-2 font-mono text-xs font-medium text-primary underline underline-offset-2 hover:text-primary/80"
                        >
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />{" "}
                          {t(translations.projects.liveDemo)}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
          </div>
        </details>
      </div>
    </section>
  );
}
