import { useLanguage } from "../i18n/LanguageContext";
import HeroScene from "./HeroScene";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-ground"
      aria-labelledby="hero-heading"
      style={{ minHeight: "220px" }}
    >
      {/* CSS animated background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Gradient overlay to ensure text legibility */}
      <div
        className="absolute inset-0 z-1"
        style={{
          background:
            "linear-gradient(to bottom, rgba(9,9,9,0.6) 0%, rgba(9,9,9,0.4) 60%, rgba(9,9,9,0.85) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <h1
          id="hero-heading"
          className="font-display font-black text-text leading-none tracking-tight"
          style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)" }}
        >
          <span className="block text-muted text-[0.45em] font-bold uppercase tracking-widest mb-1">
            Chennai
          </span>
          <span className="block">{t.heroTitle}</span>
          <span className="block text-accent">{t.heroLine2}</span>
        </h1>

        <p className="mt-3 text-muted text-sm sm:text-base max-w-md">
          {t.heroSubtitle}
        </p>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-accent opacity-30" aria-hidden="true" />
    </section>
  );
}
