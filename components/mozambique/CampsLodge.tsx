"use client";

import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/mozambique";
import { useTranslations } from "next-intl";

export default function CampsLodge() {
  const t = useTranslations("Destination");
  const z = t.raw("mozambique") as any;
  const localized = accommodations.map((camp, index) => ({ ...camp, ...z.camps[index] }));
  const values = ["all", "bazaruto-vilanculos", "tofo-inhambane", "maputo"];
  const regions = [[], ["bazaruto", "vilanculos"], ["tofo", "inhambane"], ["maputo"]];
  const tabs = z.lodgeTabs.map((label: string, index: number) => ({ value: values[index], label, regions: regions[index] }));
  return <CountryCampsLodge accommodations={localized} tabs={tabs} />;
}
