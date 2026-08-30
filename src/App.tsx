import { useState } from "react";
import { useSpots } from "./hooks/useSpots";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SpotsMap } from "./components/SpotsMap";
import { SpotsList } from "./components/SpotsList";
import { Footer } from "./components/Footer";

export default function App() {
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);
  const { spots } = useSpots();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main">
        <Hero />

        <SpotsMap
          spots={spots}
          selectedSpotId={selectedSpotId}
          onSelectSpot={setSelectedSpotId}
        />

        <SpotsList
          spots={spots}
          selectedSpotId={selectedSpotId}
          onSelectSpot={(id) => {
            setSelectedSpotId(id);
            if (id) {
              document.getElementById("map")?.scrollIntoView({ behavior: "smooth" });
            }
          }}
        />
      </main>

      <Footer />
    </>
  );
}
