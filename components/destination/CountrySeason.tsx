"use client";

import { useEffect, useState, type ComponentType, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloudRain, Droplets, Eye, Star, Thermometer, Wind } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

type Icon = ComponentType<{ className?: string; style?: CSSProperties }>;

type DataSeason = {
  period: string;
  title: string;
  text: string;
  tags: string[];
  featured?: boolean;
};

type SeasonProfile = {
  icon: Icon;
  skyIcon: Icon;
  tempHigh: string;
  tempLow: string;
  rain: string;
  humidity: string;
  crowd: string;
  rating: number;
  ratingLabel: string;
  weatherLabel: string;
  bgGradient: string;
  accentColor: string;
  tempBar: number;
  rainLevel: number;
  period?: string;
  highlights?: string[];
  highlightIcons: Icon[];
};

type MonthSeason = {
  short: string;
  season: number;
};

type WeatherLocation = {
  name: string;
  latitude: string;
  longitude: string;
};

type CountrySeasonProps = {
  countryName: string;
  timezone: string;
  weatherLocations: WeatherLocation[];
  seasons: DataSeason[];
  profiles: SeasonProfile[];
  activeDefault?: number;
  temperatureScaleMax?: number;
  monthSeasonMap?: MonthSeason[];
};

type LiveWeather = {
  temperature: number;
  humidity: number;
  windSpeed: number;
};

const defaultMonths: MonthSeason[] = [
  { short: "Jan", season: 0 },
  { short: "Fév", season: 0 },
  { short: "Mar", season: 1 },
  { short: "Avr", season: 1 },
  { short: "Mai", season: 2 },
  { short: "Juin", season: 2 },
  { short: "Juil", season: 2 },
  { short: "Aoû", season: 3 },
  { short: "Sep", season: 3 },
  { short: "Oct", season: 3 },
  { short: "Nov", season: 0 },
  { short: "Déc", season: 0 },
];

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

export default function CountrySeason({
  countryName,
  timezone,
  weatherLocations,
  seasons,
  profiles,
  activeDefault = 3,
  temperatureScaleMax = 42,
  monthSeasonMap,
}: CountrySeasonProps) {
  const locale = useLocale();
  const t = useTranslations("Destination");
  const months = (monthSeasonMap ?? defaultMonths).map((month, index) => ({
    ...month,
    short: new Intl.DateTimeFormat(locale, { month: "short" }).format(
      new Date(2026, index, 1),
    ),
  }));
  const [activeSeason, setActiveSeason] = useState(activeDefault);
  const [liveWeather, setLiveWeather] = useState<LiveWeather | null>(null);
  const [liveWeatherError, setLiveWeatherError] = useState(false);
  const season = seasons[activeSeason];
  const profile = profiles[activeSeason];
  const WeatherIcon = profile.skyIcon;
  const liveTemp = liveWeather ? `${liveWeather.temperature}°C` : profile.tempHigh;
  const currentTempLabel = liveWeather ? liveTemp : t("unavailable");
  const humidity = liveWeather ? `${liveWeather.humidity}%` : profile.humidity;
  const wind = liveWeather
    ? `${liveWeather.windSpeed} km/h ${t("averageWind")}`
    : activeSeason <= 1
      ? t("warmSeasonalWinds")
      : t("drySeasonalWinds");
  const temperatureBar = liveWeather
    ? Math.min(100, Math.max(0, (liveWeather.temperature / temperatureScaleMax) * 100))
    : profile.tempBar;
  const highlights = profile.highlights ?? season.tags;

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      try {
        setLiveWeatherError(false);

        const readings = await Promise.all(
          weatherLocations.map(async (location) => {
            const params = new URLSearchParams({
              latitude: location.latitude,
              longitude: location.longitude,
              current: "temperature_2m,relative_humidity_2m,wind_speed_10m",
              timezone,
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
          Math.round(values.reduce((total, value) => total + value, 0) / values.length);

        setLiveWeather({
          temperature: average(readings.map((current) => current.temperature_2m)),
          humidity: average(readings.map((current) => current.relative_humidity_2m)),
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
  }, [timezone, weatherLocations]);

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
              key={m.short}
              onClick={() => setActiveSeason(m.season)}
              style={m.season === activeSeason ? { backgroundColor: "#BA6827" } : undefined}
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

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-sm bg-secondary text-secondary-foreground"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${profile.bgGradient} pointer-events-none`} />

            {season.featured && (
              <div className="absolute top-4 right-4 z-10 px-3 py-1.5 text-[9px] font-body font-bold uppercase tracking-[0.2em] bg-[#BA6827] text-white rounded-sm">
                ★ {t("topSafari")}
              </div>
            )}

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-0">
              <div className="p-6 md:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/20">
                <div>
                  <p className="text-[10px] font-body font-semibold uppercase tracking-[0.22em] text-white">
                    {profile.period ?? season.period}
                  </p>
                  <div className="mt-4 mb-10 flex items-start gap-4">
                    <WeatherIcon
                      className="w-12 h-12 md:w-16 md:h-16 mt-1 flex-shrink-0"
                      style={{ color: profile.accentColor }}
                    />
                    <div>
                      <p className="mb-1 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                        {t("currentTemperature")}
                      </p>
                      <span className="font-display text-6xl md:text-6xl font-light text-white leading-none">
                        {currentTempLabel}
                      </span>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <div className="border border-white/20 rounded-3xl bg-white/10 px-3 py-2">
                          <span className="font-body text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70">
                            {t("minimum")}
                          </span>
                          <span className="font-body text-4xl font-semibold text-white">
                            {profile.tempLow}
                          </span>
                        </div>
                        <div className="border border-white/20 rounded-3xl bg-white/10 px-3 py-2">
                          <span className="font-body text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70">
                            {t("maximum")}
                          </span>
                          <span className="font-body text-4xl font-semibold text-white">
                            {profile.tempHigh}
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
                    {profile.weatherLabel}
                  </span>
                  <p className="mt-2 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    {liveWeather
                      ? t("currentAverage", { country: countryName })
                      : liveWeatherError
                        ? t("seasonalAverages")
                        : t("loadingWeather")}
                  </p>
                </div>

                <div className="mt-6 md:mt-8 pt-6 border-t border-secondary-foreground/10">
                  <p className="text-[9px] font-body font-semibold uppercase tracking-[0.2em] text-white mb-2">
                    {t("safariPeriod")}
                  </p>
                  <div className="flex items-center gap-3">
                    <StarRating rating={profile.rating} />
                    <span className="font-body text-md font-semibold" style={{ color: profile.accentColor }}>
                      {profile.ratingLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-secondary-foreground/10">
                <p className="text-[9px] font-body font-semibold uppercase tracking-[0.22em] text-white mb-6">
                  {t("conditions")}
                </p>

                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <Thermometer className="w-4 h-4 md:w-5 md:h-5" />
                      {t("temperature")}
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
                      style={{ backgroundColor: profile.accentColor }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between font-body text-[11px] font-semibold text-white/80">
                    <span>{t("minimum")} {profile.tempLow}</span>
                    <span>{t("maximum")} {profile.tempHigh}</span>
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <CloudRain className="w-4 h-4 md:w-5 md:h-5" />
                      {t("precipitation")}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {profile.rain}
                    </span>
                  </div>
                  <RainDots level={profile.rainLevel} />
                </div>

                <div className="mb-5">
                  <div className="flex justify-between items-center mb-1">
                    <span className="flex items-center gap-1.5 text-sm md:text-md font-body text-white">
                      <Droplets className="w-4 h-4 md:w-5 md:h-5" />
                      {t("humidity")}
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
                      {t("visitorLevels")}
                    </span>
                    <span className="text-sm md:text-md font-body font-semibold text-white">
                      {profile.crowd}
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
                  {t("mustSee")}
                </p>

                <div className="space-y-3 flex-1">
                  {highlights.map((h, i) => {
                    const Icon = profile.highlightIcons[i] ?? Star;
                    return (
                      <div key={h} className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 md:w-10 md:h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${profile.accentColor}20` }}
                        >
                          <Icon className="w-4 h-4 md:w-5 md:h-5" style={{ color: profile.accentColor }} />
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
          {seasons.map((s, i) => {
            const Icon = profiles[i].icon;
            return (
              <button
                key={s.period}
                onClick={() => setActiveSeason(i)}
                className={`flex items-center gap-2 md:gap-2.5 p-2.5 md:p-3 rounded-sm border transition-all duration-300 cursor-pointer text-left ${
                  activeSeason === i
                    ? "border-[#1F2937] !bg-[#1F2937] text-white shadow-md"
                    : "border-border/60 bg-card hover:bg-muted"
                }`}
              >
                <Icon
                  className="w-8 h-8 flex-shrink-0"
                  style={{ color: activeSeason === i ? "#FFFFFF" : undefined }}
                />
                <div>
                  <span
                    className={`text-[13px] md:text-[15px] font-bold uppercase tracking-[0.12em] ${activeSeason === i ? "text-[#B47B2A]" : "text-muted-foreground"}`}
                  >
                    {s.period}
                  </span>
                  <p className={`text-[10px] font-body ${activeSeason === i ? "text-white" : "text-muted-foreground"}`}>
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


