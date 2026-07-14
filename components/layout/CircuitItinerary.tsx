import AnimatedItinerary from "@/components/layout/AnimatedItinerary";
import { circuitsData } from "@/data/circuits"; // however you end up combining your circuit files
 
// Pick the circuit to display (e.g. from the dynamic route params)
const circuit = circuitsData.find((c) => c.slug === "honeymoon-luxury")!;
 
// 1. Map the existing `itinerary` array to the { day, location } shape the component expects.
//    Your itinerary days already have `day` and `location` fields, so this is a straight pass-through.
const stops = circuit.itinerary.map((step) => ({
  day: step.day,
  location: step.location,
}));
 
// 2. Infer the transport mode from the circuit's existing `vehicle` field, so you don't need
//    to add a new field to every circuit file. Self-drive circuits mention "Toyota" or "4x4",
//    the guided circuit mentions "Minibus".
function inferTransportMode(vehicle?: string): "car" | "minibus" {
  if (!vehicle) return "car";
  return /minibus/i.test(vehicle) ? "minibus" : "car";
}
 
export default function CircuitItinerarySection() {
  return (
    <section>
      <h2 className="mb-4 text-lg font-medium text-[var(--ink)]">
        Comment se déroule votre voyage
      </h2>
      <AnimatedItinerary
        stops={stops}
        transportMode={inferTransportMode(circuit.vehicle)}
        duration={stops.length * 0.6} // scales pacing with trip length
      />
    </section>
  );
}
 