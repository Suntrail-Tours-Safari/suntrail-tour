"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { seasons } from "@/data/zambie";
import { Bird, Camera, CloudRain, CloudSun, Droplets, Eye, Star, Sun, Thermometer, Zap } from "lucide-react";

const weatherLocations = [
  { name: "Lusaka", latitude: "-15.3875", longitude: "28.3228" },
  { name: "Livingstone", latitude: "-17.8419", longitude: "25.8543" },
  { name: "South Luangwa", latitude: "-13.1000", longitude: "31.8000" },
  { name: "Lower Zambezi", latitude: "-15.7500", longitude: "29.3000" },
];

const profiles = [
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "32°C",
    tempLow: "20°C",
    rain: "Modérées",
    humidity: "Haute",
    crowd: "Faible",
    rating: 3,
    ratingLabel: "Bien",
    weatherLabel: "Chaud & vert",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 78,
    rainLevel: 3,
    highlights: ["Saison verte", "Oiseaux", "Naissances", "Prix doux"],
    highlightIcons: [Bird, Camera, Star, Zap],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "30°C",
    tempLow: "19°C",
    rain: "Abondantes",
    humidity: "Très haute",
    crowd: "Très faible",
    rating: 2,
    ratingLabel: "Spécifique",
    weatherLabel: "Pluvieux & luxuriant",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 72,
    rainLevel: 5,
    highlights: ["Paysages verts", "Photographie", "Cascades", "Calme"],
    highlightIcons: [Camera, Bird, Droplets, Star],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "27°C",
    tempLow: "11°C",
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
    highlights: ["Safaris", "Walking safari", "Zambèze", "Températures douces"],
    highlightIcons: [Eye, Star, Droplets, Thermometer],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "34°C",
    tempLow: "15°C",
    rain: "Nulles",
    humidity: "Très basse",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Exceptionnel",
    weatherLabel: "Sec & intense",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 84,
    rainLevel: 0,
    highlights: ["Faune aux points d'eau", "South Luangwa", "Lower Zambezi", "Victoria Falls"],
    highlightIcons: [Eye, Star, Camera, Droplets],
  },
];
export default function ZambiaSeason() {
  return (
    <CountrySeason
      countryName="de Zambie"
      timezone="Africa/Lusaka"
      weatherLocations={weatherLocations}
      seasons={seasons}
      profiles={profiles}
      temperatureScaleMax={40}
    />
  );
}
