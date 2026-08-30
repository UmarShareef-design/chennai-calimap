import { SEEDED_SPOTS } from "../data/spots";

export function useSpots() {
  return {
    spots: SEEDED_SPOTS,
  };
}
