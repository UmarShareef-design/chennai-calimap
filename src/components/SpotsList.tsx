import { useRef, useEffect } from "react";
import { type Spot } from "../data/spots";
import { SpotCard } from "./SpotCard";
import { useLanguage } from "../i18n/LanguageContext";

interface SpotsListProps {
  spots: Spot[];
  selectedSpotId: string | null;
  onSelectSpot: (id: string | null) => void;
}

export function SpotsList({
  spots,
  selectedSpotId,
  onSelectSpot,
}: SpotsListProps) {
  const { t } = useLanguage();
  const selectedRef = useRef<HTMLDivElement>(null);

  // Scroll selected card into view when selection changes from map
  useEffect(() => {
    if (selectedSpotId && selectedRef.current) {
      selectedRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selectedSpotId]);

  return (
    <section
      id="spots"
      aria-labelledby="spots-list-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-10"
    >
      <div className="flex items-baseline justify-between mb-6 gap-4">
        <h2
          id="spots-list-heading"
          className="font-display font-black text-text text-2xl sm:text-3xl"
        >
          {t.spotsListTitle}
          <span className="text-muted font-bold text-lg ml-3">{spots.length}</span>
        </h2>
      </div>

      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
        }}
        role="list"
        aria-label={t.spotsListTitle}
      >
        {spots.map((spot) => (
          <div
            key={spot.id}
            role="listitem"
            ref={spot.id === selectedSpotId ? selectedRef : undefined}
          >
            <SpotCard
              spot={spot}
              isSelected={spot.id === selectedSpotId}
              onSelect={() => {
                onSelectSpot(spot.id === selectedSpotId ? null : spot.id);
                document
                  .getElementById("map")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
