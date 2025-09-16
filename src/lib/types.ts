export interface Planet {
  id: string;
  name: string;
  description: string;
  overview: {
    diameter: string;
    mass: string;
    orbitalPeriod: string;
    gravity: string;
    avgTemp: string;
  };
  image: string;
  texture: string;
  gallery: { id: string; imageHint: string }[];
  discoveries: {
    year: string;
    event: string;
  }[];
  distanceFromSun: number; // in AU
  diameterKm: number;
  orbitalPeriodDays: number;
}
