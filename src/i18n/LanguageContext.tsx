import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { type Lang, translations, LANG_LABELS } from "./translations";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof translations)[Lang];
  langs: typeof LANG_LABELS;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLang(): Lang {
  try {
    const stored = localStorage.getItem("cali-lang") as Lang | null;
    if (stored && stored in translations) return stored;
  } catch {}
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("cali-lang", l);
    } catch {}
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t: translations[lang], langs: LANG_LABELS }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

const FALLBACK: LanguageContextValue = {
  lang: "en",
  setLang: () => {},
  t: translations.en,
  langs: LANG_LABELS,
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext) ?? FALLBACK;
}
