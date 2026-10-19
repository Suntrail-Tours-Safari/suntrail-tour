import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import {
  CheckCircle,
  ChevronRight,
  Clock,
  Compass,
  Globe,
  MapPin,
  Mountain,
  Phone,
  Plane,
  Shield,
  Sun,
} from "lucide-react";
import {
  chooseReasons,
  circuits,
  entryConditions,
  info,
  sites,
  uniqueness,
} from "@/data/botswana";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
//import { Button } from "@/components/ui/button";
import Bostwana from "@/components/botswana/BotswanaSeasons";
import bgImage from "@/public/assets/images/destination/botswana/chobe.jpg";
import CampsLodge from "@/components/botswana/CampsLodge";
import Footer1 from "@/components/layout/Footer1";
import Faqs from "@/components/botswana/Faqs";

export async function generateMetadata() {
  const t = await getTranslations("Destination");
  const n = t.raw("botswana") as { metaTitle: string; metaDescription: string };
  return { title: n.metaTitle, description: n.metaDescription };
}

function BotswanaMapCard({ labels }: { labels: { mapAlt: string; position: string; location: string } }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/10">
      <div className="relative min-h-[450px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7562904.395551145!2d19.39560680463033!3d-22.246739958933645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ea44321d1452211%3A0xf1647c2a8715af7b!2sBotswana!5e0!3m2!1sen!2sna!4v1781530771338!5m2!1sen!2sna"
          width="400"
          height="250"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={labels.mapAlt}
          className="h-[350px] w-full"
        />

        <div className="border-t border-border bg-white/95 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#BA6827]">
                <span className="uppercase font-semibold text-[#000000]">
                  {labels.position}
                </span>{" "}
                <br />
                {labels.location}
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-white px-4 py-2 text-right text-md text-stone-600 shadow-sm">
              <span className="block text-stone-950">22 S</span>
              <span>24 E</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function BotswanaPage() {
  const t = await getTranslations('Destination');
  const n = t.raw("botswana") as any;
  const pageInfo = info.map((item, index) => ({ ...item, ...n.info[index] }));
  const pageReasons = chooseReasons.map((item, index) => ({ ...item, ...n.reasons[index] }));
  const pageSites = sites.map((item, index) => ({ ...item, ...n.sites[index] }));
  const pageUniqueness = uniqueness.map((item, index) => ({ ...item, ...n.uniqueness[index] }));
  const pageCircuits = circuits.map((item, index) => ({ ...item, ...n.circuits[index] }));
  const pageEntryConditions = entryConditions.map((item, index) => ({ ...item, ...n.entryConditions[index] }));
  return (
    <main>
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/breadcrumb/01.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          {/* <div className="inline-flex gap-8 items-center pt-10">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-white/75 hover:text-[#BA6827]"
            >
              Accueil <ChevronRight className="h-6 w-6" />
            </Link>
            <Link
              href="/destination"
              className="inline-flex items-center gap-1 text-white/75 hover:text-[#BA6827]"
            >
              Destinations <ChevronRight className="h-6 w-6" />
            </Link>
            <span className="text-md text-[#BA6827]">Botswana</span>
          </div> */}
          {/* <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/75">{t("pageCategory")}</p> */}
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            {n.heroTitle}
            {/* Le Botswana, l'elegance sauvage de l'Afrique australe */}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            {n.heroText}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="#circuits" className="rts-btn btn-primary">{t("discoverTours")}</Link>
            <Link
              href="/demande-devis"
              className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
            >{t("requestQuote")}</Link>
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="bg-[#1F4D44]">
        <div className="container-x">
          <div className="relative z-20 -mt-px py-10">
            <div className="mx-auto grid grid-cols-2 divide-x divide-[oklch(1_0_0/0.12)] md:grid-cols-4">
              {pageInfo.map((item) => (
                <div key={item.label} className="px-5 py-7 text-center sm:px-8">
                  <span className="text-[11px] md:text-[12px] uppercase text-[#FFF8F1]">
                    {item.label}
                  </span>{" "}
                  <br />
                  <span className="mt-2 font-display md:text-4xl text-[oklch(0.97_0.01_90)] sm:text-3xl">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Botswana */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-12 items-center md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <span className="text-3xl text-[#BA6827] font-display">
                {n.introEyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                {n.introTitle}
              </h2>
              <p className="text-justify text-muted-foreground leading-relaxed">
                {n.introParagraphs[0]}
              </p>
              <p className="text-justify text-muted-foreground leading-relaxed">
                {n.introParagraphs[1]}
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href="/demande-devis"
                  className="inline-flex items-center justify-center rts-btn btn-primary"
                >{t("planMyJourney")}</Link>

                <Link
                  href="tel:+26771234567"
                  className="!inline-flex items-center justify-center gap-2 whitespace-nowrap rts-btn !border !border-[#BA6827] !bg-transparent !text-[#BA6827] leading-none hover:!bg-[#BA6827] hover:!text-[#BA6827]"
                >
                  <Phone className="h-6 w-6 shrink-0" />
                  <span className="leading-none">{n.countryPhone}</span>
                </Link>
              </div>
            </div>

            {/* Image div - centered vertically */}
            <div className="flex items-center justify-center h-full md:col-span-5 bg-[#F2F6F0] border-l-4 border-[#2F4A3A] px-10">
              <span className="text-justify italic text-muted-foreground/80 block pl-4 ">
                {n.introQuote}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Reasons to fall in love */}
      <section className="bg-[#EFEAE0] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt=""
              />
              {n.whyEyebrow}
            </span>
            <h2>{n.whyTitle}</h2>
            <p>{n.whyIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {pageReasons.map((reason, idx) => (
              <Card
                key={idx}
                className="group relative overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white to-slate-50 dark:from-card dark:to-muted/20 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Number indicator */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`text-4xl font-display font-black ${reason.iconColor}/20 transition-all duration-300 group-hover:${reason.iconColor}/30`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${reason.borderColor} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                />

                <CardHeader className="pb-4 pt-8 px-6">
                  <div className="space-y-5">
                    <div className="relative inline-flex">
                      <div
                        className={`absolute inset-0 ${reason.iconBgColor}/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                      />
                      <div
                        className={`relative p-3.5 rounded-xl bg-gradient-to-br from-white to-slate-100 dark:from-card dark:to-muted/30 shadow-sm transition-all duration-300 ${reason.iconBgColor}/10 ${reason.iconHoverBgClass}`}
                      >
                        <reason.icon
                          className={`w-15 h-15 transition-all duration-300 ${reason.iconColor} ${reason.iconHoverColor}`}
                        />
                      </div>
                    </div>

                    <h4 className="text-lg font-display font-bold leading-tight tracking-tight text-foreground">
                      {reason.title}
                    </h4>
                  </div>
                </CardHeader>

                <CardContent className="pt-0 pb-8 px-6">
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {reason.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sites not to miss */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt=""
              />{t("mustSeePlaces")}</span>
            <h2>{t("mustSeePlaces")}</h2>
            <p>{n.sitesIntro}</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {pageSites.map((site, idx) => {
              const isWide = idx === 0 || idx === 4;

              return (
                <Link
                  key={site.slug}
                  href="#"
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
                    loading="lazy"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
                  <div className="absolute inset-0 flex items-end justify-center p-6 text-center text-white">
                    <div className="flex max-w-full flex-col items-center">
                      <span className="w-fit rounded-md bg-[#BA6827] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow">
                        {site.badge}
                      </span>
                      <span className="mt-3 font-display text-4xl uppercase font-bold leading-tight text-white">
                        {site.title}
                      </span>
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
          {/* <div className="mt-10 flex justify-center">
            <Link
              href="/destination/botswana/sites"
              className="rts-btn btn-primary"
            >{t("viewMorePlaces")}</Link>
          </div> */}
        </div>
      </section>

      {/* Uniqueness */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt=""
              />{t("signatureExperiences")}</span>
            <h2>{n.signatureTitle}</h2>
            <p>{n.signatureIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageUniqueness.map((item, idx) => (
              <Card
                key={idx}
                className="group relative overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white to-slate-50 dark:from-card dark:to-muted/20 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Decorative accent line */}
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.borderColor} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                />

                <CardHeader className="pb-4 pt-8 px-6">
                  <div className="space-y-5">
                    {/* Icon container - fixed hover colors */}
                    <div className="relative inline-flex">
                      <div
                        className={`absolute inset-0 ${item.iconBgColor}/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                      />
                      <div
                        className={`relative p-3.5 rounded-xl bg-gradient-to-br from-white to-slate-100 dark:from-card dark:to-muted/30 shadow-sm transition-all duration-300 ${item.iconBgColor}/10 ${item.iconHoverBgColor}`}
                      >
                        <item.icon
                          className={`w-15 h-15 transition-all duration-300 ${item.iconColor} ${item.iconHoverColor}`}
                        />
                      </div>
                    </div>

                    {/* Title */}
                    <h4 className="text-xl font-display font-bold leading-tight tracking-tight text-foreground">
                      {item.title}
                    </h4>
                  </div>
                </CardHeader>

                <CardContent className="pt-0 pb-8 px-6">
                  <p className="text-muted-foreground leading-relaxed text-sm mb-5">
                    {item.text}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.tags.map((tag: string, tagIdx: number) => (
                      <span
                        key={tagIdx}
                        className={`inline-flex items-center gap-1.5 text-lg px-3 py-1.5 rounded-full ${item.iconBgColor}/10 ${item.iconColor} font-medium transition-all duration-200 cursor-default leading-none`}
                      >
                        <CheckCircle
                          size={10}
                          className="h-5 w-5 shrink-0 -translate-y-px"
                        />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  {/* Decorative element */}
                  <div className="mt-4 pt-2 border-t border-slate-100 dark:border-border">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <item.icon className="w-8 h-8 opacity-50" />
                      <span className="text-lg">{t("authenticExperience")}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Circuits Botswana */}
      <section id="circuits" className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="mb-12 grid gap-8 border-b border-stone-200 pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-5xl">
              <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
                <Image
                  width={30}
                  height={30}
                  src="/assets/images/banner/icon/06.svg"
                  alt=""
                />{t("featuredTours")}</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl lg:text-5xl">
                {n.featuredToursTitle}
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-relaxed text-gray-600 md:text-lg">
                {n.featuredToursIntro}
              </p>
            </div>

            <Link href="/demande-devis" className="rts-btn btn-primary">{t("createItinerary")}</Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {pageCircuits.map((circuit) => (
              <Card
                key={circuit.title}
                className="group grid overflow-hidden rounded-xl border border-stone-200 bg-white p-0 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10 md:min-h-[420px] md:grid-cols-[0.95fr_1.05fr]"
              >
                <div className="relative min-h-[280px] overflow-hidden bg-stone-950 md:min-h-full">
                  <Image
                    src={circuit.image}
                    alt={circuit.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    loading="lazy"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-3 pointer-events-none">
                    <span className="rounded-full bg-[#BA6827] px-3 py-1 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow">
                      {circuit.duration}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-1 text-sm font-semibold uppercase tracking-[0.12em] text-stone-950 shadow">
                      {circuit.badge}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.18_0.02_60/0.85)] to-transparent p-5">
                    <h3 className="mb-0 pb-0 font-display text-2xl text-white">
                      {circuit.title}
                    </h3>
                    <p className="mt-0 pt-0 flex items-center gap-1.5 text-xs text-white">
                      <MapPin className="size-5" /> {circuit.region}
                    </p>
                  </div>
                </div>
                <CardContent>
                  <div className="flex flex-1 flex-col p-6 md:pt-12">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {circuit.text}
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5">
                      <div>
                        <span className="text-xl text-muted-foreground">{t("startingFrom")}</span>{" "}
                        <br />
                        <span className="text-4xl mt-0 pt-0 font-display text-[#BA6827]">
                          {circuit.price}
                          <span className="ml-1 text-lg font-normal text-muted-foreground">
                            / {n.perPerson}
                          </span>
                        </span>
                      </div>
                      <Link
                        href="/demande-devis"
                        className="rts-btn btn-primary text-lg"
                      >{t("requestQuote")}</Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 1 */}
      <section className="relative overflow-hidden bg-[#1B2420] py-20 text-white lg:py-28">
        <Image
          src={bgImage}
          alt={n.bannerImageAlt}
          aria-hidden="true"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2420]/95 via-[#1B2420]/82 to-[#1B2420]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B2420] via-transparent to-transparent" />

        <div className="container-x relative z-10">
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-7 shadow-2xl shadow-black/20 backdrop-blur-md md:p-10 lg:p-12">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <span className="mb-10 inline-flex items-center rounded-full border border-[#D49A3A]/40 bg-[#D49A3A]/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0C46C]">{t("tailorMadeJourney")}</span>
                <h2 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
                {n.ctaOneTitle}
                </h2>
                <p className="mt-5 max-w-3xl font-body text-base leading-[1.8] text-white/78 md:text-lg">
                  {n.ctaOneText}
                </p>
              </div>
              <Link
                href="/demande-devis"
                className="rts-btn btn-primary w-full justify-center text-center sm:w-auto"
              >{t("requestQuote")}</Link>
            </div>
          </div>
        </div>
      </section>
      {/* Conditions to enter Botswana */}
      <section className=" bg-[#FBF9F4] py-20 text-white lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt=""
              />{t("beforeYouGo")}</span>
            <h2>{n.beforeGoTitle}</h2>
            <p>{n.beforeGoIntro}</p>
          </div>

          {/* Content Grid */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pageEntryConditions.map((item, index) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#BA6827]/50 hover:bg-white/[0.07]"
              >
                <div className="absolute right-6 top-6 text-6xl font-black text-white/[0.03]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Icon with unique colors */}
                {/* <div
                  className={`mb-6 flex h-20 w-20 items-center justify-center rounded-2xl transition duration-300 group-hover:bg-[#BA6827] group-hover:text-white ${item.iconBg} ${item.iconRing}`}
                >
                  <item.icon
                    className={`h-15 w-15 transition duration-300 ${item.iconColor} group-hover:text-white`}
                  />
                </div> */}

                <h3 className="text-xl font-semibold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-white/65">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hebergement */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt=""
              />{t("accommodationHeading")}</span>
            <h2>{n.lodgesTitle}</h2>
            <p>{n.lodgesIntro}</p>
          </div>

          <CampsLodge />
        </div>
      </section>

      {/* Best Peroid to visist */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt=""
              />{t("seasons")}</span>
            <h2>{n.seasonTitle}</h2>
            <p>{n.seasonIntro}</p>
          </div>

          <Bostwana />
        </div>
      </section>

      {/* Where is Botswana */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt=""
              />
              {n.geography}
            </span>
            <h2>{n.whereTitle}</h2>
            {/* <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit.
            </p> */}
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Left Column - Main Content */}
            <div className="space-y-10">
              {/* Safety Section */}
              <div className="relative overflow-hidden rounded-2xl bg-[#BA6827]/10 dark:bg-[#BA6827] backdrop-blur-sm p-8">
                <div className="flex items-start gap-4 mb-5">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#BA6827]/10 ring-1 ring-[#BA6827]/20">
                    <Shield className="h-15 w-15 text-[#BA6827]" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#BA6827]">
                      {n.safeTitle}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#BA6827]/80">
                      {n.safeText}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-md">
                  <span className="flex h-2 w-2 rounded-full bg-[#BA6827] animate-pulse" />
                  <span className="font-medium text-[#BA6827]">
                    {n.safeNote}
                  </span>
                </div>
              </div>

              {/* Geography Section */}
              <div className="">
                <p className="text-base leading-relaxed text-muted-foreground">
                  {n.geographyParagraphs[0]}
                </p>

                <p className="text-base leading-relaxed text-muted-foreground">
                  {n.geographyParagraphs[1]}
                </p>
              </div>

              {/* Key Facts Grid - Compact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-6">
                {[
                  MapPin, Globe, Clock, Plane, Mountain, Sun,
                ].map((Icon, index) => {
                  const { label, value } = n.geographyStats[index];
                  return (
                  <div
                    key={label}
                    className="group relative overflow-hidden rounded-sm border border-[#1B2420] bg-transparent p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:shadow-[0_16px_42px_rgba(27,36,32,0.08)]"
                  >
                    {/* <div className="flex items-center justify-between gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#BA6827]/15 bg-[#BA6827]/10 transition-colors group-hover:border-[#BA6827]/35 group-hover:bg-[#BA6827]">
                        <Icon className="h-4 w-4 text-[#BA6827] transition-colors group-hover:text-white" />
                      </div> 
                      <span className="h-px flex-1 bg-[#1B2420]/10 transition-colors group-hover:bg-[#BA6827]/25" />
                    </div> */}
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#BA6827]">
                      {label}
                    </span>
                    <span className="mt-1 block text-[15px] font-bold leading-snug text-[#1B2420] md:text-[16px]">
                      {value}
                    </span>
                  </div>
                );})}
              </div>
            </div>

            {/* Right Column - Africa Continent Card */}
            <div>
              <div className="sticky top-24 space-y-6">
                <BotswanaMapCard labels={n} />

                <div className="rounded-xl border border-border bg-card py-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex items-start gap-4 px-10">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        <span className="font-semibold text-[#000000]">
                          {n.keyFactTitle}
                        </span>{" "}
                        <br />
                        {n.keyFactText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why visit Botswana with Suntrail */}
      {/* <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <WhySuntrail />
      </section> */}

      {/* FAQ */}
      <section className="rts-faq-area carcamping rts-section-gapTop bg-[#EFEAE0] py-20 md:py-28">
        <div className="container">
          <Faqs />
        </div>
      </section>

      {/* CTA 2 */}
      <section className="bg-[#2F6E62] py-20 md:py-28" items-center>
        <div className="container-x pt-28 items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div>
              {/* <span className="text-[#BA6827] font-semibold text-3xl uppercase tracking-wide mb-3">
                  Voyage sur mesure au Botswana
                </span> */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                {n.finalTitle}
              </h2>
              <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
                {n.finalText}
              </span>
            </div>
            <div>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link href="#circuits" className="rts-btn btn-primary">{t("discoverTours")}</Link>
                <Link
                  href="/demande-devis"
                  className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >{t("requestQuote")}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Footer */}
      <Footer1 />
    </main>
  );
}
