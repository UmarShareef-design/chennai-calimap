# Chennai Calisthenics Spots — Multilingual Map Site

## Context

Chennai has an active street-workout / calisthenics community, but there's no single
place that shows where people can train for free outdoors. This builds a responsive,
mobile-first website that maps free public parks and open-air gyms across Chennai,
lets a visitor tap any spot to open it in **Google Maps or Apple Maps**, and works in
**English (default), Tamil, Hindi, Telugu, and Malayalam**.

The current project is a blank Figma Make scaffold (`src/App.tsx` renders an empty
`div`), so this is a from-scratch single-page build on the existing React 19 + Vite +
Tailwind v4 stack. We extend `App.tsx` in place — the documented entrypoint — rather
than adding a router.

Decisions confirmed with the user:
- **Map:** Google Maps (user will supply an API key).
- **Data:** seed with real, well-known Chennai locations, researched below.

## Aesthetic

Gritty, energetic street-workout stance (committed, not SaaS-default): dark
ground with a high-contrast single accent (chalk/safety-yellow or concrete-orange),
geometric sans display face, generous spacing. Fonts via Google Fonts `@import` in
`src/index.css` (per AGENTS.md):
- Display: a strong geometric/condensed sans (e.g. **Archivo** / **Archivo Expanded**).
- Body: **Inter**.
- Indic scripts: **Noto Sans Tamil**, **Noto Sans Devanagari** (Hindi), **Noto Sans
  Telugu**, **Noto Sans Malayalam** so all languages render correctly.

Design tokens go in `src/index.css` as CSS variables (the scaffold has no
`src/styles/theme.css`); use Tailwind utilities in JSX.

## Seed location data (real, researched — coordinates approximate, editable)

Stored as a typed array in `src/data/spots.ts`. Each: `id`, `name`, `area`,
`lat`, `lng`, `notes` (equipment/what's there), and a translation key for name/notes.

Representative spots (from web research on Chennai parks & open-air gyms):
- Anna Nagar Tower Park (Dr. Visveswaraya Tower Park) — Anna Nagar
- Tholkappia Poonga / Adyar Eco Park — Adyar
- Nageswara Rao Park — Mylapore
- Semmozhi Poonga — Nungambakkam / Cathedral Road
- Sivan Park — K.K. Nagar
- Panagal Park & Natesan Park — T. Nagar
- Elliot's Beach open area — Besant Nagar
- Marina Beach promenade — Triplicane
- Kotturpuram Tree Park — Kotturpuram
- Vivekananda / Indira Gandhi park area — Velachery

Sources:
- https://en.wikipedia.org/wiki/Parks_in_Chennai
- https://lbb.in/chennai/best-parks-for-running-in-chennai/
- https://www.justdial.com/Chennai/Open-Air-Gyms/nct-11948302
- https://www.instagram.com/chennaiparkour_official/

A `NOTE` in the file tells the user these coordinates are approximate and easy to edit.

## Implementation

### 1. Dependencies
- Install `@vis.gl/react-google-maps` (official React wrapper for the Google Maps
  JS API — needed for **multiple markers + info windows**, which the plain Embed API
  can't do).
- Install `three`, `@react-three/fiber`, `@react-three/drei` for the 3D animations.

### 2. Google Maps key wiring
- Read key from `import.meta.env.VITE_GOOGLE_MAPS_API_KEY` (Vite convention).
- If the key is absent, render a clear placeholder panel over the map area with
  instructions to add the key, so the site still renders and the spot list/cards work.
- Document the env var (`.env` / `VITE_GOOGLE_MAPS_API_KEY`) in the plan output.

### 3. i18n (lightweight, no library)
- `src/i18n/translations.ts` — dictionary keyed by language code
  (`en`, `ta`, `hi`, `te`, `ml`) → string keys for all UI copy and spot content.
- `src/i18n/LanguageContext.tsx` — React context + `useLanguage()` hook holding the
  active language, persisted to `localStorage`, defaulting to `en`. Sets `lang`/`dir`
  and swaps the body font-family for Indic scripts.
- A `LanguageSwitcher` component (dropdown / segmented control) in the header.

### 4. Components (in `src/components/`)
- `Header` — brand mark, tagline, `LanguageSwitcher`.
- `Hero` — bold statement, quick stats (number of spots, areas covered), CTA to map,
  with a **three.js animated background** (see §7).
- `SpotsMap` — `@vis.gl/react-google-maps` `Map` centered on Chennai (~13.06, 80.24),
  a marker per spot; clicking a marker opens an `InfoWindow` with name/area/notes and
  **Open in Google Maps** + **Open in Apple Maps** buttons.
- `SpotCard` / `SpotsList` — responsive grid of all spots; each card mirrors the map
  actions and, on click, pans/selects the marker (shared selected-spot state lifted
  to `App`).
- `AddSpotForm` — modal/panel (see §8) letting users contribute a new location.
- `Footer` — community credits, source attribution, "suggest a spot" note.

### 7. three.js animations
- Use `@react-three/fiber` + `@react-three/drei`.
- **Hero background:** a lightweight animated 3D scene fitting the street-workout
  stance — e.g. slowly drifting/rotating instanced geometric shapes or a particle
  field in the accent color, with subtle parallax on pointer move. Kept behind the
  hero copy at low opacity so text stays AA-legible.
- Performance guards: cap `dpr`, pause the animation when off-screen / tab hidden,
  and respect `prefers-reduced-motion` (render a static frame instead).

### 8. User-contributed locations
- No backend is configured, so contributions persist to **`localStorage`**
  (client-side), merged with the seeded spots in a `useSpots()` hook that returns
  `seeded + userAdded`.
- `AddSpotForm` collects name, area, notes, and coordinates. To get coordinates
  easily: a "use my current location" button (`navigator.geolocation`) and/or a
  draggable pin on the Google map; validate lat/lng are within a sane Chennai bounding
  box before saving.
- User-added spots render on the map/list with a distinct marker style and can be
  removed by the contributor (since they live only in their browser).
- Plan output will note that shared/persistent community contributions would need a
  backend (e.g. Supabase) as a follow-up.

### 5. Map link helpers (`src/lib/mapLinks.ts`)
- `googleMapsUrl(spot)` → `https://www.google.com/maps/search/?api=1&query=<lat>,<lng>`
- `appleMapsUrl(spot)` → `https://maps.apple.com/?q=<name>&ll=<lat>,<lng>`
- These open the native app on mobile and web maps on desktop — no key required for
  the links themselves.

### 6. App composition & styling
- `App.tsx`: wrap in `LanguageProvider` + `APIProvider`, compose the sections, hold
  `selectedSpotId` state shared between map and list.
- `src/index.css`: Google Font `@import`s first, then CSS variable tokens, base
  ground color, hidden-until-scroll scrollbars, focus/selection styling.
- Responsive: single-column stack under ~1000px (map above list), two-region layout
  above; touch-friendly targets for the mobile-first audience.

## Files
- `src/App.tsx` (extend — main composition)
- `src/index.css` (fonts + tokens + globals)
- `src/data/spots.ts` (new — seed data)
- `src/i18n/translations.ts`, `src/i18n/LanguageContext.tsx` (new)
- `src/lib/mapLinks.ts` (new)
- `src/hooks/useSpots.ts` (new — merges seeded + localStorage spots)
- `src/components/*` (new — Header, Hero, HeroScene (three.js), SpotsMap, SpotsList/SpotCard, AddSpotForm, LanguageSwitcher, Footer)
- `package.json` (add `@vis.gl/react-google-maps`, `three`, `@react-three/fiber`, `@react-three/drei`)

## Verification
- With no key: page loads, all sections + spot cards + map/apple links work; map area
  shows the key placeholder.
- With `VITE_GOOGLE_MAPS_API_KEY` set: markers render, info windows open, deep links
  open Google/Apple Maps.
- Switch through all 5 languages: UI copy and spot notes translate, Indic scripts
  render with correct fonts, choice persists on reload.
- Add a location via the form (geolocation + map pin), confirm it appears on the
  map/list and survives reload; remove it and confirm it's gone.
- three.js hero scene animates smoothly, stays behind legible text, and renders a
  static frame under `prefers-reduced-motion`.
- Check ~1000px breakpoint: layout collapses cleanly; verify AA text contrast on the
  dark ground.
