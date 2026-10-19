"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { seasons } from "@/data/rwanda";
import { useLocale, useTranslations } from "next-intl";
import { Bird, Camera, CloudRain, CloudSun, Droplets, Eye, Star, Sun } from "lucide-react";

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
  { name: "Kigali", latitude: "-1.9441", longitude: "30.0619" },
  { name: "Volcanoes", latitude: "-1.4320", longitude: "29.5960" },
  { name: "Nyungwe", latitude: "-2.5000", longitude: "29.2500" },
  { name: "Akagera", latitude: "-1.9000", longitude: "30.7500" },
];

const profiles = [
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "26°C",
    tempLow: "13°C",
    rain: "Faibles",
    humidity: "Modérée",
    crowd: "Élevée",
    rating: 5,
    ratingLabel: "Excellentes",
    weatherLabel: "Petite saison sèche",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 81,
    rainLevel: 1,
    highlights: ["Trek gorille", "Safari", "Randonnée"],
    highlightIcons: [Eye, Star, Camera],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "24°C",
    tempLow: "14°C",
    rain: "Importantes",
    humidity: "Élevée",
    crowd: "Faible",
    rating: 3,
    ratingLabel: "Tarifs les plus avantageux",
    weatherLabel: "Grande saison des pluies",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 75,
    rainLevel: 5,
    highlights: ["Nature luxuriante", "Tarifs réduits"],
    highlightIcons: [Bird, Star],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "25°C",
    tempLow: "12°C",
    rain: "Très faibles",
    humidity: "Faible",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Optimales",
    weatherLabel: "Grande saison sèche",
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 78,
    rainLevel: 1,
    highlights: ["Trek gorille", "Safari Big Five", "Canopy walk"],
    highlightIcons: [Eye, Star, Camera],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "24°C",
    tempLow: "14°C",
    rain: "Modérées",
    humidity: "En hausse",
    crowd: "Modérée",
    rating: 4,
    ratingLabel: "Très verdoyants",
    weatherLabel: "Petite saison des pluies",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 75,
    rainLevel: 3,
    highlights: ["Photographie", "Observation des oiseaux"],
    highlightIcons: [Camera, Bird],
  },
];
export default function RwandaSeason() {
  const t = useTranslations("Destination");
  const locale = useLocale();
  const z = t.raw("rwanda") as any;
  const localizedProfiles = profiles.map((profile, index) => ({ ...profile, ...z.profiles[index] }));
  const monthNames = locale === "fr" ? ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"] : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const localizedMonths = monthSeasonMap.map((month, index) => ({ ...month, short: monthNames[index] }));
  return (
    <CountrySeason
      countryName={locale === "fr" ? "du Rwanda" : "Rwanda"}
      timezone="Africa/Kigali"
      weatherLocations={weatherLocations}
      seasons={z.seasons ?? seasons}
      profiles={localizedProfiles}
      temperatureScaleMax={32}
      monthSeasonMap={localizedMonths}
    />
  );
}
