import { useLanguage } from "../i18n/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-surface" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-black text-accent text-sm tracking-tight">
              {t.siteTitle}
            </p>
            <p className="text-muted text-xs mt-1 italic">{t.footerTagline}</p>
          </div>
          <div className="text-muted text-xs max-w-xs sm:text-right leading-relaxed">
            {t.footerNote}
          </div>
        </div>

        <div
          className="mt-6 pt-6 border-t border-border flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted/60"
        >
          <span>Built for the Chennai street workout community</span>
          <span>
            Map data &copy;{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-muted transition-colors underline underline-offset-2"
            >
              OpenStreetMap
            </a>{" "}
            contributors, tiles &copy;{" "}
            <a
              href="https://carto.com/attributions"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-muted transition-colors underline underline-offset-2"
            >
              CARTO
            </a>
          </span>
          <a
            href="https://en.wikipedia.org/wiki/Parks_in_Chennai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-muted transition-colors underline underline-offset-2"
          >
            Parks reference
          </a>
        </div>
      </div>
    </footer>
  );
}
