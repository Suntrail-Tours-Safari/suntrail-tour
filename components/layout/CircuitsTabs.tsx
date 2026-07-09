import React from "react";
import { notFound } from "next/navigation";
import { circuitsData } from "@/data/circuits";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Check,
  Compass,
  ListChecks,
  Map as MapIcon,
  MapPin,
  Route,
  X,
} from "lucide-react";

type Circuit = (typeof circuitsData)[number];

type CircuitsTabsProps = {
  id: string;
};

function getCircuitById(id: string) {
  return circuitsData.find(
    (circuit) => circuit.slug === id || String(circuit.id) === id,
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BA6827]">
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-2xl font-bold tracking-tight text-stone-950">
      {children}
    </h3>
  );
}

function BulletList({
  items,
  variant = "include",
}: {
  items: string[];
  variant?: "include" | "exclude";
}) {
  const isInclude = variant === "include";

  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li className="flex items-start gap-3" key={item}>
          <span
            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
              isInclude
                ? "bg-[#BA6827]/10 text-[#BA6827]"
                : "bg-stone-200/70 text-stone-400"
            }`}
          >
            {isInclude ? (
              <Check className="size-3.5" />
            ) : (
              <X className="size-3.5" />
            )}
          </span>
          <p className="text-[15px] leading-7 text-stone-600">{item}</p>
        </li>
      ))}
    </ul>
  );
}

function Itinerary({ circuit }: { circuit: Circuit }) {
  return (
    <div className="relative">
      <div
        className="absolute left-[19px] top-2 bottom-2 w-px bg-stone-200"
        aria-hidden
      />

      <div className="space-y-8">
        {circuit.itinerary.map((step, index) => (
          <article
            className="relative flex gap-5 pl-0 py-6 px-4"
            key={`${step.day}-${step.location}`}
          >
            <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-[#BA6827] bg-white text-sm font-bold text-[#BA6827]">
              {index + 1}
            </div>

            <div className="flex-1 bg-white p-6 ">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-stone-950 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Jour {step.day}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-stone-950">
                  {step.location}
                </h3>
                {"distance" in step && step.distance ? (
                  <span className="ml-auto flex items-center gap-1 text-sm font-medium text-stone-400">
                    <MapPin className="size-3.5" />
                    {step.distance}
                  </span>
                ) : null}
              </div>

              <p className="mt-4 text-[15px] leading-7 text-stone-600">
                {step.desc}
              </p>

              {step.activities.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {step.activities.map((activity) => (
                    <li
                      key={activity}
                      className="rounded-full bg-stone-100 px-3 py-1.5 text-[13px] font-medium text-stone-600"
                    >
                      {activity}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CircuitsTabs({ id }: CircuitsTabsProps) {
  const circuit = getCircuitById(id);

  if (!circuit) {
    notFound();
  }

  return (
    <Tabs defaultValue="apercu" className="w-full">
      <TabsList className="grid w-full grid-cols-2 gap-2 rounded-2xl border border-stone-200/70 bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:grid-cols-4">
        <TabsTrigger
          value="apercu"
          className="flex items-center justify-center gap-2 rounded-xl p-4 text-sm font-semibold data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
        >
          <Compass className="size-4" />
          <span>Aperçu</span>
        </TabsTrigger>
        <TabsTrigger
          value="itinerary"
          className="flex items-center justify-center gap-2 rounded-xl p-4 text-sm font-semibold data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
        >
          <Route className="size-4" />
          <span>Itinéraire</span>
        </TabsTrigger>
        <TabsTrigger
          value="inclusions"
          className="flex items-center justify-center gap-2 rounded-xl p-4 text-sm font-semibold data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
        >
          <ListChecks className="size-4" />
          <span>Inclus/Exclus</span>
        </TabsTrigger>
        <TabsTrigger
          value="map"
          className="flex items-center justify-center gap-2 rounded-xl p-4 text-sm font-semibold data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
        >
          <MapIcon className="size-4" />
          <span>Carte</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent
        value="apercu"
        className="mt-6 rounded-2xl border border-stone-200/70 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
      >
        <SectionEyebrow>Ce qui rend ce circuit unique</SectionEyebrow>
        <SectionTitle>Points forts</SectionTitle>
        <p className="mt-4 text-[15px] leading-7 text-stone-600">
          {circuit.desc}
        </p>
        <BulletList items={circuit.highlights} variant="include" />
      </TabsContent>

      <TabsContent value="itinerary" className="mt-6 bg-white">
        <Itinerary circuit={circuit} />
      </TabsContent>

      <TabsContent value="inclusions" className="rounded-2xl">
        <div className="grid gap-6 md:grid-cols-2 bg-white rounded-2xl">
          <div className="bg-white p-8">
            <SectionEyebrow>Ce qui est prévu</SectionEyebrow>
            <SectionTitle>Inclus</SectionTitle>
            <BulletList items={circuit.inclus} variant="include" />
          </div>
          <div className="bg-white p-8 ">
            <SectionEyebrow>À prévoir séparément</SectionEyebrow>
            <SectionTitle>Exclus</SectionTitle>
            <BulletList items={circuit.exclusions} variant="exclude" />
          </div>
        </div>
      </TabsContent>

      <TabsContent
        value="map"
        className="mt-6 rounded-2xl border border-stone-200/70 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
      >
        <SectionEyebrow>Où vous emmène ce voyage</SectionEyebrow>
        <SectionTitle>Carte du circuit</SectionTitle>
        {circuit.map ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200">
            <img
              src={circuit.map}
              alt={`Carte du circuit ${circuit.title}`}
              className="h-auto w-full"
            />
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-8 py-12 text-center">
            <MapIcon className="size-8 text-stone-300" />
            <p className="max-w-sm text-[15px] leading-7 text-stone-500">
              La carte détaillée de ce circuit sera transmise avec votre devis
              personnalisé.
            </p>
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}

export default CircuitsTabs;
