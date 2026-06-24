"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { seasons } from "@/data/zimbabwe";
import { Bird, Camera, CloudRain, CloudSun, Droplets, Eye, Star, Sun, Thermometer, Zap } from "lucide-react";

const weatherLocations = [
  { name: "Harare", latitude: "-17.8292", longitude: "31.0522" },
  { name: "Victoria Falls", latitude: "-17.9243", longitude: "25.8560" },
  { name: "Hwange", latitude: "-18.6299", longitude: "26.5019" },
  { name: "Mana Pools", latitude: "-15.7350", longitude: "29.3550" },
];

const profiles = [
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "31°C",
    tempLow: "18°C",
    rain: "Modérées",
    humidity: "Haute",
    crowd: "Faible",
    rating: 3,
    ratingLabel: "Bien",
    weatherLabel: "Vert & chaud",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 76,
    rainLevel: 3,
    highlights: ["Paysages verts", "Oiseaux", "Victoria Falls", "Lumière douce"],
    highlightIcons: [Bird, Camera, Droplets, Star],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "29°C",
    tempLow: "17°C",
    rain: "Abondantes",
    humidity: "Très haute",
    crowd: "Très faible",
    rating: 2,
    ratingLabel: "Spécifique",
    weatherLabel: "Humide & luxuriant",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 70,
    rainLevel: 5,
    highlights: ["Chutes puissantes", "Ciels dramatiques", "Faune dispersée", "Tarifs bas"],
    highlightIcons: [Droplets, Camera, Eye, Zap],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "26°C",
    tempLow: "9°C",
    rain: "Rares",
    humidity: "Basse",
    crowd: "Modérée",
    rating: 4,
    ratingLabel: "Excellent",
    weatherLabel: "Doux & sec",
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 58,
    rainLevel: 1,
    highlights: ["Hwange", "Mana Pools", "Safaris", "Ciels clairs"],
    highlightIcons: [Eye, Star, Camera, Thermometer],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "34°C",
    tempLow: "14°C",
    rain: "Nulles",
    humidity: "Très basse",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Exceptionnel",
    weatherLabel: "Sec & safari",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 84,
    rainLevel: 0,
    highlights: ["Points d'eau", "Grands troupeaux", "Prédateurs", "Mana Pools à pied"],
    highlightIcons: [Droplets, Eye, Star, Camera],
  },
];
export default function ZimbabweSeason() {
  return (
    <CountrySeason
      countryName="du Zimbabwe"
      timezone="Africa/Harare"
      weatherLocations={weatherLocations}
      seasons={seasons}
      profiles={profiles}
      temperatureScaleMax={40}
    />
  );
}
