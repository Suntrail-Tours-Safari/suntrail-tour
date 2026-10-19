"use client";

import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/rwanda";
import { useTranslations } from "next-intl";

export default function CampsLodge() {
  const t = useTranslations("Destination");
  const z = t.raw("rwanda") as any;
  const localized = accommodations.map((camp, index) => ({ ...camp, ...z.camps[index] }));
  const values = ["all", "volcans-nyungwe", "akagera", "kigali"];
  const regions = [[], ["volcanoes", "volcans", "nyungwe", "kinigi"], ["akagera", "ihema"], ["kigali"]];
  const tabs = z.lodgeTabs.map((label: string, index: number) => ({ value: values[index], label, regions: regions[index] }));
  return <CountryCampsLodge accommodations={localized} tabs={tabs} />;
}
