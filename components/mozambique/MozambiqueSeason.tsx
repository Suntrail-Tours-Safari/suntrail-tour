"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { seasons } from "@/data/mozambique";
import { Bird, Camera, CloudRain, CloudSun, Droplets, Eye, Star, Sun, Thermometer, Zap } from "lucide-react";

const weatherLocations = [
  { name: "Maputo", latitude: "-25.9692", longitude: "32.5732" },
  { name: "Vilanculos", latitude: "-22.0000", longitude: "35.3167" },
  { name: "Bazaruto", latitude: "-21.6500", longitude: "35.4500" },
  { name: "Pemba", latitude: "-12.9730", longitude: "40.5178" },
];

const profiles = [
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "32°C",
    tempLow: "24°C",
    rain: "Modérées",
    humidity: "Haute",
    crowd: "Faible",
    rating: 3,
    ratingLabel: "Bien",
    weatherLabel: "Tropical & chaud",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 84,
    rainLevel: 3,
    highlights: ["Plages calmes", "Eaux chaudes", "Ambiance tropicale", "Prix doux"],
    highlightIcons: [Droplets, Sun, Star, Zap],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "31°C",
    tempLow: "23°C",
    rain: "Fortes",
    humidity: "Très haute",
    crowd: "Très faible",
    rating: 2,
    ratingLabel: "Spécifique",
    weatherLabel: "Humide & cyclonique",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 82,
    rainLevel: 5,
    highlights: ["Saison humide", "Mer chaude", "Végétation", "Calme"],
    highlightIcons: [CloudRain, Droplets, Bird, Star],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "28°C",
    tempLow: "19°C",
    rain: "Rares",
    humidity: "Basse",
    crowd: "Modérée",
    rating: 5,
    ratingLabel: "Excellent",
    weatherLabel: "Sec & lumineux",
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 68,
    rainLevel: 1,
    highlights: ["Bazaruto", "Quirimbas", "Plongée", "Ciels clairs"],
    highlightIcons: [Sun, Droplets, Camera, Star],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "30°C",
    tempLow: "21°C",
    rain: "Rares",
    humidity: "Modérée",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Exceptionnel",
    weatherLabel: "Sec & balnéaire",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 76,
    rainLevel: 1,
    highlights: ["Mer claire", "Plongée", "Baleines", "Combinés safari"],
    highlightIcons: [Droplets, Camera, Eye, Star],
  },
];
export default function MozambiqueSeason() {
  return (
    <CountrySeason
      countryName="du Mozambique"
      timezone="Africa/Maputo"
      weatherLocations={weatherLocations}
      seasons={seasons}
      profiles={profiles}
      temperatureScaleMax={38}
    />
  );
}
