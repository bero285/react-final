import React, { useContext, useEffect } from "react";
import { MyContext } from "../Context";
import { usePlanetsData } from "../service/api";
import { motion, AnimatePresence } from "framer-motion";
import PlanetBar from "./PlanetBars";

function formatMass(mass: number): string {
  if (!mass) return "N/A";
  return `${mass.toFixed(4)} J`;
}

function formatRadius(radius: number): string {
  if (!radius) return "N/A";
  return `${radius.toFixed(4)} J`;
}

function formatPeriod(period: number): string {
  if (!period) return "N/A";
  if (period > 365) {
    return `${(period / 365.25).toFixed(2)} YRS`;
  }
  return `${period.toFixed(1)} DAYS`;
}

function formatTemperature(temp: number): string {
  if (!temp) return "N/A";
  const celsius = temp - 273.15;
  return `${Math.round(celsius)}°C`;
}

function formatDistance(lightYears: number): string {
  if (!lightYears) return "N/A";
  return `${lightYears.toFixed(2)} LY`;
}

function formatStarMass(mass: number): string {
  if (!mass) return "N/A";
  return `${mass.toFixed(2)} M☉`;
}

function formatStarTemp(temp: number): string {
  if (!temp) return "N/A";
  return `${temp.toFixed(0)}K`;
}

function PlanetPage() {
  const { planets, loading } = usePlanetsData();
  const { planet, setPlanet } = useContext(MyContext);

  useEffect(() => {
    if (planets.length > 0 && !planet) {
      setPlanet(planets[0].name);
    }
  }, [planets, planet, setPlanet]);

  const myPlanet = planets.find(
    (data) => data.name.toLocaleLowerCase() === planet.toLocaleLowerCase(),
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-white text-xl font-spartan">Loading...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col items-center pb-10">
      <div
        className="flex mt-24 justify-center flex-col items-center
       lg:flex-row lg:justify-center lg:pb-14 lg:mt-24"
      >
        <div className="flex justify-center items-center lg:w-[60%]">
          <AnimatePresence mode="wait">
            <motion.div
              key={planet}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ duration: 0.7 }}
              className="flex justify-center items-center"
            >
              <img
                src={myPlanet?.Img}
                alt={myPlanet?.name}
                className="pointer-events-none w-[50%] md:w-[60%] lg:w-auto relative lg:max-h-[550px]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={planet}
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center gap-3 mt-6 w-[80%] "
          >
            <h1
              className="text-white font-antonio text-4xl text-center
              md:text-left md:text-3xl font-bold tracking-wide lg:text-5xl lg:py-5"
            >
              {myPlanet?.name}
            </h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {myPlanet && (
        <motion.div
          key={`stats-${planet}`}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-center w-full mt-8 md:flex-row md:justify-center md:flex-wrap md:gap-4"
        >
          <PlanetBar info="MASS" detail={formatMass(myPlanet.mass)} />
          <PlanetBar info="RADIUS" detail={formatRadius(myPlanet.radius)} />
          <PlanetBar
            info="ORBITAL PERIOD"
            detail={formatPeriod(myPlanet.period)}
          />
          <PlanetBar
            info="TEMPERATURE"
            detail={formatTemperature(myPlanet.temperature)}
          />
          <PlanetBar
            info="DISTANCE"
            detail={formatDistance(myPlanet.distance_light_year)}
          />
          <PlanetBar
            info="STAR MASS"
            detail={formatStarMass(myPlanet.host_star_mass)}
          />
          <PlanetBar
            info="STAR TEMP"
            detail={formatStarTemp(myPlanet.host_star_temperature)}
          />
        </motion.div>
      )}
    </div>
  );
}

export default PlanetPage;
