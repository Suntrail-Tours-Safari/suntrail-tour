import React from "react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { MapPin } from "lucide-react";

async function page() {
  const t = await getTranslations("Editorial");
  return (
    <>
      {/**** Hero section *****/}
      <section className="relative min-h-[88vh] overflow-hidden bg-[#13231F] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/about/01.webp"
          alt={t("aboutHeroAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07110F]/95 via-[#07110F]/70 to-[#07110F]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-[#07110F]/90" />
        <div className="container-x relative flex min-h-[70vh] items-end pb-4 pt-32 md:pt-60">
          <div className="max-w-5xl">
            <span className="inline-flex items-center gap-2 border-l-2 border-[#F0C36A] bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-[#F0C36A] backdrop-blur-sm">
              <MapPin className="h-4 w-4" />
              {t("aboutEyebrow")}
            </span>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold uppercase leading-[1.05] text-white md:text-6xl lg:text-7xl">
              {t("aboutTitle")}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85 md:text-xl">
              {t("aboutIntro")}
            </p>
            <div className="mt-10 flex flex-wrap gap-3"></div>
          </div>
        </div>
      </section>
      <div>
        <h1>{t("blog")}</h1>
      </div>
    </>
  );
}

export default page;
