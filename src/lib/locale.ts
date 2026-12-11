import type { Lang } from "@/i18n/translations";

export function languageForPath(path: string): Lang {
  return path === "/fa" || path.startsWith("/fa/") ? "fa" : "en";
}

export function localizedPath(path: string, lang: Lang): string {
  const clean = path.replace(/^\/fa(?=\/|$)/, "") || "/";
  return lang === "fa" ? "/fa" + clean : clean;
}
