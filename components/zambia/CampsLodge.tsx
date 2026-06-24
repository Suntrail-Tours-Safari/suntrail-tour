import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/zambie";

const lodgeTabs = [
  { value: "all", label: "Tous les lodges", regions: [] },
  { value: "south-luangwa", label: "South Luangwa", regions: ["south luangwa", "luangwa"] },
  { value: "bas-zambeze", label: "Bas-Zambèze", regions: ["bas-zambèze", "zambèze", "zambezi"] },
  { value: "kafue-livingstone", label: "Kafue & Livingstone", regions: ["kafue", "livingstone"] },
];

export default function CampsLodge() {
  return <CountryCampsLodge accommodations={accommodations} tabs={lodgeTabs} />;
}
