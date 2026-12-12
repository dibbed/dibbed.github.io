import { languageForPath, localizedPath } from "@/lib/locale";
import { useState, useCallback, useEffect, type ReactNode } from "react";
import type { Lang } from "./translations";
import { LanguageContext } from "./language-context";

const STORAGE_KEY = "portfolio-lang";


function readInitialLang(): Lang {
  return typeof window === "undefined" ? "en" : languageForPath(window.location.pathname);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* optional preference */ }
    const path = localizedPath(window.location.pathname, next);
    if (path !== window.location.pathname) {
      window.history.replaceState(window.history.state, "", path + window.location.search + window.location.hash);
      window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
    }
  }, []);

  const toggleLang = useCallback(() => setLang(lang === "en" ? "fa" : "en"), [lang, setLang]);

  useEffect(() => {
    const sync = () => setLangState(readInitialLang());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const t = useCallback(
    <T,>(obj: { en: T; fa: T }): T => obj[lang],
    [lang]
  );

  const isRtl = lang === "fa";

  useEffect(() => {
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [isRtl, lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
}
