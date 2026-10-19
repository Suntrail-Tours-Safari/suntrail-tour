import React from "react";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { circuitsData } from "@/data/circuits";
import { ItineraryTimeline } from "@/components/ui/itinerary-timeline";
import { Separator } from "@/components/ui/separator";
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

const triggerClass =
  "group relative flex h-auto flex-col items-center justify-center gap-2 rounded-xl border border-transparent px-2.5 py-3 text-[13px] font-medium text-muted-foreground transition-all duration-200 hover:bg-card/60 hover:text-foreground data-active:!border-[#BA6827] data-active:!bg-[#BA6827] data-active:!text-white data-active:shadow-[0_6px_16px_rgba(186,104,39,0.24)] sm:flex-row sm:gap-2.5 sm:text-sm";

const iconChipClass =
  "flex size-8 shrink-0 items-center justify-center rounded-lg bg-background/70 text-muted-foreground transition-colors duration-200 group-data-active:bg-[#BA6827] group-data-active:text-white";

function CircuitsTabs({ id }: CircuitsTabsProps) {
  const t = useTranslations("Tours");
  const sourceCircuit = getCircuitById(id);

  if (!sourceCircuit) {
    notFound();
  }
  const translations = t.raw("circuitTranslations") as Record<string, Record<string, any>>;
  const circuit = { ...sourceCircuit, ...translations[sourceCircuit.slug] };

  const hasItineraryMap = circuit.itinerary.length > 0;

  return (
    <Tabs
      key={id}
      defaultValue="apercu"
      className="w-full overflow-hidden rounded-3xl border border-border bg-card shadow-[0_1px_3px_rgba(0,0,0,0.04),0_12px_40px_-12px_rgba(0,0,0,0.12)]"
    >
      <div className="border-b border-border bg-gradient-to-b from-secondary/60 to-secondary/25 p-2 sm:p-3">
        <TabsList className="grid h-auto w-full grid-cols-2 gap-1.5 rounded-2xl border border-border/60 bg-background/50 p-1.5 group-data-horizontal/tabs:h-auto sm:grid-cols-4">
          <TabsTrigger value="apercu" className={triggerClass}>
            <span className={iconChipClass}>
              <Compass className="size-[18px]" />
            </span>
            <span>{t("overview")}</span>
          </TabsTrigger>
          <TabsTrigger value="itinerary" className={triggerClass}>
            <span className={iconChipClass}>
              <Route className="size-[18px]" />
            </span>
            <span>{t("itinerary")}</span>
          </TabsTrigger>
          <TabsTrigger value="inclusions" className={triggerClass}>
            <span className={iconChipClass}>
              <ListChecks className="size-[18px]" />
            </span>
            <span>{t("included")} / {t("notIncluded")}</span>
          </TabsTrigger>
          <TabsTrigger value="map" className={triggerClass}>
            <span className={iconChipClass}>
              <MapIcon className="size-[18px]" />
            </span>
            <span>{t("map")}</span>
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="apercu" className="mt-6 p-8 ">
        <SectionEyebrow>{t("uniqueTour")}</SectionEyebrow>
        <SectionTitle>{t("highlights")}</SectionTitle>
        <p className="mt-4 text-[15px] leading-7 text-stone-600">
          {circuit.desc}
        </p>
        <BulletList items={circuit.highlights} variant="include" />
      </TabsContent>

      <TabsContent value="itinerary" className="py-10">
        <ItineraryTimeline items={circuit.itinerary} />
      </TabsContent>

      <TabsContent value="inclusions" className="">
        <div className="grid rounded-2xl bg-white md:grid-cols-[1fr_auto_1fr]">
          <div className="bg-white p-8">
            <SectionEyebrow>{t("whatIsPlanned")}</SectionEyebrow>
            <SectionTitle>{t("included")}</SectionTitle>
            <BulletList items={circuit.inclus} variant="include" />
          </div>

          <Separator
            orientation="vertical"
            className="my-8 hidden justify-self-center bg-stone-200 md:block"
          />

          <div className="bg-white p-8 ">
            <SectionEyebrow>{t("planSeparately")}</SectionEyebrow>
            <SectionTitle>{t("notIncluded")}</SectionTitle>
            <BulletList items={circuit.exclusions} variant="exclude" />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="map" className="mt-6 p-8">
        <SectionEyebrow>{t("whereItTakesYou")}</SectionEyebrow>
        <SectionTitle>{t("map")}</SectionTitle>
        {hasItineraryMap ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200">
            <CircuitItineraryMap slug={circuit.slug} />
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-8 py-12 text-center">
            <MapIcon className="size-8 text-stone-300" />
            <p className="max-w-sm text-[15px] leading-7 text-stone-500">
              {t("detailedMapUnavailable")}
            </p>
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}

export default CircuitsTabs;
