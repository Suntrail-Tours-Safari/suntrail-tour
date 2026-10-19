import Footer1 from "@/components/layout/Footer1";
import { guides, valeurs } from "@/data";
import {
  Award,
  Binoculars,
  CheckCircle2,
  CircleCheck,
  Compass,
  Globe2,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import React from "react";
import { getTranslations } from "next-intl/server";

const valueIcons = [Binoculars, HeartHandshake, ShieldCheck, Sparkles];

const contactIcons = [Phone, Mail, Globe2];

export async function generateMetadata() {
  const t = await getTranslations("Engagement");
  return {
    title: t("teamMetaTitle"),
    description: t("teamMetaDescription"),
  };
}

async function page() {
  const t = await getTranslations("Engagement");
  const localizedGuides = t.raw("teamGuides") as Array<{
    title: string;
    text: string;
    locations: string[];
  }>;
  const localizedValues = t.raw("teamValues") as Array<{
    title: string;
    text: string;
  }>;
  const heroBadges = t.raw("teamHeroBadges") as string[];
  const storyParagraphs = t.raw("teamStoryParagraphs") as string[];
  const contactCards = t.raw("teamContactCards") as Array<{
    title: string;
    text: string;
    links: Array<{
      label: string;
      href: string;
      meta: string;
      external?: boolean;
    }>;
  }>;
  const processSteps = t.raw("teamProcessSteps") as Array<{
    title: string;
    text: string;
  }>;
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[88vh] overflow-hidden bg-[#13231F] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/about/01.webp"
          alt={t("teamHeroAlt")}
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
              <UsersRound className="h-4 w-4" />
              {t("teamEyebrow")}
            </span>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold uppercase leading-[1.05] text-white md:text-6xl lg:text-7xl">
              {t("teamTitle")}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85 md:text-xl">
              {t("teamIntro")}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white/90 backdrop-blur-sm md:text-base"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#F0C36A]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Info about team */}
      <section className="bg-[#FBF9F4] py-24 md:py-32">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className=" ">
              <span className="mb-4 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                {t("teamUnityEyebrow")}
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                {t("teamUnityTitle")}
              </h2>
              <div className="mt-8 space-y-5 text-base leading-8 text-[#4F5D58] md:text-lg">
                {storyParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#10231F] p-8 py-18 text-white shadow-2xl shadow-[#10231F]/15 md:p-10">
              <div className="absolute right-0 top-0 h-28 w-28 border-l border-b border-white/10" />
              <p className="border-l-4 border-[#F0C36A] pl-6 text-2xl font-semibold leading-snug md:text-3xl">
                {t("teamQuote")}
              </p>
              <p className="mt-8 text-sm uppercase tracking-[0.18em] text-white">
                Suntrail Tours &amp; Safaris - 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Section */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                {t("teamGuidesEyebrow")}
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                {t("teamGuidesSectionTitle")}
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] lg:ml-auto">
              {t("teamGuidesIntro")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
            {guides.map((guide, idx) => {
              const copy = localizedGuides[idx] ?? guide;
              return (
              <article
                key={guide.id}
                className="group relative min-h-[360px] overflow-hidden border border-black/10 bg-[#F7F3EA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:bg-white hover:shadow-2xl hover:shadow-[#173A33]/10"
              >
                <span className="absolute right-5 top-4 text-6xl font-bold text-[#173A33]/8">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="mb-8 flex h-14 w-14 items-center justify-center bg-[#173A33] text-[#F0C36A] transition-colors duration-300 group-hover:bg-[#BA6827] group-hover:text-white">
                  <Compass className="h-7 w-7" />
                </div>
                <h3 className="pr-10 text-xl font-bold uppercase leading-snug text-[#173A33]">
                  {copy.title}
                </h3>
                <div className="mt-6 flex flex-wrap gap-3">
                  {copy.locations.map((location) => (
                    <span
                      key={location}
                      className="text-sm items-center font-semibold uppercase tracking-[0.12em] text-[#173A33]"
                    >
                      {location}
                    </span>
                  ))}
                </div>
                <p className="mt-5 leading-7 text-[#5F6A66]">{copy.text}</p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#BA6827] transition-all duration-300 group-hover:w-full" />
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#E3DAC4] py-20 md:py-28">
        <div className="container-x">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                {t("teamValuesEyebrow")}
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                {t("teamValuesTitle")}
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] lg:ml-auto">
              {t("teamValuesIntro")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-black/10 bg-black/10 md:grid-cols-2 xl:grid-cols-4">
            {valeurs.map((value, idx) => {
              const copy = localizedValues[idx] ?? value;
              const ValueIcon = valueIcons[idx] ?? Award;

              return (
                <article key={value.id} className="bg-white p-6 md:p-8">
                  <ValueIcon className="h-8 w-8 text-[#BA6827]" />
                  <h3 className="mt-6 text-xl font-bold uppercase leading-snug text-[#173A33]">
                    {copy.title}
                  </h3>
                  <p className="mt-4 leading-7 text-[#5F6A66]">{copy.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parler a notre equipe */}
      <section className="bg-[#F7F3EA] py-20 md:py-28">
        <div className="container-x">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                {t("teamContactEyebrow")}
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                {t("teamContactTitle")}
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] lg:ml-auto">
              {t("teamContactIntro")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {contactCards.map((card, idx) => {
              const ContactIcon = contactIcons[idx] ?? Globe2;

              return (
                <article
                  key={card.title}
                  className="flex min-h-[360px] flex-col justify-between border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:shadow-2xl hover:shadow-[#173A33]/10 md:p-8"
                >
                  <div>
                    <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#173A33] text-[#F0C36A]">
                      <ContactIcon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold uppercase leading-snug text-[#173A33]">
                      {card.title}
                    </h3>
                    <p className="mt-4 leading-7 text-[#5F6A66]">{card.text}</p>
                  </div>
                  <div className="mt-8 grid gap-3 border-t border-black/10 pt-5">
                    {card.links.map((item) => (
                      <div key={item.href}>
                        <Link
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          className="font-bold text-[#173A33] transition-colors hover:text-[#BA6827]"
                        >
                          {item.label}
                        </Link>
                        <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[#BA6827]">
                          {item.meta}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px border border-black/10 bg-black/10 md:grid-cols-4">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="bg-white p-6">
                <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#BA6827]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold uppercase text-[#173A33]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5F6A66]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="bg-[#2F6E62] py-20 md:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.2fr)_auto] md:items-center">
            <div className="max-w-4xl">
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                {t("teamCtaEyebrow")}
              </span>
              <h2 className="mb-6 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                {t("teamCtaTitle")}
              </h2>
              <span className="text-white/70 text-2xl leading-relaxed max-w-6xl mx-auto">
                {t("teamCtaText")}
              </span>
            </div>
            <div>
              <div className="flex flex-wrap gap-4 md:justify-end">
                <Link
                  href="/demande-devis"
                  className="rts-btn btn-primary uppercase"
                >
                  {t("requestQuote")}
                </Link>
                <Link
                  href="/inspirations"
                  className="rts-btn botswana-hero-quote uppercase border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  {t("teamOtherInspirations")}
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
