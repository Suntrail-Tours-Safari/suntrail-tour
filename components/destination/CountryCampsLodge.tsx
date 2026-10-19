"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle, MapPin, Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

type Accommodation = {
  title: string;
  subtitle?: string;
  location: string;
  category: string;
  rating: number;
  reviewCount?: number;
  image: string;
  text: string;
  awards: string[];
  features: string[];
};

type LodgeTab = {
  value: string;
  label: string;
  regions: string[];
};

type CountryCampsLodgeProps = {
  accommodations: Accommodation[];
  tabs: LodgeTab[];
};

function normalizeForSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getCampRegion(camp: Accommodation) {
  return normalizeForSearch(camp.location);
}

function CampGrid({ camps }: { camps: Accommodation[] }) {
  const t = useTranslations("Destination");
  const initialVisibleCount = 4;
  const [showAll, setShowAll] = useState(false);
  const visibleCamps = showAll ? camps : camps.slice(0, initialVisibleCount);
  const remainingCount = camps.length - initialVisibleCount;

  if (camps.length === 0) {
    return (
      <div className="rounded-xl border border-[#1B2420]/10 bg-[#FBF9F4] p-10 text-center text-sm font-semibold text-[#1B2420]/65">
        {t("noLodgeMatches")}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-2">
        {visibleCamps.map((camp) => {
          return (
            <Card
              key={camp.title}
              className="group overflow-hidden rounded-xl border border-[#1B2420]/10 bg-[#FBF9F4] p-0 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10 md:grid md:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="relative min-h-[280px] overflow-hidden bg-[#1B2420] md:min-h-full">
                <Image
                  src={camp.image}
                  alt={camp.title}
                  fill
                  sizes="(min-width: 1280px) 50vw, (min-width: 768px) 45vw, 100vw"
                  loading="lazy"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B2420]/90 via-[#1B2420]/25 to-transparent" />
                <span className="absolute left-4 top-4 rounded-md bg-[#C28A35] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow">
                  {camp.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="font-display text-4xl uppercase font-bold leading-tight text-white">
                    {camp.title}
                  </span>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-white/90">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {camp.location}
                  </p>
                </div>
              </div>

              <CardContent className="flex min-h-[280px] flex-col justify-between p-4 md:p-5">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1 text-[#C28A35]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className={`h-3.5 w-3.5 ${
                            index < Math.round(camp.rating)
                              ? "fill-[#C28A35]"
                              : "text-stone-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="rounded-md bg-[#EFEAE0] px-2.5 py-1 text-xs font-semibold text-[#283228]">
                      {camp.rating} / 5
                    </span>
                  </div>

                  <p className="text-sm leading-6 text-[#20251F]/75 md:leading-7">
                    {camp.text}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#1B2420]/10 pt-3">
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {camp.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="rounded-md bg-[#2F6E62]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#1F4D44]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {camp.awards.map((award) => (
                      <span
                        key={award}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#C28A35]/10 px-2 py-1 text-[11px] font-semibold text-[#9A6725]"
                      >
                        <CheckCircle className="h-3.5 w-3.5 shrink-0" />
                        {award}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!showAll && remainingCount > 0 ? (
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={() => setShowAll(true)}
            className="rounded-md !bg-[#BA6827] py-8 text-sm font-bold uppercase tracking-[0.12em] !text-white shadow-lg shadow-black/10 transition hover:!bg-[#9F6C25]"
          >
            {t("showRemainingLodges", { count: remainingCount })}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export default function CountryCampsLodge({ accommodations, tabs }: CountryCampsLodgeProps) {
  const t = useTranslations("Destination");
  return (
    <div className="space-y-10">
      <Tabs defaultValue="all" className="gap-8">
        <div className="overflow-x-auto">
          <TabsList className="mx-auto flex w-full min-w-max max-w-6xl flex-nowrap justify-start gap-8 rounded-none border-x-0 border-t-0 border-b border-[rgba(27,36,32,0.14)] bg-transparent p-0 text-[#283228] !shadow-none !ring-0">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="relative h-12 appearance-none rounded-none !border-0 bg-transparent px-0 pb-4 pt-0 text-[15px] font-semibold tracking-wide text-[#283228]/80 !shadow-none !ring-0 outline-none transition-colors after:absolute after:inset-x-0 after:bottom-[-1px] after:h-[3px] after:origin-left after:scale-x-0 after:bg-[#C28A35] after:transition-transform focus-visible:!ring-0 data-[state=active]:bg-transparent data-[state=active]:text-[#1F4D44] data-[state=active]:!shadow-none data-[state=active]:!ring-0 data-[state=active]:after:scale-x-100"
              >
                {tab.value === "all" ? t("allCamps") : tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="all">
          <CampGrid camps={accommodations} />
        </TabsContent>

        {tabs
          .filter((tab) => tab.value !== "all")
          .map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <CampGrid
                camps={accommodations.filter((camp) =>
                  tab.regions.some((region) =>
                    getCampRegion(camp).includes(normalizeForSearch(region)),
                  ),
                )}
              />
            </TabsContent>
          ))}
      </Tabs>
    </div>
  );
}
