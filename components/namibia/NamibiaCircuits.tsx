"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { circuitsData } from "@/data/circuits";
import { Card, CardContent } from "@/components/ui/card";

const INITIAL_COUNT = 4;
const LOAD_MORE_COUNT = 2;

export default function NamibiaCircuits() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visibleCircuits = circuitsData.slice(0, visibleCount);
  const hasMore = visibleCount < circuitsData.length;

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        {visibleCircuits.map((circuit) => (
          <Card
            key={circuit.id}
            className="group grid overflow-hidden rounded-xl border border-stone-200 bg-white p-0 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10 md:min-h-[420px] md:grid-cols-[0.95fr_1.05fr]"
          >
            <div className="relative min-h-[280px] overflow-hidden bg-stone-950 md:min-h-full">
              <Image src={circuit.image} alt={circuit.title} fill sizes="(min-width: 1024px) 25vw, 100vw" loading="lazy" className="object-cover" />
              <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-3">
                <span className="rounded-full bg-[#BA6827] px-3 py-1 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow">{circuit.duration} jours</span>
                <span className="rounded-full bg-white/95 px-3 py-1 text-sm font-semibold uppercase tracking-[0.12em] text-stone-950 shadow">{circuit.category}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.18_0.02_60/0.85)] to-transparent p-5">
                <h3 className="mb-0 pb-0 font-display text-2xl text-white">{circuit.title}</h3>
                <p className="mt-0 flex items-center gap-1.5 pt-0 text-xs text-white"><MapPin className="size-5" /> Namibie</p>
              </div>
            </div>
            <CardContent>
              <div className="flex flex-1 flex-col p-6 md:pt-12">
                <p className="text-sm leading-relaxed text-muted-foreground">{circuit.excerpt || circuit.desc}</p>
                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5">
                  <div>
                    <span className="text-xl text-muted-foreground">À partir de</span>{" "}<br />
                    <span className="mt-0 pt-0 font-display text-4xl text-[#BA6827]">{circuit.price}<span className="ml-1 text-lg font-normal text-muted-foreground">/ pers.</span></span>
                  </div>
                  <Link href={`/circuits/${circuit.slug}`} className="rts-btn btn-primary text-lg">Voir le circuit</Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button type="button" className="rts-btn btn-primary" onClick={() => setVisibleCount((count) => count + LOAD_MORE_COUNT)}>Voir plus</button>
        </div>
      )}
    </>
  );
}
