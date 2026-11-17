"use client";

import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/ouganda";
import { useLocale } from "next-intl";
import { ugandaEnglish } from "@/components/ouganda/english";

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
  const locale = useLocale();
  const english = locale === "en";
  const localizedAccommodations = accommodations.map((camp, index) => ({
    ...camp,
    ...(english ? ugandaEnglish.camps[index] : {}),
  }));
  const localizedTabs = tabs.map((tab, index) => ({
    ...tab,
    label: english ? ugandaEnglish.lodgeTabs[index] : tab.label,
  }));

  return (
    <CountryCampsLodge
      accommodations={localizedAccommodations}
      tabs={localizedTabs}
    />
  );
}
