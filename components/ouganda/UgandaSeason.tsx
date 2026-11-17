"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { seasons } from "@/data/ouganda";
import {
  Bird,
  Camera,
  CloudRain,
  CloudSun,
  Eye,
  Star,
  Sun,
} from "lucide-react";
import { useLocale } from "next-intl";
import { ugandaEnglish } from "@/components/ouganda/english";

const monthSeasonMap = [
  { short: "Jan", season: 0 },
  { short: "Fév", season: 0 },
  { short: "Mar", season: 1 },
  { short: "Avr", season: 1 },
  { short: "Mai", season: 1 },
  { short: "Juin", season: 2 },
  { short: "Juil", season: 2 },
  { short: "Aoû", season: 2 },
  { short: "Sep", season: 2 },
  { short: "Oct", season: 3 },
  { short: "Nov", season: 3 },
  { short: "Déc", season: 0 },
];

const weatherLocations = [
  { name: "Kampala", latitude: "0.3476", longitude: "32.5825" },
  { name: "Bwindi", latitude: "-1.0500", longitude: "29.7000" },
  { name: "Queen Elizabeth", latitude: "-0.1833", longitude: "29.8833" },
  { name: "Murchison Falls", latitude: "2.2667", longitude: "31.5667" },
];

const profiles = [
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "28°C",
    tempLow: "17°C",
    rain: "Faibles",
    humidity: "Modérée",
    crowd: "Élevée",
    rating: 5,
    ratingLabel: "Excellentes",
    weatherLabel: "Première saison sèche",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 88,
    rainLevel: 2,
    highlights: ["Trek gorille", "Safari", "Randonnée"],
    highlightIcons: [Eye, Star, Camera],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "26°C",
    tempLow: "17°C",
    rain: "Importantes",
    humidity: "Élevée",
    crowd: "Très faible",
    rating: 3,
    ratingLabel: "Tarifs les plus avantageux",
    weatherLabel: "Grandes pluies",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 81,
    rainLevel: 5,
    highlights: ["Nature luxuriante", "Tarifs réduits"],
    highlightIcons: [Bird, Star],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "26°C",
    tempLow: "16°C",
    rain: "Faibles",
    humidity: "Faible",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Optimales",
    weatherLabel: "Grande saison sèche",
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 81,
    rainLevel: 1,
    highlights: ["Trek gorille", "Safari en savane", "Chimpanzés"],
    highlightIcons: [Eye, Star, Camera],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "27°C",
    tempLow: "17°C",
    rain: "Fréquentes",
    humidity: "Élevée",
    crowd: "Faible",
    rating: 3,
    ratingLabel: "Calme et verdoyant",
    weatherLabel: "Petites pluies",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 84,
    rainLevel: 4,
    highlights: ["Photographie", "Observation des oiseaux"],
    highlightIcons: [Camera, Bird],
  },
];

export default function UgandaSeason() {
  const locale = useLocale();
  const english = locale === "en";
  const localizedSeasons = seasons.map((season, index) => ({
    ...season,
    ...(english ? ugandaEnglish.seasons[index] : {}),
  }));
  const localizedProfiles = profiles.map((profile, index) => ({
    ...profile,
    ...(english ? ugandaEnglish.profiles[index] : {}),
  }));

  return (
    <CountrySeason
      countryName={english ? "of Uganda" : "de l'Ouganda"}
      timezone="Africa/Kampala"
      weatherLocations={weatherLocations}
      seasons={localizedSeasons}
      profiles={localizedProfiles}
      temperatureScaleMax={32}
      monthSeasonMap={monthSeasonMap}
    />
  );
}
