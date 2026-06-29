import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/mozambique";

const lodgeTabs = [
  { value: "all", label: "Tous les lodges", regions: [] },
  {
    value: "bazaruto-vilanculos",
    label: "Bazaruto & Vilanculos",
    regions: ["bazaruto", "vilanculos"],
  },
  {
    value: "tofo-inhambane",
    label: "Tofo & Inhambane",
    regions: ["tofo", "inhambane"],
  },
  { value: "maputo", label: "Maputo", regions: ["maputo"] },
];

export default function CampsLodge() {
  return <CountryCampsLodge accommodations={accommodations} tabs={lodgeTabs} />;
}
