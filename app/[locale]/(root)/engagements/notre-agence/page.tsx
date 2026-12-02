import Footer1 from "@/components/layout/Footer1";
import LogoPartners from "@/components/layout/LogoPartners";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { services } from "@/data";
import {
  Award,
  CheckCircle2,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import React from "react";
import { getTranslations } from "next-intl/server";

const statValues = ["100%", "24/7", "6", "Windhoek"];

export async function generateMetadata() {
  const t = await getTranslations("Engagement");
  return {
    title: t("agencyMetaTitle"),
    description: t("agencyMetaDescription"),
  };
}

async function page() {
  const t = await getTranslations("Engagement");
  const heroBadges = t.raw("agencyHeroBadges") as string[];
  const storyParagraphs = t.raw("agencyStoryParagraphs") as string[];
  const agencyStats = t.raw("agencyStats") as Array<{
    label: string;
    detail: string;
  }>;
  const accreditations = t.raw("agencyAccreditations") as Array<{
    name: string;
    label: string;
  }>;
  const localizedServices = t.raw("agencyServices") as Array<{
    title: string;
    text: string;
  }>;
  const localizedWhyUs = t.raw("agencyWhyUs") as Array<{
    title: string;
    desc: string;
  }>;
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[88vh] overflow-hidden bg-[#13231F] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/destination/namibia/Damaraland.jpg"
          alt={t("agencyHeroAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1714]/95 via-[#0B1714]/70 to-[#0B1714]/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-[#0B1714]/90" />

        <div className="container-x relative flex min-h-[70vh] items-end pb-4 pt-32 md:pt-60">
          <div className="max-w-5xl">
            <span className="inline-flex items-center gap-2 border-l-2 border-[#F0C36A] bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-[#F0C36A] backdrop-blur-sm">
              <MapPin className="h-4 w-4" />
              {t("agencyEyebrow")}
            </span>
            <h1 className="mt-6 text-4xl font-bold uppercase leading-[1.05] text-white md:text-6xl lg:text-7xl">
              {t("agencyTitle")}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85 md:text-xl">
              {t("agencyIntro")}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {heroBadges.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-3 text-xl font-medium text-white/90 backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#F0C36A]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="bg-[#FBF9F4] py-24 md:py-32">
        <div className="container-x">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-4xl">
              <span className="mb-4 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                {t("agencyStoryEyebrow")}
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                {t("agencyStoryTitle")}
              </h2>
              <div className="mt-8 space-y-5 text-base leading-8 text-[#4F5D58] md:text-lg">
                {storyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/demande-devis"
                  className="inline-flex items-center justify-center rts-btn btn-primary"
                >
                  {t("planTrip")}
                </Link>

                <Link
                  href="tel:+26771234567"
                  className="!inline-flex items-center justify-center gap-2 whitespace-nowrap rts-btn !border !border-[#BA6827] !bg-transparent !text-[#BA6827] leading-none hover:!bg-[#BA6827] hover:!text-white"
                >
                  <Phone className="h-6 w-6 shrink-0" />
                  <span className="leading-none">(+267) 71 234 567</span>
                </Link>
              </div>
            </div>
            <div className="relative md:pt-32">
              <div className="relative overflow-hidden rounded-sm bg-[#173A33] shadow-2xl shadow-[#173A33]/20">
                <div className="relative h-[360px] md:h-[220px]">
                  <Image
                    src="/assets/images/destination/31.webp"
                    alt={t("agencyTeamImageAlt")}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06100E]/95 via-[#06100E]/65 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#06100E]/75 via-[#06100E]/35 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white md:p-8 mb-20">
                  <strong className="block text-4xl font-bold leading-tight">
                    {t("agencyHighlightTitle")}
                  </strong>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white">
                    {t("agencyHighlightText")}
                  </p>
                </div>
              </div>
              <div className="relative -mt-12 ml-auto w-[92%] border border-black/10 bg-white p-6 shadow-xl md:w-[82%] md:p-8">
                <h4 className="mb-5 flex items-center gap-2 text-lg font-bold uppercase text-[#173A33]">
                  <Award className="h-5 w-5 text-[#BA6827]" />
                  {t("agencyRecognizedBy")}
                </h4>
                <div className="space-y-3">
                  {accreditations.map(({ name, label }) => (
                    <div
                      key={name}
                      className="flex items-center justify-between gap-4 border-b border-black/10 pb-3 last:border-0 last:pb-0"
                    >
                      <span className="font-medium text-[#173A33]">{name}</span>
                      <span className="text-right text-sm font-semibold uppercase tracking-[0.14em] text-[#BA6827]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#10231F] py-16 text-white md:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-px rounded-4xl overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {agencyStats.map((stat, index) => (
              <div key={stat.label} className="bg-[#10231F] p-6 md:py-15">
                <strong className="block text-4xl font-bold uppercase text-[#F0C36A] md:text-5xl">
                  {statValues[index]}
                </strong>
                <span className="mt-4 block text-2xl font-semibold text-white">
                  {stat.label}
                </span>
                <span className="mt-1 block text-sm uppercase tracking-[0.16em] text-white/55">
                  {stat.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-24 md:py-32">
        <div className="container-x">
          <div className="mb-12 max-w-5xl">
            <span className="mb-4 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
              {t("agencyServicesEyebrow")}
            </span>
            <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
              {t("agencyServicesTitle")}
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#5F6A66]">
              {t("agencyServicesIntro")}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const copy = localizedServices[idx] ?? service;
              const ServiceIcon = service.icon as React.ElementType;

              return (
                <Card
                  key={idx}
                  className="group bg-[#FBF9F4] border-1 p-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:bg-white hover:shadow-xl hover:shadow-black/10"
                >
                  <CardHeader className="p-7">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center bg-[#173A33] text-[#F0C36A] transition-colors duration-300 group-hover:bg-[#BA6827] group-hover:text-white">
                      <ServiceIcon className="h-10 w-10" />
                    </div>
                    <h3 className="text-xl font-bold uppercase leading-snug text-[#173A33]">
                      {copy.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="px-7 pb-7">
                    <p className="leading-7 text-[#5F6A66]">{copy.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#FBF9F4] py-24 md:py-32">
        <div className="container-x">
          <div className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <span className="mb-4 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                {t("agencyWhyEyebrow")}
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                {t("agencyWhyTitle")}
              </h2>
              <p className="max-w-4xl text-lg leading-8 text-[#5F6A66] md:ml-auto">
                {t("agencyWhyIntro")}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {localizedWhyUs.map((item, idx) => (
              <div
                key={idx}
                className="group border border-black/10 bg-white p-6 transition-all duration-300 hover:border-[#BA6827]/40 hover:shadow-xl hover:shadow-black/10 md:p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-md font-bold uppercase tracking-[0.2em] text-[#BA6827]">
                    0{idx + 1}
                  </span>
                  <div className="flex h-15 w-15 items-center justify-center rounded-full bg-[#FBF9F4] text-[#173A33] transition-colors duration-300 group-hover:bg-[#173A33] group-hover:text-[#F0C36A]">
                    {idx % 3 === 0 ? (
                      <Compass className="h-9 w-9" />
                    ) : idx % 3 === 1 ? (
                      <ShieldCheck className="h-9 w-9" />
                    ) : (
                      <Sparkles className="h-9 w-9" />
                    )}
                  </div>
                </div>
                <h5 className="text-xl font-bold uppercase text-[#173A33]">
                  {item.title}
                </h5>
                <p className="mt-3 leading-7 text-[#5F6A66]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="py-28">
        <div className="container-x">
          <div className="max-w-4xl mx-auto items-center text-center">
            <span className="mb-4 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
              {t("agencyPartnersEyebrow")}
            </span>
            <h2>{t("agencyPartnersTitle")}</h2>
          </div>
        </div>

        {/* Logos des partenaires & accréditations */}
        <div className="container-x ">
          <LogoPartners />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2F6E62] py-20 md:py-28">
        <div className="container-x  items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-center">
            <div>
              <div className="mb-6">
                <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                  {t("agencyCtaEyebrow")}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                  {t("agencyCtaTitle")}
                </h2>
                <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
                  {t("agencyCtaText")}
                </span>
              </div>
              <Link
                href="/demande-devis"
                className="rts-btn btn-primary uppercase"
              >
                {t("requestQuote")}
              </Link>
            </div>
            <div className="">
              <div className="mt-10 grid grid-cols-2 gap-4">
                {/* Téléphone bureau */}
                <div>
                  <span className="text-xl font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                    {t("agencyOfficePhone")}
                  </span>
                  <br />
                  <Link
                    href="tel:+264613042280"
                    className="text-white hover:text-[#F0C36A]"
                    target="_blank"
                  >
                    +(264) 61 304 2280
                  </Link>
                </div>

                {/* WhatsApp */}
                <div>
                  <span className="text-xl font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                    {t("agencyWhatsApp")}
                  </span>
                  <br />
                  <Link
                    href="https://wa.me/264813266654"
                    className="text-white hover:text-[#F0C36A]"
                    target="_blank"
                  >
                    +(264) 81 326 6654
                  </Link>
                </div>

                {/* Email */}
                <div>
                  <span className="text-xl font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                    {t("agencyEmail")}
                  </span>
                  <br />
                  <Link
                    href="mailto:info@suntrailts.com"
                    className="text-white hover:text-[#F0C36A]"
                    target="_blank"
                  >
                    info@suntrailts.com
                  </Link>
                </div>

                {/* Adresse */}
                <div>
                  <span className="text-xl font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                    {t("agencyAddressLabel")}
                  </span>
                  <br />
                  <Link
                    href="https://www.google.com/maps/place/Suntrail+Tours+%26+Safaris+%7C+Agence+de+Voyage+Namibie/@-22.555361,17.064307,17z/data=!3m1!4b1!4m6!3m5!1s0x1c0b1b64785d7599:0x4307f0e7e66e1866!8m2!3d-22.555366!4d17.0668819!16s%2Fg%2F11h4f_ld15?entry=ttu&g_ep=EgoyMDI2MDYyOC4wIKXMDSoASAFQAw%3D%3D"
                    className="text-white hover:text-[#F0C36A]"
                    target="_blank"
                  >
                    {t("agencyAddress")}
                  </Link>
                </div>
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
