import AnimatedItinerary from "@/components/layout/AnimatedItinerary";
import { circuitsData } from "@/data/circuits";

/** Infer ground transport from the circuit's existing `vehicle` field, so no new data field is needed. */
function inferTransportMode(vehicle?: string): "car" | "minibus" {
  if (!vehicle) return "car";
  return /minibus/i.test(vehicle) ? "minibus" : "car";
}

export default function AllCircuitMaps() {
  return (
    <div className="space-y-10">
      {circuitsData.map((circuit) => {
        const stops = circuit.itinerary.map((step: any) => ({
          day: step.day,
          location: step.location,
        }));
        return (
          <section key={circuit.slug}>
            <h2 className="mb-3 text-lg font-medium text-[var(--ink)]">
              {circuit.title}
            </h2>
            <AnimatedItinerary
              stops={stops}
              transportMode={inferTransportMode((circuit as any).vehicle)}
              duration={16 + stops.length} // slightly longer loop for longer circuits
            />
          </section>
        );
      })}
    </div>
  );
}
