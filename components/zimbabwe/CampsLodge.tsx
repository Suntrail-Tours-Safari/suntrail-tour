import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/zimbabwe";

const lodgeTabs = [
  { value: "all", label: "Tous les lodges", regions: [] },
  { value: "victoria-falls", label: "Victoria Falls", regions: ["victoria"] },
  { value: "hwange", label: "Hwange", regions: ["hwange"] },
  { value: "mana-pools", label: "Mana Pools", regions: ["mana", "zambezi"] },
];
export default function CampsLodge() {
  return <CountryCampsLodge accommodations={accommodations} tabs={lodgeTabs} />;
}
