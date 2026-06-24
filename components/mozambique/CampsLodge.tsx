import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/mozambique";

const lodgeTabs = [
  { value: "all", label: "Tous les lodges", regions: [] },
  { value: "bazaruto", label: "Bazaruto", regions: ["bazaruto"] },
  { value: "quirimbas", label: "Quirimbas", regions: ["quirimbas"] },
  { value: "maputo-vilanculos", label: "Maputo & Vilanculos", regions: ["maputo", "vilanculos"] },
];
export default function CampsLodge() {
  return <CountryCampsLodge accommodations={accommodations} tabs={lodgeTabs} />;
}
