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

const FACT_ROWS: { key: keyof TripFacts; label: string; icon: typeof Car }[] = [
  { key: "transport", label: "Transport", icon: Car },
  { key: "accommodation", label: "Hébergement", icon: Hotel },
  { key: "departureFrom", label: "Départ de", icon: MapPin },
  { key: "bestSeason", label: "Meilleure saison", icon: Sun },
  { key: "tourType", label: "Type de circuit", icon: Compass },
  { key: "meals", label: "Repas", icon: UtensilsCrossed },
  { key: "language", label: "Langue", icon: Languages },
  //   { key: "groupSize", label: "Taille du groupe", icon: Users },
];

export default function TripFacts({ tripFacts }: { tripFacts: TripFacts }) {
  return (
    <div>
      <ul>
        {FACT_ROWS.map(({ key, label, icon: Icon }) => (
          <li key={key} className="flex items-start gap-3 py-2">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[var(--teal-deep)]" />
            <span className="text-2xl text-[var(--ink)]">
              <span className="font-semibold">{label} : </span>
              {tripFacts[key]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
