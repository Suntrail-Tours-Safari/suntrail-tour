"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { seasons } from "@/data/rwanda";
import { Bird, Camera, CloudRain, CloudSun, Droplets, Eye, Star, Sun, Thermometer, Zap } from "lucide-react";

const weatherLocations = [
  { name: "Kigali", latitude: "-1.9441", longitude: "30.0619" },
  { name: "Volcanoes", latitude: "-1.4320", longitude: "29.5960" },
  { name: "Nyungwe", latitude: "-2.5000", longitude: "29.2500" },
  { name: "Akagera", latitude: "-1.9000", longitude: "30.7500" },
];

const profiles = [
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "27°C",
    tempLow: "16°C",
    rain: "Modérées",
    humidity: "Haute",
    crowd: "Faible",
    rating: 4,
    ratingLabel: "Très bien",
    weatherLabel: "Vert & doux",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 70,
    rainLevel: 3,
    highlights: ["Gorilles", "Paysages verts", "Oiseaux", "Photographie"],
    highlightIcons: [Eye, Camera, Bird, Star],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "26°C",
    tempLow: "15°C",
    rain: "Abondantes",
    humidity: "Très haute",
    crowd: "Très faible",
    rating: 3,
    ratingLabel: "Bien équipé",
    weatherLabel: "Pluvieux & luxuriant",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 66,
    rainLevel: 5,
    highlights: ["Forêt dense", "Primates", "Ambiance brumeuse", "Tarifs bas"],
    highlightIcons: [CloudRain, Eye, Camera, Zap],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "26°C",
    tempLow: "14°C",
    rain: "Rares",
    humidity: "Modérée",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Exceptionnel",
    weatherLabel: "Sec & doux",
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 64,
    rainLevel: 1,
    highlights: ["Trekking gorilles", "Nyungwe", "Akagera", "Routes faciles"],
    highlightIcons: [Eye, Star, Bird, Camera],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "28°C",
    tempLow: "15°C",
    rain: "Faibles",
    humidity: "Modérée",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Excellent",
    weatherLabel: "Sec & clair",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 72,
    rainLevel: 1,
    highlights: ["Gorilles", "Golden monkeys", "Akagera safari", "Ciels clairs"],
    highlightIcons: [Eye, Star, Camera, Sun],
  },
];
export default function RwandaSeason() {
  return (
    <CountrySeason
      countryName="du Rwanda"
      timezone="Africa/Kigali"
      weatherLocations={weatherLocations}
      seasons={seasons}
      profiles={profiles}
      temperatureScaleMax={32}
    />
  );
}
