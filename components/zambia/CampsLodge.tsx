"use client";

import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { accommodations } from "@/data/zambie";
import { useTranslations } from "next-intl";

export default function CampsLodge() {
  const t = useTranslations("Destination");
  const z = t.raw("zambia") as any;
  const localized = accommodations.map((item, index) => ({ ...item, ...z.camps[index] }));
  const values = ["all", "south-luangwa", "bas-zambeze", "kafue-livingstone"];
  const regions = [[], ["south luangwa", "luangwa"], ["lower zambezi", "bas zambezi", "zambezi"], ["kafue", "livingstone"]];
  const tabs = z.lodgeTabs.map((label: string, index: number) => ({ value: values[index], label, regions: regions[index] }));
  return <CountryCampsLodge accommodations={localized} tabs={tabs} />;
}
