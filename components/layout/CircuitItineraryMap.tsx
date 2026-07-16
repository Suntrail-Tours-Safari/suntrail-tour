import { notFound } from "next/navigation";
import AnimatedItinerary from "@/components/layout/AnimatedItinerary";
import { circuitsData } from "@/data/circuits";

/** Infer ground transport from the circuit's existing `vehicle` field, so no new data field is needed. */
function inferTransportMode(vehicle?: string): "car" | "minibus" {
  if (!vehicle) return "car";
  return /minibus/i.test(vehicle) ? "minibus" : "car";
}

export default function CircuitItineraryMap({ slug }: { slug: string }) {
  const circuit = circuitsData.find((c) => c.slug === slug);
  if (!circuit) return notFound();

  const stops = circuit.itinerary.map((step: any) => ({
    day: step.day,
    location: step.location,
  }));

  return (
    <>
      <AnimatedItinerary
        stops={stops}
        transportMode={inferTransportMode((circuit as any).vehicle)}
        duration={16 + stops.length}
      />
    </>
  );
}
