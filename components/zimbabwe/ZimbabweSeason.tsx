"use client";

import CountrySeason from "@/components/destination/CountrySeason";
import { useLocale, useTranslations } from "next-intl";
import { Bird, Camera, CloudRain, CloudSun, Droplets, Eye, Star, Sun } from "lucide-react";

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
    tempHigh: "33°C",
    tempLow: "18°C",
    rain: "Orages ponctuels",
    humidity: "En hausse",
    crowd: "Basse",
    rating: 3,
    ratingLabel: "Basse saison",
    weatherLabel: "Verte et luxuriante",
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 82,
    rainLevel: 3,
    highlights: ["Photographie", "Observation des oiseaux"],
    highlightIcons: [Camera, Bird],
  },
  {
    icon: CloudRain,
    skyIcon: CloudRain,
    tempHigh: "27°C",
    tempLow: "16°C",
    rain: "Fréquentes",
    humidity: "Élevée",
    crowd: "Très basse",
    rating: 2,
    ratingLabel: "Tarifs les plus bas",
    weatherLabel: "Cœur des pluies",
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 67,
    rainLevel: 5,
    highlights: ["Chutes Victoria à leur maximum", "Tarifs réduits"],
    highlightIcons: [Droplets, Star],
  },
  {
    icon: CloudSun,
    skyIcon: CloudSun,
    tempHigh: "26°C",
    tempLow: "8°C",
    rain: "Quasi nulles",
    humidity: "Basse",
    crowd: "Modérée",
    rating: 4,
    ratingLabel: "Excellent",
    weatherLabel: "Nuits fraîches à froides",
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 65,
    rainLevel: 1,
    highlights: ["Réouverture des camps", "Conditions idéales pour les safaris"],
    highlightIcons: [Eye, Camera],
  },
  {
    icon: Sun,
    skyIcon: Sun,
    tempHigh: "34°C",
    tempLow: "12°C",
    rain: "Nulles",
    humidity: "Basse",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Top safari",
    weatherLabel: "Chaleur croissante, visibilité excellente",
    bgGradient: "from-[#1F2937] to-[#374151]",
    accentColor: "#f59e0b",
    tempBar: 85,
    rainLevel: 0,
    highlights: ["Safari à pied à Mana Pools", "Éléphants de Hwange", "Faune concentrée autour des points d'eau"],
    highlightIcons: [Eye, Star, Droplets],
  },
];
export default function ZimbabweSeason() {
  const locale = useLocale();
  const t = useTranslations("Destination");
  const z = t.raw("zimbabwe") as any;
  const translatedProfiles = profiles.map((profile, index) => ({ ...profile, ...z.profiles[index] }));
  return (
    <CountrySeason
      countryName={locale === "fr" ? "du Zimbabwe" : "Zimbabwe"}
      timezone="Africa/Harare"
      weatherLocations={weatherLocations}
      seasons={z.seasons}
      profiles={translatedProfiles}
      temperatureScaleMax={40}
    />
  );
}
