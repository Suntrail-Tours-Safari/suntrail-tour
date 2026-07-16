import React from "react";
import { notFound } from "next/navigation";
import { circuitsData } from "@/data/circuits";
import { ItineraryTimeline } from "@/components/ui/itinerary-timeline";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Check,
  Compass,
  ListChecks,
  Map as MapIcon,
  Route,
  X,
} from "lucide-react";
import CircuitItineraryMap from "./CircuitItineraryMap";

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

function CircuitsTabs({ id }: CircuitsTabsProps) {
  const circuit = getCircuitById(id);

  if (!circuit) {
    notFound();
  }

  const hasItineraryMap = circuit.itinerary.length > 0;

  return (
    <Tabs key={id} defaultValue="apercu" className="w-full">
      <TabsList className="grid w-full grid-cols-2 gap-2 rounded-2xl border border-stone-200/70 bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:grid-cols-4">
        <TabsTrigger
          value="apercu"
          className="flex items-center justify-center gap-2 rounded-xl p-4 text-sm font-semibold data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
        >
          <Compass className="size-6" />
          <span>Aperçu</span>
        </TabsTrigger>
        <TabsTrigger
          value="itinerary"
          className="flex items-center justify-center gap-2 rounded-xl p-4 text-sm font-semibold data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
        >
          <Route className="size-6" />
          <span>Itinéraire</span>
        </TabsTrigger>
        <TabsTrigger
          value="inclusions"
          className="flex items-center justify-center gap-2 rounded-xl p-4 text-sm font-semibold data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
        >
          <ListChecks className="size-6" />
          <span>Inclus/Exclus</span>
        </TabsTrigger>
        <TabsTrigger
          value="map"
          className="flex items-center justify-center gap-2 rounded-xl p-4 text-sm font-semibold data-[state=active]:bg-[#BA6827] data-[state=active]:text-white"
        >
          <MapIcon className="size-6" />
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

      <TabsContent value="itinerary" className="py-10 bg-white">
        <ItineraryTimeline items={circuit.itinerary} />
      </TabsContent>

      <TabsContent value="inclusions" className="rounded-2xl">
        <div className="grid gap-6 bg-white rounded-2xl md:grid-cols-2">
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
        {hasItineraryMap ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200">
            <CircuitItineraryMap slug={circuit.slug} />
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
