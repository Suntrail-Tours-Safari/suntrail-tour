import Image from "next/image";
import React from "react";
import { partners } from "@/data";
import { useTranslations } from "next-intl";

function LogoPartners() {
  const t = useTranslations("Engagement");
  const partnerNotes = t.raw("agencyPartnerNotes") as string[];
  return (
    <>
      <div className="group relative overflow-hidden">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-[#FBF9F4] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-[#FBF9F4] to-transparent" />

        <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="group/card flex h-40 w-64 shrink-0 flex-col items-center justify-center rounded-2xl border border-black/10 bg-white/70 px-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:bg-white hover:shadow-xl"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={180}
                height={70}
                className="h-12 w-auto object-contain grayscale opacity-70 transition-all duration-300 group-hover/card:grayscale-0 group-hover/card:opacity-100"
              />

              <span className="mt-4 translate-y-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#1F4D44] opacity-0 transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100">
                {partnerNotes[index % partners.length] ?? partner.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default LogoPartners;
