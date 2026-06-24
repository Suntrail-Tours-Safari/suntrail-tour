import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/rwanda";

const lodgeTabs = [
  { value: "all", label: "Tous les lodges", regions: [] },
  { value: "volcanoes", label: "Volcanoes", regions: ["volcanoes", "volcans"] },
  { value: "nyungwe", label: "Nyungwe", regions: ["nyungwe"] },
  { value: "akagera-kigali", label: "Akagera & Kigali", regions: ["akagera", "kigali"] },
];
export default function CampsLodge() {
  return <CountryCampsLodge accommodations={accommodations} tabs={lodgeTabs} />;
}
