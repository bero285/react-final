import { useState, useEffect } from "react";

import MercuryImage from "../assets/planet-mercury.svg";

export interface ApiPlanetData {
  name: string;
  mass: number;
  radius: number;
  period: number;
  semi_major_axis: number;
  temperature: number;
  distance_light_year: number;
  host_star_mass: number;
  host_star_temperature: number;
}

export interface PlanetData {
  name: string;
  color: string;
  Img: string;
  mass: number;
  radius: number;
  period: number;
  semi_major_axis: number;
  temperature: number;
  distance_light_year: number;
  host_star_mass: number;
  host_star_temperature: number;
}

export function usePlanetsData() {
  const [planets, setPlanets] = useState<PlanetData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlanets() {
      try {
        const response = await fetch(
          "https://api.api-ninjas.com/v1/planets?max_mass=1",
          {
            headers: {
              "X-Api-Key": "vTNchkPWFTrmvc0Iw9ep27SUNoXzvTMbdt9ueW4v",
            },
          },
        );
        const data: ApiPlanetData[] = await response.json();
        const slicedData = data.slice(0, 8);

        const planetList: PlanetData[] = slicedData.map(
          (planet: ApiPlanetData) => {
            return {
              name: planet.name.toUpperCase(),
              color: "hsl(220,50%,50%)",
              Img: MercuryImage,
              mass: planet.mass,
              radius: planet.radius,
              period: planet.period,
              semi_major_axis: planet.semi_major_axis,
              temperature: planet.temperature,
              distance_light_year: planet.distance_light_year,
              host_star_mass: planet.host_star_mass,
              host_star_temperature: planet.host_star_temperature,
            };
          },
        );

        setPlanets(planetList);
      } catch (error) {
        console.log("API error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPlanets();
  }, []);

  return { planets, loading };
}
