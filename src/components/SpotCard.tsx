import { type Spot } from "../data/spots";
import { googleMapsUrl, appleMapsUrl } from "../lib/mapLinks";
import { useLanguage } from "../i18n/LanguageContext";

interface SpotCardProps {
  spot: Spot;
  isSelected: boolean;
  onSelect: () => void;
}

export function SpotCard({ spot, isSelected, onSelect }: SpotCardProps) {
  const { t } = useLanguage();

  return (
    <article
      className={`relative flex flex-col bg-surface border rounded transition-all cursor-pointer group
        ${isSelected ? "border-accent shadow-[0_0_0_1px_#e8ff00]" : "border-border hover:border-surface-2"}
      `}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect()}
      aria-pressed={isSelected}
      aria-label={`${spot.name}, ${spot.area}`}
    >
      {/* Area tag */}
      <div className="px-4 pt-4">
        <span className="text-xs text-muted bg-surface-2 px-2 py-0.5 rounded font-medium">
          {spot.area}
        </span>
      </div>

      {/* Spot name */}
      <div className="px-4 pt-2 pb-1">
        <h3 className="font-display font-black text-text text-base leading-tight group-hover:text-accent transition-colors">
          {spot.name}
        </h3>
      </div>

      {/* Notes */}
      <div className="px-4 pb-4 flex-1">
        <p className="text-muted text-xs leading-relaxed line-clamp-3">{spot.notes}</p>
      </div>

      {/* Divider */}
      <div className="border-t border-border" aria-hidden="true" />

      {/* Actions */}
      <div className="px-3 py-2.5 flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
        <a
          href={googleMapsUrl(spot)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1 text-xs font-bold bg-accent text-ground px-2.5 py-1.5 rounded hover:bg-white transition-colors min-w-0"
          aria-label={`${t.openGoogleMaps}: ${spot.name}`}
        >
          <span className="truncate">Google Maps</span>
          <ExternalArrow />
        </a>
        <a
          href={appleMapsUrl(spot)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1 text-xs font-bold bg-surface-2 text-text border border-border px-2.5 py-1.5 rounded hover:border-accent transition-colors min-w-0"
          aria-label={`${t.openAppleMaps}: ${spot.name}`}
        >
          <span className="truncate">Apple Maps</span>
          <ExternalArrow />
        </a>
      </div>

      {/* View on map indicator */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
        <span className="text-accent text-xs font-bold">{t.viewOnMap} ↗</span>
      </div>
    </article>
  );
}

function ExternalArrow() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
