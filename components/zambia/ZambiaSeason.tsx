"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { seasons } from "@/data/zambie";
import { useLocale, useTranslations } from "next-intl";
import {
  Bird,
  Camera,
  CloudRain,
  CloudSun,
  Droplets,
  Eye,
  Footprints,
  Star,
  Sun,
  Thermometer,
  Waves,
  Zap,
} from "lucide-react";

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
    tempHigh: "34°C",
    tempLow: "20°C",
    rain: "Orages ponctuels",
    humidity: "En hausse",
    crowd: "Basse",
    rating: 3,
    ratingLabel: "Avant-saison",
    weatherLabel: "Chaleur lourde",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 85,
    rainLevel: 3,
    highlights: ["Ciels d'orage", "Avant-saison verte"],
    highlightIcons: [Zap, CloudSun],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "29°C",
    tempLow: "18°C",
    rain: "Fréquentes",
    humidity: "Élevée",
    crowd: "Très basse",
    rating: 2,
    ratingLabel: "Très calme",
    weatherLabel: "Cœur des pluies",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 72,
    rainLevel: 5,
    highlights: ["Camps fermés", "Tarifs les plus bas"],
    highlightIcons: [Droplets, Star],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "27°C",
    tempLow: "7°C",
    rain: "Quasi nulles",
    humidity: "Basse",
    crowd: "En hausse",
    rating: 4,
    ratingLabel: "Excellent",
    weatherLabel: "Fraîche & sèche",
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 68,
    rainLevel: 1,
    highlights: ["Réouverture des camps", "Débuts des safaris à pied"],
    highlightIcons: [Eye, Footprints],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "33°C",
    tempLow: "14°C",
    rain: "Nulles",
    humidity: "Très basse",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Exceptionnel",
    weatherLabel: "Top safari",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 83,
    rainLevel: 0,
    highlights: ["Safaris à pied", "Safaris en canoë", "Faune concentrée", "Chaleur croissante"],
    highlightIcons: [Footprints, Waves, Eye, Thermometer],
  },
];

export default function ZambiaSeason() {
  const t = useTranslations("Destination");
  const locale = useLocale();
  const z = t.raw("zambia") as any;
  const localizedProfiles = profiles.map((profile, index) => ({ ...profile, ...z.profiles[index] }));
  const monthNames = locale === "fr"
    ? ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"]
    : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthSeasonMap = monthNames.map((short, index) => ({
    short,
    season: index < 2 || index > 9 ? 0 : index < 4 ? 1 : index < 7 ? 2 : 3,
  }));
  return (
    <CountrySeason
      countryName={locale === "fr" ? "de Zambie" : "Zambia"}
      timezone="Africa/Lusaka"
      weatherLocations={weatherLocations}
      seasons={z.seasons ?? seasons}
      profiles={localizedProfiles}
      monthSeasonMap={monthSeasonMap}
      temperatureScaleMax={40}
    />
  );
}

