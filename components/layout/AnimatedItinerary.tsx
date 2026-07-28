"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Car, Bus, Plane, Ship, RotateCcw } from "lucide-react";

type GroundMode = "car" | "minibus" | "boat";

type ItineraryStop = {
  day: string | number;
  location: string;
};

type AnimatedItineraryProps = {
  stops: ItineraryStop[];
  /** Ground transport used between stops once on the road (the flights in/out of Windhoek are automatic). */
  transportMode?: GroundMode;
  /** Seconds of *travel* for one full loop of the whole route (dwell time at each city is added on top). */
  duration?: number;
  /** Seconds the marker pauses at each city stop before continuing. */
  dwellSeconds?: number;
};

const GROUND_ICON: Record<GroundMode, typeof Car> = {
  car: Car,
  minibus: Bus,
  boat: Ship,
};

const GROUND_LABEL: Record<GroundMode, string> = {
  car: "En véhicule 4x4",
  minibus: "En minibus",
  boat: "En bateau",
};

/**
 * Same projection as NamibiaCardMap.tsx (real lat/lon, longitude compressed
 * by cos(avg. latitude), viewBox 680x671) — keep these files' coordinates in
 * sync if you re-project or add new destinations.
 */
const NAMIBIA_CITIES: Record<string, { x: number; y: number }> = {
  windhoek: { x: 278.4, y: 313.5 },
  swakopmund: { x: 159.7, y: 319.5 },
  "walvis bay": { x: 158.7, y: 333.5 },
  sesriem: { x: 218.8, y: 411.3 },
  sossusvlei: { x: 197.9, y: 423.1 },
  solitaire: { x: 228.9, y: 379.4 },
  naukluft: { x: 220.0, y: 400.0 },
  namibrand: { x: 228.1, y: 436.6 },
  wolwedans: { x: 228.1, y: 436.6 },
  twyfelfontein: { x: 152.3, y: 213.7 },
  damaraland: { x: 148.0, y: 200.0 },
  palmwag: { x: 148.4, y: 183.5 },
  spitzkoppe: { x: 188.6, y: 276.8 },
  "cape cross": { x: 133.7, y: 273.4 },
  etosha: { x: 242.0, y: 133.9 },
  otjiwarongo: { x: 258.2, y: 207.7 },
  okonjima: { x: 262.9, y: 214.6 },
  waterberg: { x: 285.4, y: 204.5 },
  mariental: { x: 319.4, y: 418.1 },
  kalahari: { x: 316.3, y: 406.3 },
  "intu afrika": { x: 316.3, y: 406.3 },
  naankuse: { x: 288.5, y: 330.6 },
  "na'ankuse": { x: 288.5, y: 330.6 },
};

const WINDHOEK = NAMIBIA_CITIES.windhoek;
/** Fixed off-map point representing "international flight", just beyond the country's NE edge. */
const ABROAD = { x: 660, y: 25 };

const NAMIBIA_OUTLINE =
  "M244.1,617.0 L209.6,578.9 L191.4,542.0 L181.2,492.9 L169.7,456.4 L154.2,378.7 L153.1,318.3 L147.2,290.8 L129.1,270.0 L105.2,228.3 L80.7,167.8 L70.6,136.1 L32.8,86.9 L30.0,48.2 L52.4,38.6 L80.2,30.0 L110.3,31.5 L137.9,54.3 L145.0,50.8 L333.2,48.6 L365.4,72.8 L477.8,79.9 L563.2,59.4 L601.2,47.9 L631.3,50.8 L649.7,62.2 L650.0,66.3 L623.8,77.7 L609.7,77.8 L580.1,97.6 L562.3,76.8 L490.7,94.5 L456.2,96.1 L454.8,275.8 L409.0,277.6 L409.0,424.8 L409.0,611.2 L367.5,637.0 L342.6,640.6 L313.4,631.1 L292.5,627.4 L284.7,605.9 L266.4,592.0 L244.1,617.0 Z";

function findCityCoords(location: string): { x: number; y: number } | null {
  const normalized = location.toLowerCase().split(/[(/-]/)[0].trim();
  if (NAMIBIA_CITIES[normalized]) return NAMIBIA_CITIES[normalized];
  const match = Object.entries(NAMIBIA_CITIES).find(
    ([key]) => normalized.includes(key) || location.toLowerCase().includes(key),
  );
  return match ? match[1] : null;
}

const isWindhoek = (p: { x: number; y: number }) =>
  Math.hypot(p.x - WINDHOEK.x, p.y - WINDHOEK.y) < 1;

const sameSpot = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.hypot(a.x - b.x, a.y - b.y) < 1;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type TimelineSegment =
  | {
      type: "travel";
      from: number;
      to: number;
      start: number;
      end: number;
      mode: "plane" | GroundMode;
    }
  | {
      type: "dwell";
      at: number;
      start: number;
      end: number;
      mode: "plane" | GroundMode;
    };

export default function AnimatedItinerary({
  stops,
  transportMode = "car",
  duration = 22,
  dwellSeconds = 0.5,
}: AnimatedItineraryProps) {
  const GroundIcon = GROUND_ICON[transportMode];

  // --- Resolve each stop to a coordinate
  const resolved = stops.map((stop) => ({
    ...stop,
    coords: findCityCoords(stop.location),
  }));
  const groundStopsRaw = resolved.map((s, i) => {
    if (s.coords) return { ...s, x: s.coords.x, y: s.coords.y };
    const prev =
      resolved
        .slice(0, i)
        .reverse()
        .find((p) => p.coords)?.coords ?? WINDHOEK;
    return { ...s, x: prev.x + 14 * (i + 1), y: prev.y + 6 * (i + 1) };
  });

  // --- Merge consecutive stops that land on the same city (e.g. two nights
  // in a row at the same lodge) into a single marker with a day range, so
  // labels don't stack on top of each other.
  const groundStops = groundStopsRaw.reduce<typeof groundStopsRaw>((acc, s) => {
    const last = acc[acc.length - 1];
    if (last && sameSpot(last, s)) {
      const firstDay = String(last.day).split("-")[0];
      last.day = firstDay === String(s.day) ? last.day : `${firstDay}-${s.day}`;
      return acc;
    }
    return [...acc, { ...s }];
  }, []);

  const withStart = isWindhoek(groundStops[0])
    ? groundStops
    : [
        { day: "-", location: "Windhoek", x: WINDHOEK.x, y: WINDHOEK.y },
        ...groundStops,
      ];
  const withEnd = isWindhoek(withStart[withStart.length - 1])
    ? withStart
    : [
        ...withStart,
        { day: "-", location: "Windhoek", x: WINDHOEK.x, y: WINDHOEK.y },
      ];
  const points = [
    { day: "✈", location: "Vol international", x: ABROAD.x, y: ABROAD.y },
    ...withEnd,
    { day: "✈", location: "Vol international", x: ABROAD.x, y: ABROAD.y },
  ];
  // Mode of the leg arriving at each point (index 0 = mode of the very first leg too)
  const modeAt: ("plane" | GroundMode)[] = points.map((_, i) =>
    i <= 1 || i === points.length - 1 ? "plane" : transportMode,
  );

  // --- Build a timeline mixing travel segments (distance-weighted) with a
  // fixed dwell pause at every real city stop (not the two off-map "abroad" points).
  const segLengths = points
    .slice(1)
    .map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
  const weights = segLengths.map((len) => Math.max(len, 10));
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;

  const timeline: TimelineSegment[] = [];
  let t = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const travelDur = (weights[i] / totalWeight) * duration;
    timeline.push({
      type: "travel",
      from: i,
      to: i + 1,
      start: t,
      end: t + travelDur,
      mode: modeAt[i + 1],
    });
    t += travelDur;
    const isRealStop = i + 1 >= 1 && i + 1 <= points.length - 2;
    if (isRealStop) {
      timeline.push({
        type: "dwell",
        at: i + 1,
        start: t,
        end: t + dwellSeconds,
        mode: modeAt[i + 1],
      });
      t += dwellSeconds;
    }
  }
  const totalLoop = t || 1;

  // --- Keyframes for the reveal line: pathLength must match the *marker's*
  // cumulative distance travelled, not a naive linear 0→1 over totalLoop.
  // Otherwise the line (which doesn't know about dwell pauses) drifts out of
  // sync with the marker (which does pause). Holding the value flat across
  // each dwell segment, and stepping it by the same distance-weight the
  // marker uses for each travel segment, keeps the two perfectly in lockstep.
  const cumDist = [0];
  for (let i = 0; i < weights.length; i++) {
    cumDist.push(cumDist[i] + weights[i] / totalWeight);
  }
  const revealTimes = [0];
  const revealValues = [0];
  timeline.forEach((seg) => {
    revealValues.push(
      seg.type === "travel" ? cumDist[seg.to] : cumDist[seg.at],
    );
    revealTimes.push(seg.end);
  });
  const revealTimesNorm = revealTimes.map((tm) => tm / totalLoop);

  // Cumulative fractions (0-1) of each *stop* point, used only for the label pop-in timing below.
  const stopArrivalFractions = points.map((_, i) => {
    const seg = timeline.find((s) =>
      s.type === "travel" ? s.to === i : s.at === i,
    );
    return seg ? seg.start / totalLoop : 0;
  });

  // --- Continuous, looping marker driven by requestAnimationFrame
  const [marker, setMarker] = useState({
    x: points[0].x,
    y: points[0].y,
    mode: modeAt[0] as "plane" | GroundMode,
    // true while flying the first (abroad → Windhoek) leg, i.e. landing;
    // false while flying the last (Windhoek → abroad) leg, i.e. departing.
    landing: true,
  });
  const [revealKey, setRevealKey] = useState(0);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    function frame(now: number) {
      if (startRef.current === null) startRef.current = now;
      const elapsed = ((now - startRef.current) / 1000) % totalLoop;

      const seg =
        timeline.find((s) => elapsed >= s.start && elapsed <= s.end) ??
        timeline[0];
      if (seg.type === "dwell") {
        const p = points[seg.at];
        setMarker((m) => ({
          x: p.x,
          y: p.y,
          mode: seg.mode,
          landing: m.landing,
        }));
      } else {
        const span = seg.end - seg.start || 1;
        const localT = (elapsed - seg.start) / span;
        const a = points[seg.from];
        const b = points[seg.to];
        setMarker({
          x: lerp(a.x, b.x, localT),
          y: lerp(a.y, b.y, localT),
          mode: seg.mode,
          // The very first travel leg (from index 0, "abroad") is the plane
          // descending into Windhoek. Every other plane leg is a departure.
          landing: seg.mode === "plane" && seg.from === 0,
        });
      }
      rafRef.current = requestAnimationFrame(frame);
    }
    rafRef.current = requestAnimationFrame(frame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stops, transportMode, duration, dwellSeconds, revealKey]);

  const isPlane = marker.mode === "plane";

  return (
    <div className="w-full rounded-xl border border-[var(--sand)] bg-[var(--paper)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex flex-col items-start gap-2 text-md font-medium text-[var(--ink)]">
          <div className="flex items-center gap-2">
            <Plane className="h-8 w-8 rotate-180 text-[var(--teal-deep)]" />
            Arrivée : Windhoek
          </div>
          <div className="flex items-center gap-2">
            <GroundIcon className="h-8 w-8 text-[var(--teal-deep)]" />
            Parcourir la Namibie en{" "}
            {GROUND_LABEL[transportMode].replace(/^En /, "")}
          </div>
          <div className="flex items-center gap-2">
            <Plane className="h-8 w-8 text-[var(--teal-deep)]" />
            Départ : Windhoek
          </div>
        </span>
        {/* <button
          onClick={() => {
            startRef.current = null;
            setRevealKey((k) => k + 1);
          }}
          className="flex items-center gap-1 text-xs text-[var(--teal-deep)] hover:underline"
        >
          <RotateCcw className="h-3 w-3" />
          Rejouer
        </button> */}
      </div>

      <div className="overflow-x-auto">
        <svg
          key={revealKey}
          viewBox="0 0 680 671"
          width="100%"
          className="mx-auto block max-w-4xl"
        >
          <path
            d={NAMIBIA_OUTLINE}
            fill="var(--sand)"
            fillOpacity={0.15}
            stroke="var(--sand)"
            strokeWidth={1.5}
            strokeLinejoin="round"
          />

          {Object.entries(NAMIBIA_CITIES).map(([name, pos]) => (
            <circle
              key={name}
              cx={pos.x}
              cy={pos.y}
              r={4}
              fill="var(--ink)"
              opacity={0.15}
            />
          ))}

          {/* Full route always visible for reference */}
          <polyline
            points={points.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="var(--teal-deep)"
            strokeOpacity={0.35}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Looping reveal sweep — keyframed to match the marker's actual travel rate and dwell pauses */}
          <motion.polyline
            points={points.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="var(--teal-deep)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: revealValues }}
            transition={{
              duration: totalLoop,
              ease: "linear",
              times: revealTimesNorm,
              repeat: Infinity,
              repeatType: "loop",
            }}
          />

          {/* Stops — each unique city gets exactly one marker + label now */}
          {points.slice(1, -1).map((p, i) => (
            <g key={`${p.day}-${p.location}-${i}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={7}
                fill="var(--paper)"
                stroke="var(--teal-deep)"
                strokeWidth={2}
              />
              <text
                x={p.x + 10}
                y={p.y - 10}
                className="fill-[var(--ink)] text-[14px] font-medium"
              >
                {p.day === "-" ? (
                  p.location
                ) : (
                  <>
                    <tspan x={p.x + 10} dy="0" className="font-semibold">
                      J{p.day}
                    </tspan>
                    <tspan x={p.x + 10} dy="16">
                      {p.location}
                    </tspan>
                  </>
                )}
              </text>
            </g>
          ))}

          {/* Moving marker: two stacked icons, cross-fading via plain opacity so it always renders */}
          <g transform={`translate(${marker.x}, ${marker.y})`}>
            <circle
              r={20}
              fill="var(--gold)"
              stroke="var(--paper)"
              strokeWidth={1.5}
            />
            <foreignObject
              x={-12}
              y={-12}
              width={24}
              height={24}
              style={{
                opacity: isPlane ? 1 : 0,
                transition: "opacity 400ms ease",
              }}
            >
              <div
                className="flex h-10 w-10 items-center justify-center transition-transform duration-300"
                style={{
                  transform: marker.landing ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                <Plane className="h-8 w-8 text-[var(--ink)]" />
              </div>
            </foreignObject>
            <foreignObject
              x={-12}
              y={-12}
              width={24}
              height={24}
              style={{
                opacity: isPlane ? 0 : 1,
                transition: "opacity 400ms ease",
              }}
            >
              <div className="flex h-10 w-10 items-center justify-center">
                <GroundIcon className="h-8 w-8 text-[var(--ink)]" />
              </div>
            </foreignObject>
          </g>
        </svg>
      </div>

      <p className="mt-2 text-center text-xs text-[var(--ink)]/60">
        Vol international → Windhoek → {points.length - 4} étapes{" "}
        {GROUND_LABEL[transportMode].toLowerCase()} → Windhoek → vol
        international
      </p>
    </div>
  );
}
