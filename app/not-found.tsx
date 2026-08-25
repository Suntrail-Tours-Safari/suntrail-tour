// app/not-found.tsx
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FBF9F4] px-6 py-20">
      {/* Topographic contour background (unchanged) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
        viewBox="0 0 800 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-50 200 Q 200 120 400 200 T 850 180"
          stroke="#1B2420"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M-50 320 Q 250 260 420 340 T 850 300"
          stroke="#1B2420"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M-50 460 Q 220 400 450 470 T 850 440"
          stroke="#1B2420"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M-50 600 Q 260 540 480 610 T 850 580"
          stroke="#1B2420"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* Ambient radial glow (unchanged) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.7) 0%, transparent 70%)",
        }}
      />

      {/* Two‑column grid on md+ */}
      <div className="relative z-10 mx-auto grid w-full  grid-cols-1 place-items-center gap-12 md:grid-cols-2 md:px-[200px]">
        {/* ─── Main content column – left aligned texts ─── */}
        <div className="flex w-full flex-col items-start text-left animate-[fade-in_0.7s_ease-out]">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#BA6827]">
            Erreur 404 &middot; Hors piste
          </p>

          {/* Route illustration – centered for visual balance */}
          <div className="relative mb-8 w-full max-w-md mx-auto">
            {/* Compass rose (background) */}
            <svg
              viewBox="0 0 400 90"
              className="absolute inset-0 h-auto w-full opacity-[0.08]"
              aria-hidden="true"
            >
              <g transform="translate(200, 45)">
                <circle
                  cx="0"
                  cy="0"
                  r="44"
                  stroke="#1B2420"
                  strokeWidth="0.8"
                  fill="none"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="38"
                  stroke="#1B2420"
                  strokeWidth="0.4"
                  fill="none"
                />
                <line
                  x1="0"
                  y1="-44"
                  x2="0"
                  y2="-40"
                  stroke="#1B2420"
                  strokeWidth="1.2"
                />
                <line
                  x1="0"
                  y1="44"
                  x2="0"
                  y2="40"
                  stroke="#1B2420"
                  strokeWidth="1.2"
                />
                <line
                  x1="-44"
                  y1="0"
                  x2="-40"
                  y2="0"
                  stroke="#1B2420"
                  strokeWidth="1.2"
                />
                <line
                  x1="44"
                  y1="0"
                  x2="40"
                  y2="0"
                  stroke="#1B2420"
                  strokeWidth="1.2"
                />
                <text
                  x="0"
                  y="-47"
                  textAnchor="middle"
                  fontSize="5"
                  fill="#1B2420"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  N
                </text>
                <text
                  x="0"
                  y="52"
                  textAnchor="middle"
                  fontSize="5"
                  fill="#1B2420"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  S
                </text>
                <text
                  x="-48"
                  y="1.5"
                  textAnchor="middle"
                  fontSize="5"
                  fill="#1B2420"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  O
                </text>
                <text
                  x="48"
                  y="1.5"
                  textAnchor="middle"
                  fontSize="5"
                  fill="#1B2420"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  E
                </text>
                <path
                  d="M0,-35 L3,0 L0,4 L-3,0 Z"
                  fill="#BA6827"
                  opacity="0.7"
                  transform="rotate(-12)"
                />
                <path
                  d="M0,35 L3,0 L0,-4 L-3,0 Z"
                  fill="#1B2420"
                  opacity="0.5"
                  transform="rotate(-12)"
                />
              </g>
            </svg>

            {/* Foreground route */}
            <svg
              viewBox="0 0 400 90"
              className="relative h-auto w-full"
              aria-hidden="true"
            >
              <circle cx="20" cy="55" r="5" fill="#1F3B36" />
              <circle
                cx="20"
                cy="55"
                r="9"
                stroke="#1F3B36"
                strokeWidth="1.5"
                fill="none"
                opacity="0.4"
              />
              <path
                d="M 20 55 C 90 20, 150 85, 220 45 S 300 15, 340 40"
                stroke="#1F3B36"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="6 7"
                fill="none"
                pathLength="1"
                className="motion-safe:animate-[draw-route_1.6s_ease-out_forwards]"
                style={{ strokeDashoffset: 1 } as React.CSSProperties}
              />
              <g
                className="motion-safe:animate-[pulse-soft_3s_ease-in-out_infinite]"
                style={{ transformOrigin: "355px 40px" }}
              >
                <circle
                  cx="355"
                  cy="40"
                  r="13"
                  fill="#FBF9F4"
                  stroke="#BA6827"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <text
                  x="355"
                  y="44"
                  textAnchor="middle"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  fontSize="11"
                  fontWeight="700"
                  fill="#BA6827"
                >
                  404
                </text>
              </g>
            </svg>
          </div>
          <h1 className="mb-5 font-serif !text-[clamp(7rem,26vw,16rem)] font-semibold leading-[0.9] tracking-tight text-[#1B2420]">
            404
          </h1>

          <h2 className="mb-4 text-2xl font-semibold leading-snug text-[#1B2420] md:text-3xl">
            Ce sentier s&apos;arrête ici.
          </h2>

          <p className="mb-10  text-sm leading-relaxed text-[#5F665E]">
            La page que vous cherchez n&apos;existe pas ou a changé
            d&apos;adresse. Le reste de la carte, en revanche, est bien réel —
            reprenons la route à partir d&apos;un point connu.
          </p>

          {/* Buttons left aligned */}
          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              href="/"
              className="!inline-flex items-center justify-center gap-2 rts-btn btn-primary"
            >
              <ArrowLeft className="h-6 w-6 shrink-0" />
              Retour à l&apos;accueil
            </Link>
            <Link
              href="/circuits"
              className="rts-btn botswana-hero-quote border border-gray-300 bg-transparent text-gray-300 hover:border-[#BA6827] hover:bg-transparent"
            >
              Voir nos circuits
            </Link>
          </div>

          <p className="mt-20 text-xs text-[#5F665E]">
            Agence locale &middot; Windhoek &middot; Namibie
          </p>
        </div>

        {/* ─── Side vector column (map grid + compass) ─── */}
        <div className="hidden md:flex w-full max-w-2xl items-center justify-center animate-[fade-in_0.7s_ease-out_0.3s_both] opacity-0">
          <svg
            viewBox="0 0 300 300"
            className="h-auto w-full text-[#1B2420]"
            aria-hidden="true"
          >
            {/* Faint map grid */}
            <defs>
              <pattern
                id="map-grid"
                x="0"
                y="0"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.12"
                />
              </pattern>
            </defs>
            <rect x="0" y="0" width="300" height="300" fill="url(#map-grid)" />

            {/* Reticle: outer ring, broken at one quadrant (lock failed) */}
            <circle
              cx="150"
              cy="150"
              r="62"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.5"
              strokeDasharray="292 15"
              strokeDashoffset="-40"
            />

            {/* Searching ring, dashed, slightly offset — "still acquiring" */}
            <circle
              cx="150"
              cy="150"
              r="40"
              fill="none"
              stroke="#BA6827"
              strokeWidth="1"
              strokeDasharray="3 5"
              opacity="0.7"
            />

            {/* Crosshair ticks */}
            <g stroke="currentColor" strokeWidth="1.2" opacity="0.6">
              <line x1="150" y1="70" x2="150" y2="92" />
              <line x1="150" y1="208" x2="150" y2="230" />
              <line x1="70" y1="150" x2="92" y2="150" />
              <line x1="208" y1="150" x2="230" y2="150" />
            </g>

            {/* Center point — unresolved */}
            <circle cx="150" cy="150" r="2.5" fill="#BA6827" />
            <circle
              cx="150"
              cy="150"
              r="9"
              fill="none"
              stroke="#BA6827"
              strokeWidth="1"
              opacity="0.5"
            />

            {/* Coordinate readout — explicit error state */}
            <text
              x="150"
              y="258"
              textAnchor="middle"
              fontFamily="Archivo, sans-serif"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.12em"
              fill="#1B2420"
              opacity="0.65"
            >
              SIGNAL PERDU
            </text>
            <text
              x="150"
              y="272"
              textAnchor="middle"
              fontFamily="Work Sans, sans-serif"
              fontSize="9.5"
              fill="#5F665E"
              letterSpacing="0.04em"
            >
              Erreur 404 &middot; position introuvable
            </text>
          </svg>
        </div>
      </div>

      <style>{`
        @keyframes draw-route {
          to { stroke-dashoffset: 0; }
        }
        @keyframes pulse-soft {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.12); opacity: 1; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
