import type { ColorKey } from "@/sanity/lib/types";

const palettes: Record<ColorKey, [string, string, string, string]> = {
  sable: ["#E8D9B8", "#D9A441", "#B8672B", "#7A3B1E"],
  dune: ["#F0C9A8", "#D9774A", "#A8452D", "#5E2318"],
  acacia: ["#CFDCCB", "#8FAE86", "#4F7A5C", "#24443A"],
};

export default function DuneCover({
  color = "sable",
  className = "",
}: {
  color?: ColorKey;
  className?: string;
}) {
  const [sky, far, mid, near] = palettes[color] ?? palettes.sable;
  return (
    <svg
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="800" height="450" fill={sky} />
      <circle cx="610" cy="130" r="46" fill="#FFF6E0" opacity=".85" />
      <path
        d="M0 300 C140 230 260 250 400 290 S660 260 800 220 V450 H0Z"
        fill={far}
      />
      <path
        d="M0 350 C120 290 280 300 420 340 S680 320 800 290 V450 H0Z"
        fill={mid}
      />
      <path
        d="M0 400 C160 350 300 370 460 395 S700 385 800 365 V450 H0Z"
        fill={near}
      />
    </svg>
  );
}
