"use client";

﻿import CountryCampsLodge from "@/components/destination/CountryCampsLodge";
import { useTranslations } from "next-intl";
import { accommodations } from "@/data/zimbabwe";

const lodgeTabs = [
  { value: "all", label: "Tous les lodges", regions: [] },
  { value: "victoria-falls", label: "Victoria Falls", regions: ["victoria"] },
  { value: "hwange", label: "Hwange", regions: ["hwange"] },
  { value: "mana-pools", label: "Mana Pools", regions: ["mana", "zambezi"] },
];
export default function CampsLodge() {
  const t = useTranslations("Destination");
  const z = t.raw("zimbabwe") as any;
  const translatedAccommodations = accommodations.map((camp, index) => ({ ...camp, ...z.camps[index] }));
  const translatedTabs = lodgeTabs.map((tab, index) => ({ ...tab, label: z.lodgeTabs[index] }));
  return <CountryCampsLodge accommodations={translatedAccommodations} tabs={translatedTabs} />;
}
