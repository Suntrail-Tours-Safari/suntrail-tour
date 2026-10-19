import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import Footer1 from "@/components/layout/Footer1";
import {
  CheckCircle,
  ChevronRight,
  Clock3,
  Compass,
  Globe2,
  MapPin,
  MapPinned,
  Phone,
  Plane,
  Ruler,
  Waves,
} from "lucide-react";
import CampsLodge from "@/components/namibia/CampsLodge";
import Faqs from "@/components/namibia/Faqs";
import NamibiaSeason from "@/components/namibia/NamibiaSeason";
import NamibiaCircuits from "@/components/namibia/NamibiaCircuits";
import WhySuntrail from "@/components/namibia/WhySuntrail";
import {
  chooseReasons,
  entryConditions,
  sites,
  uniqueness,
} from "@/data/namibie";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import bgImage from "@/public/assets/images/destination/namibia/sossusvlei.jpg";

const geographyIcons = [MapPinned, Compass, Ruler, Waves, Clock3, Plane];

export async function generateMetadata() {
  const t = await getTranslations("Destination");
  const n = t.raw("namibia") as Record<string, string>;
  return { title: n.metaTitle, description: n.metaDescription };
}

export default async function NamibiePage() {
  const t = await getTranslations("Destination");
  const n = t.raw("namibia") as Record<string, any>;
  const info = n.info as Array<{ label: string; value: string }>;
  const localizedReasons = n.reasons as Array<{ title: string; text: string }>;
  const localizedSites = n.sites as Array<{ title: string; badge: string; location: string }>;
  const localizedExperiences = n.uniqueness as Array<{ title: string; text: string; tags: string[] }>;
  const localizedEntryConditions = n.entryConditions as Array<{ title: string; text: string }>;
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/destination/namibia/heroImg1.jpg"
            alt={n.heroTitle}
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

      {/* InfoSection */}
      <section className="bg-[#B47B2A]">
        <div className="container-x">
          <div className="relative z-20 -mt-px py-10">
            <div className="mx-auto grid grid-cols-2 divide-x divide-[oklch(1_0_0/0.12)] md:grid-cols-4">
              {info.map((item) => (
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

      {/* About Namibia */}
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
                  <span className="leading-none">(+267) 71 234 567</span>
                </Link>
              </div>
            </div>

            {/* Image div - centered vertically */}
            <div className="flex items-center justify-center h-full md:col-span-5 bg-[#F2F6F0] border-l-4 border-[#B47B2A] px-10">
              <span className="text-justify italic text-muted-foreground/80 block pl-4 ">
                « {n.introQuote} »
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Raisons to visit Namibia */}
      <section className="bg-[#EFEAE0] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />
              {t("whyChooseCountry")}
            </span>
            <h2>{n.whyTitle}</h2>
            <p>{n.whyIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {chooseReasons.map((reason, idx) => (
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
                      {localizedReasons[idx]?.title ?? reason.title}
                    </h4>
                  </div>
                </CardHeader>

                <CardContent className="pt-0 pb-8 px-6">
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {localizedReasons[idx]?.text ?? reason.text}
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
                alt="icon"
              />{t("mustSeePlaces")}</span>
            <h2>{t("mustSeePlaces")}</h2>
            <p>{n.sitesIntro}</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {sites.map((site, idx) => {
              const copy = localizedSites[idx] ?? site;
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
                    alt={copy.title}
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
                        {copy.badge}
                      </span>
                      <span className="mt-3 font-display text-4xl uppercase font-bold leading-tight text-white">
                        {copy.title}
                      </span>
                      <p className="flex items-center justify-center gap-2 text-sm font-medium text-white/85">
                        <MapPin className="h-4 w-4 shrink-0" />
                        {copy.location}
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

      {/* Uniqueness about Namibia */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />{t("signatureExperiences")}</span>
            <h2>{n.signatureTitle}</h2>
            <p>{n.signatureIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {uniqueness.map((item, idx) => {
              const copy = localizedExperiences[idx] ?? item;
              return (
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
                      {copy.title}
                    </h4>
                  </div>
                </CardHeader>

                <CardContent className="pt-0 pb-8 px-6">
                  <p className="text-muted-foreground leading-relaxed text-sm mb-5">
                    {copy.text}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {copy.tags.map((tag, tagIdx) => (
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
              );
            })}
          </div>
        </div>
      </section>

      {/* Circuits phares */}
      <section id="circuits" className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="mb-12 grid gap-8 border-b border-stone-200 pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-5xl">
              <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
                <Image
                  width={30}
                  height={30}
                  src="/assets/images/banner/icon/06.svg"
                  alt="icon"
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

          <NamibiaCircuits />
        </div>
      </section>

      {/*CTA 1 */}
      <section className="relative overflow-hidden bg-[#1B2420] py-20 text-white lg:py-28">
        <Image
          src={bgImage}
          alt={n.sites[0].title}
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
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="mb-10 inline-flex items-center rounded-full border border-[#D49A3A]/40 bg-[#D49A3A]/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0C46C]">{t("tailorMadeJourney")}</span>

                <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
                  {n.ctaOneTitle}
                </h2>

                <p className="mt-5 max-w-3xl text-base leading-8 text-white/78 md:text-lg">
                  {n.ctaOneText}
                </p>
              </div>

              <div className="flex justify-start lg:justify-end">
                <Link
                  href="https://suntrail-tour.vercel.app/demande-devis"
                  className="rts-btn btn-primary w-full justify-center text-center sm:w-auto"
                >{t("requestQuote")}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Entry conditions */}
      <section className=" bg-[#FBF9F4] py-20 text-white lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />{t("beforeYouGo")}</span>
            <h2>{n.beforeGoTitle}</h2>
            <p>{n.beforeGoIntro}</p>
          </div>

          {/* Content Grid */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {entryConditions.map((item, index) => {
              const copy = localizedEntryConditions[index] ?? item;
              return (
              <div
                key={copy.title}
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

                <h3 className="text-xl font-semibold">{copy.title}</h3>

                <p className="mt-4 text-sm leading-7 text-white/65">
                  {copy.text}
                </p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Camps & Lodges */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />{t("accommodationHeading")}</span>
            <h2>{n.lodgesTitle}</h2>
            <p>{n.lodgesIntro}</p>
          </div>
          <CampsLodge />
        </div>
      </section>

      {/* When to visit Namibia */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />{t("seasons")}</span>
            <h2>{n.seasonTitle}</h2>
            <p>{n.seasonIntro}</p>
          </div>
          <NamibiaSeason />
        </div>
      </section>

      {/* Where is Namibia */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />
              {n.geography}
            </span>
            <h2>{n.whereTitle}</h2>
          </div>
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
            <div className="flex flex-col justify-between rounded-2xl bg-[#1B2420] p-7 text-white shadow-2xl shadow-black/10 md:p-10">
              <div>
                <div className="mt-7 space-y-5 text-base leading-8 text-white/78">
                  <p>{n.geographyParagraphs[0]}</p>
                  <p>{n.geographyParagraphs[1]}</p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {n.geographyStats.map((stat: { label: string; value: string }, index: number) => {
                  const StatIcon = geographyIcons[index];
                  return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <StatIcon className="mb-3 h-5 w-5 text-[#D49A3A]" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {stat.value}
                    </p>
                  </div>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#1B2420]/10 bg-[#FBF9F4] p-6 shadow-xl shadow-black/5 md:p-8">
              <div className="grid gap-6 lg:grid-cols-[1fr_0.72fr] lg:items-stretch">
                <div className="relative min-h-[430px] overflow-hidden rounded-xl border border-[#1B2420]/10 bg-[#D8CBB3] shadow-sm">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7528853.644870677!2d13.074479282487411!3d-22.869140507226508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1bf53c7e6ed37521%3A0xd3b9e5a5a8ecb261!2sNamibia!5e0!3m2!1sen!2sna!4v1782133168670!5m2!1sen!2sna"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={n.mapAlt}
                    className="h-full min-h-[430px] w-full"
                  />
                </div>
                <div className="flex flex-col justify-between gap-5">
                  <div className="rounded-xl border border-[#1B2420]/10 bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#BA6827]">
                      {n.bordersTitle}
                    </p>
                    <div className="mt-4 space-y-3">
                      {n.borders.map((border: { name: string; detail: string }) => (
                        <div
                          key={border.name}
                          className="flex items-start justify-between gap-4 border-b border-[#1B2420]/10 pb-3 last:border-0 last:pb-0"
                        >
                          <span className="font-display text-xl font-bold text-[#1B2420]">
                            {border.name}
                          </span>
                          <span className="text-right text-xs font-semibold uppercase tracking-[0.12em] text-[#1B2420]/55">
                            {border.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#B47B2A] p-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">{t("keyFact")}</p>
                    <p className="mt-3 text-2xl font-display font-bold text-white">
                      {n.keyFactTitle}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white">
                      {n.keyFactText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Why Namibia with Suntrail */}
      {/* <section className="bg-[#FBF9F4]">
        <WhySuntrail />
      </section> */}

      {/* Namibia FAQS */}
      <section className="rts-faq-area carcamping rts-section-gapTop bg-[#EFEAE0] py-20 md:py-28">
        <div className="container">
          <Faqs />
        </div>
      </section>

      {/* CTA 2 */}
      <section className="bg-[#B47B2A] py-20 md:py-28" items-center>
        <div className="container-x pt-28 items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div>
              {/* <span className="text-[#BA6827] font-semibold text-3xl uppercase tracking-wide mb-3">
                  Voyage sur mesure au Botswana
                </span> */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                {n.ctaTwoTitle}
              </h2>
              <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
                {n.ctaTwoText}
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
