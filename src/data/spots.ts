// NOTE: Coordinates are approximate. Feel free to edit lat/lng to the exact location.
export interface Spot {
  id: string;
  name: string;
  area: string;
  lat: number;
  lng: number;
  notes: string;
}

export const SEEDED_SPOTS: Spot[] = [
  {
    id: "anna-nagar-tower-park",
    name: "Anna Nagar Tower Park",
    area: "Anna Nagar",
    lat: 13.0839,
    lng: 80.2103,
    notes: "Open-air gym with bars, parallel dips, monkey bars. Spacious lawn. Best in mornings.",
  },
  {
    id: "tholkappia-poonga",
    name: "Tholkappia Poonga (Adyar Eco Park)",
    area: "Adyar",
    lat: 13.0157,
    lng: 80.2547,
    notes: "Riverside park with calisthenics equipment along the walking track. Shaded.",
  },
  {
    id: "nageswara-rao-park",
    name: "Nageswara Rao Park",
    area: "Mylapore",
    lat: 13.0353,
    lng: 80.2689,
    notes: "Pull-up bars and dip stations. Popular with early morning runners and athletes.",
  },
  {
    id: "semmozhi-poonga",
    name: "Semmozhi Poonga",
    area: "Cathedral Road",
    lat: 13.0508,
    lng: 80.2497,
    notes: "Botanical garden with open fitness area. Multiple stations. Entry fee applies.",
  },
  {
    id: "sivan-park",
    name: "Sivan Park",
    area: "K.K. Nagar",
    lat: 13.0469,
    lng: 80.2046,
    notes: "Outdoor gym with basic calisthenics equipment. Flat concrete area ideal for skill work.",
  },
  {
    id: "panagal-park",
    name: "Panagal Park",
    area: "T. Nagar",
    lat: 13.0405,
    lng: 80.2337,
    notes: "Central park with exercise area. Horizontal bars and sit-up benches.",
  },
  {
    id: "elliots-beach",
    name: "Elliot's Beach",
    area: "Besant Nagar",
    lat: 13.0002,
    lng: 80.2712,
    notes: "Beach promenade with ample open space. No fixed equipment but ideal for calisthenics freestyle. Sea breeze bonus.",
  },
  {
    id: "marina-beach",
    name: "Marina Beach",
    area: "Triplicane",
    lat: 13.05,
    lng: 80.2824,
    notes: "World's longest urban beach. Large open training space along the promenade. Best at dawn.",
  },
  {
    id: "kotturpuram-tree-park",
    name: "Kotturpuram Tree Park",
    area: "Kotturpuram",
    lat: 13.0186,
    lng: 80.2431,
    notes: "Shaded park with outdoor fitness trail. Pull-up bars, balance beams, and obstacle elements.",
  },
  {
    id: "nehru-park-velachery",
    name: "Nehru Park",
    area: "Velachery",
    lat: 12.9816,
    lng: 80.2208,
    notes: "Community park with open-air gym equipment. Active fitness community. Well-maintained.",
  },
];
