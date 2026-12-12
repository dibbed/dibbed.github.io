import { useLanguage } from "@/i18n/use-language";
import { languageForPath } from "@/lib/locale";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { LightweightModeProvider } from "@/hooks/use-lightweight-mode";
import { getBasePath } from "@/lib/utils";
import { useLightweightMode } from "@/hooks/use-lightweight-mode-context";
import { lazy, Suspense, useEffect, useState } from "react";
import Index from "./pages/Index";
const OrbitalVoid = lazy(() => import("@/components/OrbitalVoid").then(m=>({default:m.OrbitalVoid})));
const CaseStudyPage = lazy(() => import("./pages/CaseStudy"));
const NotFound = lazy(() => import("./pages/NotFound"));



function AmbientBackground() {
  const { isLightweight } = useLightweightMode();
  const [enabled,setEnabled]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    let timer:number|undefined;
    function update(){window.clearTimeout(timer);setEnabled(false);if(media.matches&&!isLightweight)timer=window.setTimeout(()=>setEnabled(true),1200);}
    update();media.addEventListener("change",update);
    return ()=>{window.clearTimeout(timer);media.removeEventListener("change",update);};
  },[isLightweight]);
  return enabled?<Suspense fallback={null}><OrbitalVoid/></Suspense>:null;
}

function RouteLanguageSync() {
  const { pathname } = useLocation();
  const { setLang } = useLanguage();
  useEffect(() => { setLang(languageForPath(pathname)); }, [pathname, setLang]);
  return null;
}

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
    <LightweightModeProvider>
        <LanguageProvider>
          <AmbientBackground />
          <Sonner />
          <BrowserRouter basename={getBasePath() || "/"} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <RouteLanguageSync />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/fa/" element={<Index />} />
              <Route path="/case-studies/:slug" element={<Suspense fallback={<div role="status" className="min-h-screen pt-24 text-center font-mono text-sm text-muted-foreground">Loading case study…</div>}><CaseStudyPage /></Suspense>} />
              <Route path="/fa/case-studies/:slug" element={<Suspense fallback={<div role="status">Loading case study…</div>}><CaseStudyPage /></Suspense>} />
              <Route path="*" element={<Suspense fallback={null}><NotFound /></Suspense>} />
            </Routes>
          </BrowserRouter>
        </LanguageProvider>
    </LightweightModeProvider>
  </ThemeProvider>
);

export default App;
