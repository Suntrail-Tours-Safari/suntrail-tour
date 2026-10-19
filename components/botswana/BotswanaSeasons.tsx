"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSun,
  Wind,
  Droplets,
  Thermometer,
  Eye,
  Star,
  Camera,
  Bird,
  Zap,
} from "lucide-react";

const monthSeasonIndexes = [0, 0, 1, 1, 2, 2, 2, 3, 3, 3, 0, 0];

const seasonVisuals = [
  {
    id: 0,
    period: "Nov — Janv",
    title: "Saison verte",
    icon: CloudSun,
    tempHigh: "36°C",
    tempLow: "18°C",
    rain: "Modérées",
    humidity: "Haute",
    crowd: "Faible",
    rating: 3,
    ratingLabel: "Bien",
    weatherLabel: "Nuageux & chaud",
    skyIcon: CloudSun,
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 85,
    rainLevel: 3,
    highlights: [
      "500+ espèces d'oiseaux",
      "Végétation luxuriante",
      "Naissances animales",
      "Prix réduits",
    ],
    highlightIcons: [Bird, Eye, Star, Zap],
    text: "Paysages verdoyants, naissances dans les troupeaux, lumière photographique magnifique. Moins de visiteurs, tarifs plus attractifs.",
  },
  {
    id: 1,
    period: "Fév — Avril",
    title: "Saison des pluies",
    icon: CloudRain,
    tempHigh: "38°C",
    tempLow: "20°C",
    rain: "Abondantes",
    humidity: "Très haute",
    crowd: "Très faible",
    rating: 2,
    ratingLabel: "Spécifique",
    weatherLabel: "Pluvieux & humide",
    skyIcon: CloudRain,
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 92,
    rainLevel: 5,
    highlights: [
      "Migration zèbres",
      "Flamants roses",
      "Faune juvénile",
      "Pans inondés",
    ],
    highlightIcons: [Eye, Bird, Star, Droplets],
    text: "Les Makgadikgadi Pans se remplissent d'eau, attirant flamants roses et zèbres. Bébés animaux abondants. Chaleur intense.",
  },
  {
    id: 2,
    period: "Mai — Juillet",
    title: "Début saison sèche",
    icon: CloudSun,
    tempHigh: "28°C",
    tempLow: "8°C",
    rain: "Rares",
    humidity: "Basse",
    crowd: "Modérée",
    rating: 4,
    ratingLabel: "Excellent",
    weatherLabel: "Doux & ensoleillé",
    skyIcon: CloudSun,
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#fbbf24",
    tempBar: 55,
    rainLevel: 1,
    highlights: [
      "Okavango en crue",
      "Premiers mokoros",
      "Safari 4x4",
      "Températures douces",
    ],
    highlightIcons: [Droplets, Eye, Star, Thermometer],
    text: "Les eaux de l'Okavango commencent à monter. Excellent pour les safaris 4x4 et les premières activités de mokoro. Températures très agréables.",
  },
  {
    id: 3,
    period: "Août — Octobre",
    title: "Meilleure saison safari",
    icon: Sun,
    tempHigh: "32°C",
    tempLow: "10°C",
    rain: "Nulles",
    humidity: "Très basse",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Exceptionnel",
    weatherLabel: "Ensoleillé & sec",
    skyIcon: Sun,
    bgGradient: "from-[#1F2937] to-[#374151] ",
    accentColor: "#f59e0b",
    tempBar: 68,
    rainLevel: 0,
    highlights: [
      "Delta au maximum",
      "Grands prédateurs",
      "Lions & guépards",
      "Lycaons visibles",
    ],
    highlightIcons: [Star, Eye, Camera, Zap],
    text: "La saison la plus prisée. Les animaux se concentrent aux points d'eau, la végétation est clairsemée. Réservez très en avance.",
    featured: true,
  },
];

const botswanaWeatherLocations = [
  { name: "Gaborone", latitude: "-24.6282", longitude: "25.9231" },
  { name: "Maun", latitude: "-19.9833", longitude: "23.4167" },
  { name: "Kasane", latitude: "-17.8167", longitude: "25.1500" },
  { name: "Francistown", latitude: "-21.1700", longitude: "27.5079" },
];

type LiveWeather = {
  temperature: number;
  humidity: number;
  windSpeed: number;
};

const RainDots = ({ level }: { level: number }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <Droplets
        key={i}
        className={`w-4 h-4 transition-all duration-300 ${i <= level ? "text-white opacity-100" : "text-white/20 opacity-40"}`}
      />
    ))}
  </div>
);

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${i <= rating ? "text-white fill-white" : "text-white/20"}`}
      />
    ))}
  </div>
);

export default function Bostwana() {
  const t = useTranslations("Destination");
  const n = t.raw("botswana") as any;
  const w = n.weatherLabels;
  const months = n.monthLabels.map((short: string, i: number) => ({ short, season: monthSeasonIndexes[i] }));
  const seasons = seasonVisuals.map((season, index) => ({ ...season, ...n.seasonData[index] }));
  const [activeSeason, setActiveSeason] = useState(3);
  const [liveWeather, setLiveWeather] = useState<LiveWeather | null>(null);
  const [liveWeatherError, setLiveWeatherError] = useState(false);
  const season = seasons[activeSeason];
  const WeatherIcon = season.skyIcon;
  const liveTemp = liveWeather
    ? `${liveWeather.temperature}°C`
    : season.tempHigh;
  const currentTempLabel = liveWeather ? liveTemp : w.unavailable;
  const humidity = liveWeather ? `${liveWeather.humidity}%` : season.humidity;
  const wind = liveWeather
    ? `${liveWeather.windSpeed} km/h ${w.averageWind}`
    : season.id === 0 || season.id === 1
      ? w.warmWinds
      : w.dryWinds;
  const temperatureBar = liveWeather
    ? Math.min(100, Math.max(0, (liveWeather.temperature / 42) * 100))
    : season.tempBar;

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      try {
        setLiveWeatherError(false);

        const readings = await Promise.all(
          botswanaWeatherLocations.map(async (location) => {
            const params = new URLSearchParams({
              latitude: location.latitude,
              longitude: location.longitude,
              current: "temperature_2m,relative_humidity_2m,wind_speed_10m",
              timezone: "Africa/Gaborone",
            });

            const response = await fetch(
              `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
              { signal: controller.signal },
            );

            if (!response.ok) {
              throw new Error("Weather request failed");
            }

            const data = await response.json();
            return data.current;
          }),
        );

        const average = (values: number[]) =>
          Math.round(
            values.reduce((total, value) => total + value, 0) / values.length,
          );

        setLiveWeather({
          temperature: average(
            readings.map((current) => current.temperature_2m),
          ),
          humidity: average(
            readings.map((current) => current.relative_humidity_2m),
          ),
          windSpeed: average(readings.map((current) => current.wind_speed_10m)),
        });
      } catch (error) {
        if (!controller.signal.aborted) {
          setLiveWeatherError(true);
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, []);

  return (
    <div>
      <div className="mx-auto">
        <div className="w-full h-px bg-border mb-16" />

        {/* Month Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-6 sm:grid-cols-12 gap-1 mb-6"
        >
          {months.map((m: { short: string; season: number }, i: number) => (
            <button
              key={m.short}
              onClick={() => setActiveSeason(m.season)}
              style={
                m.season === activeSeason
                  ? { backgroundColor: "#BA6827" }
                  : undefined
              }
              className={`relative py-2 sm:py-2.5 text-[9px] sm:text-[10px] font-body font-bold uppercase tracking-wider rounded-sm transition-all duration-300 cursor-pointer ${
                m.season === activeSeason
                  ? "bg-[#BA6827] text-white shadow-md"
                  : "bg-card border border-border/60 text-muted-foreground hover:bg-muted"
              }`}
            >
              {m.short}
              {m.season === activeSeason && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#BA6827]" />
              )}
            </button>
          ))}
        </motion.div>

        {/* Weather Widget */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-sm bg-secondary text-secondary-foreground"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${season.bgGradient} pointer-events-none`}
            />

            {season.featured && (
              <div className="absolute top-4 right-4 z-10 px-3 py-1.5 text-[9px] font-body font-bold uppercase tracking-[0.2em] bg-[#BA6827] text-white rounded-sm">
                ★ {w.topSafari}
              </div>
            )}

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-0">
              {/* LEFT — Main weather display */}
              <div className="p-6 md:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/20">
                <div>
                  <p className="text-[10px] font-body font-semibold uppercase tracking-[0.22em] text-white">
                    {season.period}
                  </p>
                  <div className="mt-4 mb-10 flex items-start gap-4">
                    <WeatherIcon
                      className="w-12 h-12 md:w-16 md:h-16 mt-1 flex-shrink-0"
                      style={{ color: season.accentColor }}
                    />
                    <div>
                      <p className="mb-1 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                        {w.temperature}
                      </p>
                      <span className="font-display text-6xl md:text-6xl font-light text-white leading-none">
                        {currentTempLabel}
                      </span>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <div className="border border-white/20 rounded-3xl bg-white/10 px-3 py-2">
                          <span className="font-body text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70">
                            Min
                          </span>
                          <span className="font-body text-4xl font-semibold text-white">
                            {season.tempLow}
                          </span>
                        </div>
                        <div className="border border-white/20 rounded-3xl bg-white/10 px-3 py-2">
                          <span className="font-body text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70">
                            Max
                          </span>
                          <span className="font-body text-4xl font-semibold text-white">
                            {season.tempHigh}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="mt-10 font-display text-2xl font-light text-white">
                    {season.title}
                  </span>{" "}
                  <br />
                  <span className="font-body text-xl text-white">
                    {season.weatherLabel}
                  </span>
                  <p className="mt-2 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    {liveWeather
                    ? w.currentAverage
                      : liveWeatherError
                        ? w.seasonalAverages
                        : w.loadingWeather}
                  </p>
                </div>

                {/* Rating */}
                <div className="mt-6 md:mt-8 pt-6 border-t border-secondary-foreground/10">
                  <p className="text-[9px] font-body font-semibold uppercase tracking-[0.2em] text-white mb-2">
                    {w.period}
                  </p>
                  <div className="flex items-center gap-3">
                    <StarRating rating={season.rating} />
                    <span
                      className="font-body text-md font-semibold"
                      style={{ color: season.accentColor }}
                    >
                      {season.ratingLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* MIDDLE — Climate metrics */}
              <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-secondary-foreground/10">
                <p className="text-[9px] font-body font-semibold uppercase tracking-[0.22em] text-white mb-6">
                  {w.conditions}
                </p>

                {/* Temp bar */}
                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <Thermometer className="w-4 h-4 md:w-5 md:h-5" />
                      {w.temperature}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {currentTempLabel}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${temperatureBar}%` }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: season.accentColor }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between font-body text-[11px] font-semibold text-white/80">
                    <span>{w.min} {season.tempLow}</span>
                    <span>{w.max} {season.tempHigh}</span>
                  </div>
                </div>

                {/* Rain */}
                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <CloudRain className="w-4 h-4 md:w-5 md:h-5" />
                      {w.precipitation}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {season.rain}
                    </span>
                  </div>
                  <RainDots level={season.rainLevel} />
                </div>

                {/* Humidity */}
                <div className="mb-5">
                  <div className="flex justify-between items-center mb-1">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <Droplets className="w-4 h-4 md:w-5 md:h-5" />
                      {w.humidity}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {humidity}
                    </span>
                  </div>
                </div>

                {/* Crowd */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-1">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <Eye className="w-4 h-4 md:w-5 md:h-5" />
                      {w.crowd}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {season.crowd}
                    </span>
                  </div>
                </div>

                {/* Wind */}
                <div className="pt-5 border-t border-secondary-foreground/10">
                  <div className="flex items-center gap-1.5">
                    <Wind className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    <span className="text-[11px] md:text-[12px] font-body text-white">
                      {wind}
                    </span>
                  </div>
                </div>
              </div>

              {/* RIGHT — Highlights + description */}
              <div className="p-6 md:p-10 flex flex-col">
                <p className="text-[9px] font-body font-semibold uppercase tracking-[0.22em] text-white mb-6">
                  {w.mustSee}
                </p>

                <div className="space-y-3 flex-1">
                  {season.highlights.map((h: string, i: number) => {
                    const Icon = season.highlightIcons[i];
                    return (
                      <div key={h} className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 md:w-10 md:h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${season.accentColor}20` }}
                        >
                          <Icon
                            className="w-4 h-4 md:w-5 md:h-5"
                            style={{ color: season.accentColor }}
                          />
                        </div>
                        <p className="text-sm text-white">{h}</p>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-8 pt-5 border-t border-secondary-foreground/10 font-body text-xs leading-[1.8] text-white">
                  {season.text}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Season quick-select labels */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
          {seasons.map((s, i) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setActiveSeason(i)}
                className={`flex items-center gap-2 md:gap-2.5 p-2.5 md:p-3 rounded-sm border transition-all duration-300 cursor-pointer text-left ${
                  activeSeason === i
                    ? "border-[#1F2937] !bg-[#1F2937] text-white shadow-md"
                    : "border-border/60 bg-card hover:bg-muted"
                }`}
              >
                <Icon
                  className="w-8 h-8 flex-shrink-0"
                  style={{
                    color: activeSeason === i ? "#FFFFFF" : undefined,
                  }}
                />
                <div>
                  <span
                    className={`text-[13px] md:text-[15px] font-bold uppercase tracking-[0.12em] ${activeSeason === i ? "text-[#B47B2A]" : "text-muted-foreground"}`}
                  >
                    {s.period}
                  </span>
                  <p
                    className={`text-[10px] font-body ${activeSeason === i ? "text-white" : "text-muted-foreground"}`}
                  >
                    {s.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
