import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations, type Lang, type Translation } from "./translations";

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  setLang: (lang: Lang) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "positivus.lang";

const readInitialLang = (): Lang => {
  if (typeof window === "undefined") return "he";
  // Hebrew first, whatever the browser's language: the portfolio's audience is
  // Israeli and many Israeli phones run in English. English by ?lang=en or by
  // the visitor's own switch, which is remembered.
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "en" || q === "he") return q;
  let stored: string | null = null;
  try { stored = window.localStorage.getItem(STORAGE_KEY); } catch { /* storage blocked */ }
  if (stored === "en" || stored === "he") return stored;
  return "he";
};

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(readInitialLang);
  const dir = lang === "he" ? "rtl" : "ltr";

  // Keep the document in sync so `dir:`-aware CSS and screen readers behave.
  // Title and description belong to each page — see `useDocumentMeta`.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be unavailable in private mode — not worth failing over */
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, dir, isRtl: dir === "rtl", setLang, t: translations[lang] }),
    [lang, dir, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside a LanguageProvider");
  return ctx;
};
