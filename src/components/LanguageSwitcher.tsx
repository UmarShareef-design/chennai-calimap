import { useLanguage } from "../i18n/LanguageContext";
import type { Lang } from "../i18n/translations";

export function LanguageSwitcher() {
  const { lang, setLang, langs } = useLanguage();

  return (
    <div className="relative">
      <label htmlFor="lang-select" className="sr-only">
        Select language
      </label>
      <select
        id="lang-select"
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="appearance-none bg-surface-2 border border-border text-text text-sm rounded px-3 py-1.5 pr-7 cursor-pointer hover:border-accent focus:border-accent transition-colors"
        aria-label="Select language"
      >
        {(Object.entries(langs) as [Lang, string][]).map(([code, label]) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
      <span
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted text-xs"
        aria-hidden="true"
      >
        ▾
      </span>
    </div>
  );
}
