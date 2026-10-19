import {
  Car,
  Hotel,
  MapPin,
  Sun,
  Compass,
  UtensilsCrossed,
  Languages,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";

type TripFacts = {
  transport: string;
  accommodation: string;
  departureFrom: string;
  bestSeason: string;
  tourType: string;
  meals: string;
  language: string;
  groupSize: string;
};

const FACT_ROWS: { key: keyof TripFacts; icon: typeof Car }[] = [
  { key: "transport", icon: Car },
  { key: "accommodation", icon: Hotel },
  { key: "departureFrom", icon: MapPin },
  { key: "bestSeason", icon: Sun },
  { key: "tourType", icon: Compass },
  { key: "meals", icon: UtensilsCrossed },
  { key: "language", icon: Languages },
  //   { key: "groupSize", label: "Taille du groupe", icon: Users },
];

export default function TripFacts({ tripFacts }: { tripFacts: TripFacts }) {
  const t = useTranslations("Tours");
  return (
    <div>
      <ul>
        {FACT_ROWS.map(({ key, icon: Icon }) => (
          <li key={key} className="flex items-start gap-3 py-2">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[var(--teal-deep)]" />
            <span className="text-2xl text-[var(--ink)]">
              <span className="font-semibold">{t(key)} : </span>
              {tripFacts[key]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
