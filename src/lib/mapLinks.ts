import type { Spot } from "../data/spots";

// Build a human-readable search query so map apps resolve to the actual
// place listing (name + neighbourhood + city) rather than dropping a bare
// pin at approximate coordinates.
function placeQuery(spot: Spot): string {
  return encodeURIComponent(`${spot.name}, ${spot.area}, Chennai, Tamil Nadu, India`);
}

export function googleMapsUrl(spot: Spot): string {
  // Searching by name returns the real Google Maps listing for the park.
  return `https://www.google.com/maps/search/?api=1&query=${placeQuery(spot)}`;
}

export function appleMapsUrl(spot: Spot): string {
  // `q` drives the search term; `sll` biases results near the known
  // coordinates so the correct listing is surfaced first.
  return `https://maps.apple.com/?q=${placeQuery(spot)}&sll=${spot.lat},${spot.lng}`;
}
