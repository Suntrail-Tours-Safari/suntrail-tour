import Footer1 from "@/components/layout/Footer1";
import { inspirations } from "@/lib/constants";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import React from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { getInspirationSlug, type SiteLocale } from "@/lib/inspiration-slugs";

export async function generateMetadata() {
  const t = await getTranslations("Inspirations");
  return { title: t("metaTitle"), description: t("metaDescription") };
}

async function page() {
  const t = await getTranslations("Inspirations");
  const locale = (await getLocale()) as SiteLocale;
  const categories = t.raw("categories") as string[];
  const categoryDescriptions = t.raw("categoryDescriptions") as string[];
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/destination/namibia/Fish-River-Canyon.jpg"
          alt={t("heroImageAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          <span>{t("title")}</span>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            {t("subtitle")}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            {t("intro")}
          </p>
        </div>
      </section>

      {/* Inspirations */}
      <section className="py-28">
        <div className="container-x">
          <div className="mb-14 max-w-4xl">
            <p className="mb-5 flex items-center gap-3 font-serif italic text-[#C28A35] before:h-px before:w-7 before:bg-[#C28A35]">
              {t("sectionEyebrow")}
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-[#20251F] md:text-5xl">
              {t("sectionTitle")}
            </h2>

            <p className="mt-4 text-lg leading-relaxed text-[#20251F]/70">
              {t("sectionDescription")}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {inspirations.map((inspiration, idx) => {
              const isWide = idx === 0 || idx === 4;

              return (
                <Link
                  key={idx}
                  href={`/inspirations/${getInspirationSlug(inspiration.id, locale)}`}
                  className={`group relative h-[430px] overflow-hidden rounded-2xl border border-white/10 bg-stone-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl md:h-[500px] ${
                    isWide ? "md:col-span-2" : ""
                  }`}
                >
                  <Image
                    src={inspiration.heroImage}
                    alt={categories[idx] ?? inspiration.title}
                    fill
                    sizes={
                      isWide
                        ? "(min-width: 768px) 50vw, 100vw"
                        : "(min-width: 768px) 25vw, 100vw"
                    }
                    loading="lazy"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/10" />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent" />
                  <div className="absolute inset-0 flex items-end justify-center p-6 text-center text-white">
                    <div className="flex max-w-full flex-col items-center">
                      <span className="mt-3 font-display text-4xl uppercase font-bold leading-tight text-white">
                        {categories[idx] ?? inspiration.title}
                      </span>
                      <p className="flex items-center justify-center gap-2 text-sm font-medium text-white/85">
                        {categoryDescriptions[idx] ?? inspiration.inpirationText}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* DECORATIVE LINE */}
      <div className="w-full overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="h-12 w-full"
        >
          <path
            d="M0,40 C75,8 125,72 200,40 C275,8 325,72 400,40 C475,8 525,72 600,40 C675,8 725,72 800,40 C875,8 925,72 1000,40 C1075,8 1125,72 1200,40"
            fill="none"
            stroke="#C28A35"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/*CTA */}
      <section className="bg-[#2F6E62] py-20 md:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.15fr)_auto] md:items-center">
            <div className="max-w-4xl">
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                {t("ctaEyebrow")}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                {t("ctaTitle")}
              </h2>
              <span className="max-w-3xl text-2xl leading-8 text-white/70 ">
                {t("ctaText")}
              </span>
            </div>
            <div>
              <div className="flex flex-wrap gap-4 md:justify-end">
                <Link
                  href="/demande-devis"
                  className="rts-btn btn-primary uppercase"
                >
                  {t("createTrip")}
                </Link>
                <Link
                  href="/contact"
                  className="rts-btn botswana-hero-quote uppercase border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  {t("talkToAdvisor")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Footer*/}
      <Footer1 />
    </>
  );
}

export default page;
