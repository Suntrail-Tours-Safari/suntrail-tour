import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";

import Footer1 from "@/components/layout/Footer1";
import { sites } from "@/data/botswana";
import Faqs from "@/components/botswana/Faqs";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Destination");
  const botswana = t.raw("botswana") as { metaDescription: string };
  return {
    title: `${t("viewAllPlaces")} · Botswana | Suntrail`,
    description: botswana.metaDescription,
  };
}

export default function BotswanaSitesPage() {
  return (
    <main>
      <section className="relative overflow-hidden px-6 py-28 text-white md:py-36">
        <Image
          src="/assets/images/destination/botswana/chobe.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/80" />

        <div className="container-x relative pt-14">
          <Link
            href="/destination/botswana"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-[#BA6827]"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au Botswana
          </Link>
          <div className="mt-12 max-w-4xl">
            <span className="text-md font-semibold uppercase tracking-[0.18em] text-[#BA6827]">
              Incontournables
            </span>
            <h1 className="mt-4 text-4xl font-bold uppercase text-white md:text-6xl">
              Tous les sites du Botswana
            </h1>
            <p className="mt-5 text-lg leading-8 text-white/85">
              Retrouvez les grands espaces, deltas, pans salins et reserves qui
              composent l'une des plus belles destinations safari d'Afrique
              australe.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {sites.map((site, idx) => {
              const isWide = idx === 0 || idx === 4;

              return (
              <Link
                key={site.slug}
                href={`/destination/botswana/${site.slug}`}
                className={`group relative h-[430px] overflow-hidden rounded-2xl border border-white/10 bg-stone-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl md:h-[500px] ${
                  isWide ? "md:col-span-2" : ""
                }`}
              >
                <Image
                  src={site.image}
                  alt={site.title}
                  fill
                  sizes={
                    isWide
                      ? "(min-width: 768px) 50vw, 100vw"
                      : "(min-width: 768px) 25vw, 100vw"
                  }
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
                <div className="absolute inset-0 flex items-end justify-center p-6 text-center text-white">
                  <div className="flex max-w-full flex-col items-center">
                    <span className="w-fit rounded-md bg-[#BA6827] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow">
                      {site.badge}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-white">
                      {site.title}
                    </h2>
                    <p className="flex items-center justify-center gap-2 text-sm font-medium text-white/85">
                      <MapPin className="h-4 w-4 shrink-0" />
                      {site.location}
                    </p>
                  </div>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="container">
          <Faqs />
        </div>
      </section>

      <Footer1 />
    </main>
  );
}
