"use client";
 
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Car, Bus, Plane, Ship, RotateCcw } from "lucide-react";
 
type TransportMode = "car" | "minibus" | "plane" | "boat";
 
type ItineraryStop = {
  day: string | number;
  location: string;
};
 
type AnimatedItineraryProps = {
  stops: ItineraryStop[];
  transportMode?: TransportMode;
  /** Total animation duration in seconds for the whole route */
  duration?: number;
};
 
const MODE_ICON: Record<TransportMode, typeof Car> = {
  car: Car,
  minibus: Bus,
  plane: Plane,
  boat: Ship,
};
 
const MODE_LABEL: Record<TransportMode, string> = {
  car: "En véhicule 4x4",
  minibus: "En minibus",
  plane: "En avion",
  boat: "En bateau",
};
 
/**
 * Approximate positions of every city/site used across Suntrail's circuits,
 * projected from real lat/lon onto a 480x600 viewBox (equirectangular, not
 * geodesically precise — good enough for an illustrative route map).
 * Add new sites here as new circuits are built.
 */
const NAMIBIA_CITIES: Record<string, { x: number; y: number }> = {
  windhoek: { x: 290, y: 292 },
  swakopmund: { x: 171, y: 297 },
  "walvis bay": { x: 165, y: 305 },
  sesriem: { x: 231, y: 383 },
  sossusvlei: { x: 210, y: 393 },
  solitaire: { x: 241, y: 353 },
  naukluft: { x: 235, y: 375 },
  namibrand: { x: 235, y: 375 },
  wolwedans: { x: 235, y: 375 },
  twyfelfontein: { x: 164, y: 199 },
  damaraland: { x: 160, y: 190 },
  palmwag: { x: 160, y: 170 },
  spitzkoppe: { x: 200, y: 257 },
  "cape cross": { x: 145, y: 254 },
  etosha: { x: 254, y: 124 },
  otjiwarongo: { x: 270, y: 193 },
  okonjima: { x: 275, y: 199 },
  waterberg: { x: 297, y: 190 },
  mariental: { x: 332, y: 389 },
  kalahari: { x: 329, y: 378 },
  "intu afrika": { x: 329, y: 378 },
  naankuse: { x: 300, y: 275 },
  "na'ankuse": { x: 300, y: 275 },
};
 
/** Simplified Namibia outline (schematic, not survey-accurate) for visual context. */
const NAMIBIA_OUTLINE =
  "M42,42 L119,44 L310,68 L357,72 L427,77 L450,265 L422,397 L380,547 L263,575 L170,289 L119,119 Z";
 
function findCityCoords(location: string): { x: number; y: number } | null {
  const normalized = location
    .toLowerCase()
    .split(/[(/-]/)[0]
    .trim();
 
  if (NAMIBIA_CITIES[normalized]) return NAMIBIA_CITIES[normalized];
 
  const match = Object.entries(NAMIBIA_CITIES).find(
    ([key]) => normalized.includes(key) || location.toLowerCase().includes(key)
  );
  return match ? match[1] : null;
}
 
export default function AnimatedItinerary({
  stops,
  transportMode = "car",
  duration = 6,
}: AnimatedItineraryProps) {
  const [playKey, setPlayKey] = useState(0);
 
  const points = useMemo(() => {
    const resolved = stops.map((stop) => ({
      ...stop,
      coords: findCityCoords(stop.location),
    }));
    // Fallback for any unmatched stop: nudge from the previous point so
    // nothing collapses to (0,0). Extend NAMIBIA_CITIES instead when possible.
    return resolved.map((s, i) => {
      if (s.coords) return { ...s, x: s.coords.x, y: s.coords.y };
      const prev =
        resolved
          .slice(0, i)
          .reverse()
          .find((p) => p.coords)?.coords ?? { x: 240, y: 300 };
      return { ...s, x: prev.x + 14 * (i + 1), y: prev.y + 6 * (i + 1) };
    });
  }, [stops]);
 
  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
 
  const segmentLengths = points.slice(1).map((p, i) => {
    const prev = points[i];
    return Math.hypot(p.x - prev.x, p.y - prev.y);
  });
  const totalLength = segmentLengths.reduce((a, b) => a + b, 0) || 1;
  const cumulativeTimes = [0];
  segmentLengths.reduce((acc, len) => {
    const t = acc + len / totalLength;
    cumulativeTimes.push(t);
    return t;
  }, 0);
 
  const Icon = MODE_ICON[transportMode];
 
  return (
    <div className="w-full rounded-xl border border-[var(--sand)] bg-[var(--paper)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
          <Icon className="h-4 w-4 text-[var(--teal-deep)]" />
          {MODE_LABEL[transportMode]}
        </span>
        <button
          onClick={() => setPlayKey((k) => k + 1)}
          className="flex items-center gap-1 text-xs text-[var(--teal-deep)] hover:underline"
        >
          <RotateCcw className="h-3 w-3" />
          Rejouer
        </button>
      </div>
 
      <div className="overflow-x-auto">
        <svg
          key={playKey}
          viewBox="0 0 480 600"
          width="100%"
          className="mx-auto block max-w-md"
        >
          {/* Namibia outline for context */}
          <path
            d={NAMIBIA_OUTLINE}
            fill="var(--sand)"
            fillOpacity={0.15}
            stroke="var(--sand)"
            strokeWidth={1.5}
          />
 
          {/* All known reference cities, dimmed unless part of this itinerary */}
          {Object.entries(NAMIBIA_CITIES).map(([name, pos]) => (
            <circle
              key={name}
              cx={pos.x}
              cy={pos.y}
              r={2.5}
              fill="var(--ink)"
              opacity={0.15}
            />
          ))}
 
          {/* Static background route */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="var(--sand)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
 
          {/* Animated colored route reveal */}
          <motion.polyline
            points={polylinePoints}
            fill="none"
            stroke="var(--teal-deep)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration, ease: "linear" }}
          />
 
          {/* Moving transport icon */}
          <motion.g
            initial={{ x: points[0]?.x ?? 0, y: points[0]?.y ?? 0 }}
            animate={{
              x: points.map((p) => p.x),
              y: points.map((p) => p.y),
            }}
            transition={{ duration, ease: "linear", times: cumulativeTimes }}
          >
            <circle r={11} fill="var(--gold)" />
            <foreignObject x={-7} y={-7} width={14} height={14}>
              <Icon className="h-3.5 w-3.5 text-[var(--ink)]" />
            </foreignObject>
          </motion.g>
 
          {/* Itinerary stops */}
          {points.map((p, i) => (
            <g key={`${p.day}-${p.location}`}>
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={5}
                fill="var(--paper)"
                stroke="var(--teal-deep)"
                strokeWidth={2}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: cumulativeTimes[i] * duration, duration: 0.2 }}
              />
              <motion.text
                x={p.x + 8}
                y={p.y - 6}
                className="fill-[var(--ink)] text-[9px] font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: cumulativeTimes[i] * duration, duration: 0.3 }}
              >
                {`J${p.day} · ${p.location}`}
              </motion.text>
            </g>
          ))}
        </svg>
      </div>
 
      <p className="mt-2 text-center text-xs text-[var(--ink)]/60">
        {points.length} étapes à travers la Namibie
      </p>
    </div>
  );
}
 