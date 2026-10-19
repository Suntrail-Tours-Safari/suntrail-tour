"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { seasons } from "@/data/mozambique";
import { useLocale, useTranslations } from "next-intl";
import { Bird, CloudRain, CloudSun, Droplets, Eye, Star, Sun } from "lucide-react";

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
    rain: "En hausse",
    humidity: "Élevée",
    crowd: "Modérée",
    rating: 3,
    ratingLabel: "Océan très chaud",
    weatherLabel: "Début de la saison des pluies",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 84,
    rainLevel: 3,
    highlights: ["Paysages verdoyants", "Plages tropicales"],
    highlightIcons: [Bird, Sun],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "29°C",
    tempLow: "23°C",
    rain: "Fréquentes",
    humidity: "Très élevée",
    crowd: "Faible",
    rating: 2,
    ratingLabel: "Tarifs les plus avantageux",
    weatherLabel: "Saison des pluies",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 76,
    rainLevel: 5,
    highlights: ["Séjours à prix réduits", "Nature luxuriante"],
    highlightIcons: [Star, Bird],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "27°C",
    tempLow: "18°C",
    rain: "Très faibles",
    humidity: "Faible",
    crowd: "En hausse",
    rating: 5,
    ratingLabel: "Excellent",
    weatherLabel: "Océan agréable",
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 71,
    rainLevel: 1,
    highlights: ["Safaris confortables", "Plongée et snorkeling"],
    highlightIcons: [Eye, Droplets],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "31°C",
    tempLow: "20°C",
    rain: "Nulles",
    humidity: "Modérée",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Haute saison",
    weatherLabel: "Visibilité sous-marine excellente",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 82,
    rainLevel: 0,
    highlights: ["Plongée exceptionnelle", "Safaris", "Croisières en dhow"],
    highlightIcons: [Droplets, Eye, Star],
  },
];
export default function MozambiqueSeason() {
  const t = useTranslations("Destination");
  const locale = useLocale();
  const z = t.raw("mozambique") as any;
  const localizedProfiles = profiles.map((profile, index) => ({ ...profile, ...z.profiles[index] }));
  const monthNames = locale === "fr" ? ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"] : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthSeasonMap = monthNames.map((short, index) => ({ short, season: index < 2 || index > 9 ? 0 : index < 4 ? 1 : index < 7 ? 2 : 3 }));
  return (
    <CountrySeason
      countryName={locale === "fr" ? "du Mozambique" : "Mozambique"}
      timezone="Africa/Maputo"
      weatherLocations={weatherLocations}
      seasons={z.seasons ?? seasons}
      profiles={localizedProfiles}
      monthSeasonMap={monthSeasonMap}
      temperatureScaleMax={38}
    />
  );
}
