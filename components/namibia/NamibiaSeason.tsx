"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Bird,
  Camera,
  CloudRain,
  CloudSun,
  Droplets,
  Eye,
  Mountain,
  Star,
  Sun,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react";

const months = [
  { index: 0, season: 0 }, { index: 1, season: 1 }, { index: 2, season: 1 },
  { index: 3, season: 1 }, { index: 4, season: 2 }, { index: 5, season: 2 },
  { index: 6, season: 2 }, { index: 7, season: 3 }, { index: 8, season: 3 },
  { index: 9, season: 3 }, { index: 10, season: 0 }, { index: 11, season: 0 },
];

const seasons = [
  {
    id: 0,
    period: "Nov — Janv",
    title: "Début de saison verte",
    icon: CloudSun,
    tempHigh: "40°C",
    tempLow: "20°C",
    rain: "Brèves au nord",
    humidity: "Modérée",
    crowd: "Faible",
    rating: 3,
    ratingLabel: "Bien",
    weatherLabel: "Chaud & photographique",
    skyIcon: CloudSun,
    bgGradient: "from-emerald-900/80 to-teal-800/60",
    accentColor: "#4ade80",
    tempBar: 90,
    rainLevel: 2,
    highlights: [
      "Oiseaux migrateurs",
      "Lumière somptueuse",
      "Naissances animales",
      "Prix réduits",
    ],
    highlightIcons: [Bird, Camera, Star, Zap],
    text: "Les premières pluies transforment le nord en paysage verdoyant. Lumière photographique somptueuse, naissances animales, moins de touristes. La chaleur est intense dans le désert mais les côtes restent tempérées.",
  },
  {
    id: 1,
    period: "Fév — Avril",
    title: "Saison des pluies",
    icon: CloudRain,
    tempHigh: "38°C",
    tempLow: "19°C",
    rain: "Localisées",
    humidity: "Haute",
    crowd: "Très faible",
    rating: 2,
    ratingLabel: "Spécifique",
    weatherLabel: "Chaud & humide au nord",
    skyIcon: CloudRain,
    bgGradient: "from-slate-800/90 to-blue-900/70",
    accentColor: "#60a5fa",
    tempBar: 86,
    rainLevel: 4,
    highlights: [
      "Faune juvénile",
      "Paysages verdoyants",
      "Ciels dramatiques",
      "Tarifs bas",
    ],
    highlightIcons: [Star, Eye, Camera, Zap],
    text: "Saison humide, chaleur intense dans le désert. Les chutes de pluie sont brèves et surtout localisées au nord. Le paysage est verdoyant et les bébés animaux abondants. Etosha reste accessible.",
  },
  {
    id: 2,
    period: "Mai — Juillet",
    title: "Début saison sèche",
    icon: CloudSun,
    tempHigh: "26°C",
    tempLow: "5°C",
    rain: "Rares",
    humidity: "Basse",
    crowd: "Modérée",
    rating: 4,
    ratingLabel: "Excellent",
    weatherLabel: "Doux & ensoleillé",
    skyIcon: CloudSun,
    bgGradient: "from-[#25332C] to-[#364A3F]",
    accentColor: "#5B7A6B",
    tempBar: 55,
    rainLevel: 1,
    highlights: [
      "Fish River Canyon",
      "Dunes rouges",
      "Autotour idéal",
      "Etosha s'anime",
    ],
    highlightIcons: [Mountain, Camera, Star, Eye],
    text: "Températures douces et agréables, idéales pour l'autotour et la randonnée. Les dunes de Sossusvlei sont d'un rouge éclatant sous les ciels bleus. Etosha commence à s'animer aux points d'eau.",
  },
  {
    id: 3,
    period: "Août — Octobre",
    title: "Meilleure saison safari",
    icon: Sun,
    tempHigh: "35°C",
    tempLow: "8°C",
    rain: "Nulles",
    humidity: "Très basse",
    crowd: "Haute",
    rating: 5,
    ratingLabel: "Exceptionnel",
    weatherLabel: "Ensoleillé & sec",
    skyIcon: Sun,
    bgGradient: "from-[#1F2937] to-[#374151] ",
    accentColor: "#60748A",
    tempBar: 78,
    rainLevel: 0,
    highlights: [
      "Etosha optimal",
      "Points d'eau actifs",
      "Dunes éclatantes",
      "Réserver tôt",
    ],
    highlightIcons: [Star, Eye, Camera, Zap],
    text: "La haute saison namibienne. La végétation est clairsemée, les animaux concentrés aux points d'eau — spectacle garanti à Etosha. Les dunes de Sossusvlei sont dans leur plus éclatante beauté.",
    featured: true,
  },
];

const namibiaWeatherLocations = [
  { name: "Windhoek", latitude: "-22.5609", longitude: "17.0658" },
  { name: "Sossusvlei", latitude: "-24.7333", longitude: "15.3667" },
  { name: "Etosha", latitude: "-18.8556", longitude: "16.3293" },
  { name: "Swakopmund", latitude: "-22.6784", longitude: "14.5266" },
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

export default function NamibiaSeason() {
  const t = useTranslations("Destination");
  const n = t.raw("namibia") as Record<string, any>;
  const [activeSeason, setActiveSeason] = useState(3);
  const [liveWeather, setLiveWeather] = useState<LiveWeather | null>(null);
  const [liveWeatherError, setLiveWeatherError] = useState(false);
  const localizedSeasons: Array<(typeof seasons)[number]> = seasons.map((baseSeason, index) => ({
    ...baseSeason,
    ...n.seasons[index],
    rain: n.rainValues[index],
    humidity: n.humidityValues[index],
    crowd: n.crowdValues[index],
    ratingLabel: n.ratingLabels[index],
    weatherLabel: n.weatherLabels[index],
    highlights: n.seasons[index].tags as string[],
  })) as Array<(typeof seasons)[number]>;
  const season = localizedSeasons[activeSeason];
  const WeatherIcon = season.skyIcon;
  const liveTemp = liveWeather
    ? `${liveWeather.temperature}°C`
    : season.tempHigh;
  const currentTempLabel = liveWeather ? liveTemp : n.unavailable;
  const humidity = liveWeather ? `${liveWeather.humidity}%` : season.humidity;
  const wind = liveWeather
    ? `${liveWeather.windSpeed} km/h ${n.averageWind}`
    : season.id === 0 || season.id === 1
      ? n.warmWinds
      : n.dryWinds;
  const temperatureBar = liveWeather
    ? Math.min(100, Math.max(0, (liveWeather.temperature / 45) * 100))
    : season.tempBar;

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      try {
        setLiveWeatherError(false);

        const readings = await Promise.all(
          namibiaWeatherLocations.map(async (location) => {
            const params = new URLSearchParams({
              latitude: location.latitude,
              longitude: location.longitude,
              current: "temperature_2m,relative_humidity_2m,wind_speed_10m",
              timezone: "Africa/Windhoek",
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-6 sm:grid-cols-12 gap-1 mb-6"
        >
          {months.map((m) => (
            <button
              key={m.index}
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
              {n.monthLabels[m.index]}
              {m.season === activeSeason && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#BA6827]" />
              )}
            </button>
          ))}
        </motion.div>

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
                ★ {n.topSafari}
              </div>
            )}

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-0">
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
                        {n.currentTemperature}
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
                  <span className="mt-5 mn-10 font-display text-2xl font-light text-white">
                    {season.title}
                  </span>{" "}
                  <br />
                  <span className="mt-1 font-body text-xl text-white">
                    {season.weatherLabel}
                  </span>
                  <p className="mt-2 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    {liveWeather
                      ? n.currentAverage
                      : liveWeatherError
                        ? n.seasonalAverages
                        : n.loadingWeather}
                  </p>
                </div>

                <div className="mt-6 md:mt-8 pt-6 border-t border-secondary-foreground/10">
                  <p className="text-[9px] font-body font-semibold uppercase tracking-[0.2em] text-white mb-2">
                    {n.safariPeriod}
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

              <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-secondary-foreground/10">
                <p className="text-[9px] font-body font-semibold uppercase tracking-[0.22em] text-white mb-6">
                  {n.conditions}
                </p>

                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <Thermometer className="w-4 h-4 md:w-5 md:h-5" />
                      {n.temperature}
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
                    <span>{n.minimum} {season.tempLow}</span>
                    <span>{n.maximum} {season.tempHigh}</span>
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <CloudRain className="w-4 h-4 md:w-5 md:h-5" />
                      {n.precipitation}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {season.rain}
                    </span>
                  </div>
                  <RainDots level={season.rainLevel} />
                </div>

                <div className="mb-5">
                  <div className="flex justify-between items-center mb-1">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <Droplets className="w-4 h-4 md:w-5 md:h-5" />
                      {n.humidity}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {humidity}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between items-center mb-1">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <Eye className="w-4 h-4 md:w-5 md:h-5" />
                      {n.visitorLevels}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {season.crowd}
                    </span>
                  </div>
                </div>

                <div className="pt-5 border-t border-secondary-foreground/10">
                  <div className="flex items-center gap-1.5">
                    <Wind className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    <span className="text-[11px] md:text-[12px] font-body text-white">
                      {wind}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-10 flex flex-col">
                <p className="text-[9px] font-body font-semibold uppercase tracking-[0.22em] text-white mb-6">
                  {n.mustSee}
                </p>

                <div className="space-y-3 flex-1">
                  {season.highlights.map((h, i) => {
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

        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
          {localizedSeasons.map((s, i) => {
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
