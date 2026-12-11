import { lazy, Suspense, useState } from "react";
import { useLanguage } from "@/i18n/use-language";
const Showcase = lazy(() => import("./CinematicShowcase").then(m=>({default:m.CinematicShowcase})));
export function OptionalShowcase() {
  const { lang } = useLanguage();
  const [open,setOpen]=useState(false);
  return <section className="py-4">
    <details id="cinematic-disclosure" className="mx-4 sm:mx-auto max-w-5xl open:mx-0 open:max-w-none rounded-xl border border-border bg-card/60" onToggle={e=>setOpen(e.currentTarget.open)}>
      <summary className="cursor-pointer p-4 font-semibold text-primary">{lang==="fa"?"نمایش تعاملی معماری پروژه‌ها":"Explore the interactive engineering showcase"}</summary>
      {open&&<Suspense fallback={<p role="status" className="p-5">{lang==="fa"?"در حال بارگذاری":"Loading showcase"}</p>}><Showcase/></Suspense>}
    </details>
  </section>;
}
