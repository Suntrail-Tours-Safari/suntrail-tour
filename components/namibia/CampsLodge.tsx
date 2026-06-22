"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle, MapPin, Sparkles, Star } from "lucide-react";

import { accommodations } from "@/data/namibie";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const lodgeTabs = [
  { value: "all", label: "Tous les lodges", regions: [] },
  {
    value: "namib-sossusvlei",
    label: "Namib & Sossusvlei",
    regions: ["namib", "namibrand"],
  },
  {
    value: "etosha",
    label: "Etosha",
    regions: ["etosha"],
  },
  {
    value: "damaraland-skeleton",
    label: "Damaraland & Skeleton",
    regions: ["damaraland", "côte"],
  },
  {
    value: "conservation",
    label: "Conservation",
    regions: ["otjozondjupa"],
  },
];

function getCampRegion(camp: (typeof accommodations)[number]) {
  return camp.location.split("·")[0].trim().toLowerCase();
}

function CampGrid({ camps }: { camps: typeof accommodations }) {
  return (
    <div className="grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
      {camps.map((camp, index) => {
        const isFeatured = camps.length > 2 && index === 0;

        return (
          <Card
            key={camp.title}
            className={`group overflow-hidden rounded-xl border border-[#1B2420]/10 bg-[#FBF9F4] p-0 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10 ${
              isFeatured
                ? "md:col-span-2 xl:col-span-2 md:grid md:grid-cols-[1.05fr_0.95fr]"
                : ""
            }`}
          >
            <div
              className={`relative overflow-hidden bg-[#1B2420] ${
                isFeatured ? "min-h-[280px] md:min-h-full" : "h-[210px]"
              }`}
            >
              <Image
                src={camp.image}
                alt={camp.title}
                fill
                sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                loading="lazy"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B2420]/90 via-[#1B2420]/25 to-transparent" />
              <span className="absolute left-4 top-4 rounded-md bg-[#C28A35] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow">
                {camp.category}
              </span>
              {isFeatured ? (
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F4D44] shadow">
                  <Sparkles className="h-3.5 w-3.5 text-[#C28A35]" />
                  Selection
                </span>
              ) : null}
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

            <CardContent
              className={`flex flex-col p-4 ${
                isFeatured
                  ? "min-h-[280px] justify-between md:p-5"
                  : "min-h-[235px]"
              }`}
            >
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

                <p
                  className={`text-sm leading-6 text-[#20251F]/75 ${
                    isFeatured ? "md:leading-7" : ""
                  }`}
                >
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
  );
}

function CampsLodge() {
  return (
    <div className="space-y-10">
      <Tabs defaultValue="all" className="gap-8">
        <div className="overflow-x-auto">
          <TabsList className="mx-auto flex w-full min-w-max max-w-6xl flex-nowrap justify-start gap-8 rounded-none border-x-0 border-t-0 border-b border-[rgba(27,36,32,0.14)] bg-transparent p-0 text-[#283228] !shadow-none !ring-0">
            {lodgeTabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="relative h-12 appearance-none rounded-none !border-0 bg-transparent px-0 pb-4 pt-0 text-[15px] font-semibold tracking-wide text-[#283228]/80 !shadow-none !ring-0 outline-none transition-colors after:absolute after:inset-x-0 after:bottom-[-1px] after:h-[3px] after:origin-left after:scale-x-0 after:bg-[#C28A35] after:transition-transform focus-visible:!ring-0 data-[state=active]:bg-transparent data-[state=active]:text-[#1F4D44] data-[state=active]:!shadow-none data-[state=active]:!ring-0 data-[state=active]:after:scale-x-100"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="all">
          <CampGrid camps={accommodations} />
        </TabsContent>

        {lodgeTabs
          .filter((tab) => tab.value !== "all")
          .map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <CampGrid
                camps={accommodations.filter((camp) =>
                  tab.regions.some((region) => getCampRegion(camp).includes(region)),
                )}
              />
            </TabsContent>
          ))}
      </Tabs>

      {/* <div className="flex justify-center">
        <Link href="/demande-devis" className="rts-btn btn-primary">
          Voir tous les camps et lodges
        </Link>
      </div> */}
    </div>
  );
}

export default CampsLodge;
