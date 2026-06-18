"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle, MapPin, Star } from "lucide-react";

import { accommodations } from "@/data/botswana";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const lodgeTabs = [
  { value: "all", label: "Tous" },
  ...Array.from(
    new Set(
      accommodations.map((camp) => camp.location.split(" ")[0].trim())
    )
  ).map((region) => ({ value: region.toLowerCase(), label: region })),
];

function getCampRegion(camp: (typeof accommodations)[number]) {
  return camp.location.split(" ")[0].trim().toLowerCase();
}

function CampGrid({ camps }: { camps: typeof accommodations }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {camps.map((camp) => (
        <Card
          key={camp.title}
          className="group overflow-hidden rounded-3xl border border-stone-200 bg-white p-0 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10"
        >
          <div className="relative h-[320px] overflow-hidden bg-stone-950">
            <Image
              src={camp.image}
              alt={camp.title}
              fill
              sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
              loading="lazy"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
            <span className="absolute left-5 top-5 rounded-full bg-[#BA6827] px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow">
              {camp.category}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="font-display text-2xl font-bold leading-tight text-white">
                {camp.title}
              </h3>
              <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white/85">
                <MapPin className="h-4 w-4 shrink-0" />
                {camp.location}
              </p>
            </div>
          </div>

          <CardContent className="flex min-h-[330px] flex-col p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1 text-[#BA6827]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`h-4 w-4 ${
                      index < Math.round(camp.rating)
                        ? "fill-[#BA6827]"
                        : "text-stone-300"
                    }`}
                  />
                ))}
              </div>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold text-stone-700">
                {camp.rating} / 5
              </span>
            </div>

            <p className="flex-1 text-sm leading-7 text-stone-600">
              {camp.text}
            </p>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-stone-200 pt-5">
              {camp.awards.map((award) => (
                <span
                  key={award}
                  className="inline-flex items-center gap-2 rounded-full bg-[#BA6827]/10 px-3 py-1.5 text-sm font-semibold text-[#BA6827]"
                >
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  {award}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function CampsLodge() {
  return (
    <div className="space-y-10">
      <Tabs defaultValue="all" className="gap-8">
        <div className="overflow-x-auto pb-2">
          <TabsList className="mx-auto flex-nowrap justify-start bg-white p-1.5 shadow-sm ring-1 ring-stone-200">
            {lodgeTabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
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
                camps={accommodations.filter(
                  (camp) => getCampRegion(camp) === tab.value
                )}
              />
            </TabsContent>
          ))}
      </Tabs>

      <div className="flex justify-center">
        <Link href="/demande-devis" className="rts-btn btn-primary">
          Voir tous les camps et lodges
        </Link>
      </div>
    </div>
  );
}

export default CampsLodge;
