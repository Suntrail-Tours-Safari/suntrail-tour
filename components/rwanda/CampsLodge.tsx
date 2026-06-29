import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/rwanda";

const lodgeTabs = [
  { value: "all", label: "Tous les lodges", regions: [] },
  {
    value: "volcans-nyungwe",
    label: "Volcans & Nyungwe",
    regions: ["volcans", "volcanoes", "nyungwe", "kinigi"],
  },
  { value: "akagera", label: "Akagera", regions: ["akagera", "ihema"] },
  { value: "kigali", label: "Kigali", regions: ["kigali"] },
];

export default function CampsLodge() {
  return <CountryCampsLodge accommodations={accommodations} tabs={lodgeTabs} />;
}
