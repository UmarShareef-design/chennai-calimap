import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 bg-ground/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="font-display font-black text-accent text-lg tracking-tight leading-none hover:opacity-80 transition-opacity"
          aria-label={t.siteTitle + " — home"}
        >
          {t.siteTitle}
        </a>

        <nav className="flex items-center gap-3" aria-label="Main navigation">
          <a
            href="#map"
            className="hidden sm:inline-flex text-muted hover:text-text text-sm font-medium transition-colors"
          >
            {t.mapSectionTitle}
          </a>
          <a
            href="#spots"
            className="hidden sm:inline-flex text-muted hover:text-text text-sm font-medium transition-colors"
          >
            {t.spotsListTitle}
          </a>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
