import "leaflet/dist/leaflet.css";
import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { type Spot } from "../data/spots";
import { googleMapsUrl, appleMapsUrl } from "../lib/mapLinks";
import { useLanguage } from "../i18n/LanguageContext";

const CHENNAI_CENTER: [number, number] = [13.0827, 80.2707];
// Bounding box that keeps the view locked to greater Chennai.
const CHENNAI_BOUNDS: [[number, number], [number, number]] = [
  [12.8, 80.0], // south-west
  [13.35, 80.42], // north-east
];

interface SpotsMapProps {
  spots: Spot[];
  selectedSpotId: string | null;
  onSelectSpot: (id: string | null) => void;
}

// Build a chalk-marker divIcon in the accent color.
function makePinIcon(active: boolean): L.DivIcon {
  const scale = active ? 1.25 : 1;
  const size = 30 * scale;
  return L.divIcon({
    className: "",
    html: `
      <div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;transform:translateY(-6px);">
        <div style="width:${size}px;height:${size}px;position:absolute;background:#e8ff00;border:2px solid #090909;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 3px 8px rgba(0,0,0,0.5)${active ? ",0 0 0 4px rgba(232,255,0,0.25)" : ""};"></div>
        <div style="width:${size * 0.32}px;height:${size * 0.32}px;position:relative;background:#090909;border-radius:50%;"></div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

function MapController({ selectedSpot }: { selectedSpot: Spot | null }) {
  const map = useMap();
  useEffect(() => {
    if (selectedSpot) {
      map.flyTo([selectedSpot.lat, selectedSpot.lng], 15, { duration: 0.8 });
    }
  }, [map, selectedSpot]);
  return null;
}

function SpotPopup({ spot }: { spot: Spot }) {
  const { t } = useLanguage();
  return (
    <div style={{ fontFamily: "Inter, sans-serif", maxWidth: "240px", padding: "2px" }}>
      <p style={{ margin: "0 0 2px", fontSize: "15px", fontWeight: 800, lineHeight: 1.2, color: "#111" }}>
        {spot.name}
      </p>
      <p style={{ margin: "0 0 6px", fontSize: "12px", color: "#555" }}>{spot.area}</p>
      <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#333", lineHeight: 1.5 }}>{spot.notes}</p>
      <div style={{ display: "flex", gap: "6px" }}>
        <a
          href={googleMapsUrl(spot)}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            textAlign: "center",
            background: "#e8ff00",
            color: "#090909",
            fontWeight: 700,
            fontSize: "12px",
            padding: "6px 10px",
            borderRadius: "4px",
            textDecoration: "none",
          }}
        >
          {t.openGoogleMaps}
        </a>
        <a
          href={appleMapsUrl(spot)}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            textAlign: "center",
            background: "#f0f0f0",
            color: "#090909",
            fontWeight: 700,
            fontSize: "12px",
            padding: "6px 10px",
            borderRadius: "4px",
            textDecoration: "none",
          }}
        >
          {t.openAppleMaps}
        </a>
      </div>
    </div>
  );
}

function MapMarker({
  spot,
  active,
  onSelectSpot,
}: {
  spot: Spot;
  active: boolean;
  onSelectSpot: (id: string | null) => void;
}) {
  const icon = useMemo(() => makePinIcon(active), [active]);
  return (
    <Marker
      position={[spot.lat, spot.lng]}
      icon={icon}
      title={spot.name}
      keyboard
      alt={spot.name}
      eventHandlers={{
        click: () => onSelectSpot(spot.id),
        popupclose: () => onSelectSpot(null),
      }}
    >
      <Popup>
        <SpotPopup spot={spot} />
      </Popup>
    </Marker>
  );
}

export function SpotsMap({ spots, selectedSpotId, onSelectSpot }: SpotsMapProps) {
  const selectedSpot = spots.find((s) => s.id === selectedSpotId) ?? null;

  return (
    <section
      id="map"
      aria-label="Interactive training spots map"
      style={{ height: "calc(100vh - 220px)", minHeight: "420px" }}
      className="w-full px-4 sm:px-6 py-4"
    >
      <div
        className="w-full h-full rounded overflow-hidden border border-border"
        role="application"
        aria-label="Chennai calisthenics training spots map"
      >
        <MapContainer
          center={CHENNAI_CENTER}
          zoom={12}
          minZoom={11}
          maxZoom={18}
          scrollWheelZoom
          maxBounds={CHENNAI_BOUNDS}
          maxBoundsViscosity={1}
          attributionControl={false}
          className="map-container"
          style={{ background: "#090909" }}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            minZoom={11}
            maxZoom={18}
          />
          <MapController selectedSpot={selectedSpot} />
          {spots.map((spot) => (
            <MapMarker
              key={spot.id}
              spot={spot}
              active={spot.id === selectedSpotId}
              onSelectSpot={onSelectSpot}
            />
          ))}
        </MapContainer>
      </div>
    </section>
  );
}
