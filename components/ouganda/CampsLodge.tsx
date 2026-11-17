"use client";

import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/ouganda";

const tabs = [
  { value: "all", label: "Tous les camps et lodges", regions: [] },
  { value: "bwindi", label: "Bwindi", regions: ["bwindi"] },
  { value: "kibale", label: "Kibale", regions: ["kibale"] },
  {
    value: "queen-elizabeth",
    label: "Queen Elizabeth",
    regions: ["queen elizabeth"],
  },
  {
    value: "murchison-falls",
    label: "Murchison Falls",
    regions: ["murchison falls"],
  },
  { value: "kampala", label: "Kampala", regions: ["kampala"] },
];

export default function CampsLodge() {
  return <CountryCampsLodge accommodations={accommodations} tabs={tabs} />;
}
