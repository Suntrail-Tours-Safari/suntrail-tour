import Image from "next/image";
import { Link } from "@/i18n/navigation";
import Footer1 from "@/components/layout/Footer1";
import { getLocale } from "next-intl/server";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import {
  CheckCircle,
  MapPin,
  Clock,
  Flag,
  Globe2,
  Landmark,
  Languages,
  Ruler,
} from "lucide-react";
import {
  chooseReasons,
  sites,
  uniqueness,
  circuits,
  entryConditions,
} from "@/data/ouganda";
import CampsLodge from "@/components/ouganda/CampsLodge";
import UgandaSeason from "@/components/ouganda/UgandaSeason";
import Faqs from "@/components/ouganda/Faqs";
import { ugandaEnglish } from "@/components/ouganda/english";

const info = [
  {
    label: "Superficie",
    value: "241 038 km²",
  },
  {
    label: "Population",
    value: "Environ 53 millions",
  },
  {
    label: "Animal emblématique",
    value: "Cob de l'Ouganda",
  },
  {
    label: "Territoire protégé",
    value: "Environ 16 %",
  },
];

const geographyParagraphs = [
  "Au cœur de l'Afrique de l'Est. Pays enclavé traversé par l'équateur, l'Ouganda partage ses frontières avec cinq pays : le Kenya, le Soudan du Sud, la République démocratique du Congo, le Rwanda et la Tanzanie.",
  "Le pays repose sur un plateau d'environ 1 100 mètres d'altitude moyenne, bordé par le lac Victoria, l'un des plus grands lacs du monde, et dominé à l'ouest par les monts Rwenzori. Cette variété de reliefs explique la richesse de ses écosystèmes, des forêts de gorilles aux savanes du Nil.",
];

const geographyStats = [
  { label: "Capitale", value: "Kampala" },
  { label: "Superficie", value: "241 038 km²" },
  { label: "Fuseau horaire", value: "EAT (GMT+3)" },
  { label: "Langues officielles", value: "Anglais, swahili" },
  { label: "Statut", value: "Pays enclavé" },
  { label: "Frontières", value: "5 pays" },
];

const geographyIcons = [Landmark, Ruler, Clock, Languages, Flag, Globe2];

const borders = [
  { name: "Kenya", detail: "Est" },
  { name: "Soudan du Sud", detail: "Nord" },
  { name: "RD Congo", detail: "Ouest" },
  { name: "Rwanda", detail: "Sud-Ouest" },
  { name: "Tanzanie", detail: "Sud" },
];

async function page() {
  const locale = await getLocale();
  const isEnglish = locale === "en";
  const tx = (english: string, french: string) => isEnglish ? english : french;
  const displayedInfo = info.map((item, index) => ({
    ...item,
    label: isEnglish ? ugandaEnglish.page.infoLabels[index] : item.label,
    value: isEnglish ? ugandaEnglish.page.infoValues[index] : item.value,
  }));
  const displayedReasons = chooseReasons.map((item, index) => ({ ...item, ...(isEnglish ? ugandaEnglish.reasons[index] : {}) }));
  const displayedSites = sites.map((item, index) => ({ ...item, ...(isEnglish ? ugandaEnglish.sites[index] : {}) }));
  const displayedSignature = uniqueness.map((item, index) => ({ ...item, ...(isEnglish ? ugandaEnglish.signature[index] : {}) }));
  const displayedTours = circuits.map((item, index) => ({ ...item, ...(isEnglish ? ugandaEnglish.tours[index] : {}) }));
  const displayedEntryConditions = entryConditions.map((item, index) => ({ ...item, ...(isEnglish ? ugandaEnglish.entryConditions[index] : {}) }));
  const displayedGeographyStats = geographyStats.map((item, index) => ({
    ...item,
    label: isEnglish ? ugandaEnglish.page.geographyStats[index] : item.label,
    value: isEnglish
      ? ["Kampala", "241,038 km²", "EAT (GMT+3)", "English, Swahili", "Landlocked country", "5 countries"][index]
      : item.value,
  }));
  const displayedBorders = borders.map((item, index) => ({
    ...item,
    name: isEnglish ? ["Kenya", "South Sudan", "DR Congo", "Rwanda", "Tanzania"][index] : item.name,
    detail: isEnglish ? ugandaEnglish.page.borderDirections[index] : item.detail,
  }));

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/destination/ouganda/gorille-de-montagne.jpg"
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
                {/* <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/75">{t("pageCategory")}</p> */}
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            {tx(ugandaEnglish.page.heroTitle, "L'Ouganda")}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            {tx(ugandaEnglish.page.heroText, "Gorilles de montagne, chimpanzés, savanes peuplées de lions et source du Nil — l'Ouganda concentre en un seul pays une diversité sauvage que l'on trouve rarement ailleurs en Afrique.")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="#circuits" className="rts-btn btn-primary">
              {tx(ugandaEnglish.page.discoverTours, "Découvrir nos circuits")}
            </Link>
            <Link
              href="/demande-devis"
              className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
            >
              {tx(ugandaEnglish.page.requestQuote, "Demander un devis")}
            </Link>
          </div>
        </div>
      </section>

      {/* InfoSection */}
      <section className="bg-[#2E6F3E]">
        <div className="container-x">
          <div className="relative z-20 -mt-px py-10">
            <div className="mx-auto grid grid-cols-2 divide-x divide-[oklch(1_0_0/0.12)] md:grid-cols-4">
              {displayedInfo.map((item: any) => (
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

      {/* About Ouganda */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-12 items-center md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <span className="text-3xl text-[#BA6827] font-display">
                {tx(ugandaEnglish.page.aboutEyebrow, "La perle de l'Afrique")}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                {tx(ugandaEnglish.page.aboutTitle, "Ici, la forêt vous regarde aussi")}
              </h2>
              <p className="text-justify text-muted-foreground leading-relaxed">
                {tx(ugandaEnglish.page.aboutParagraphs[0], "Surnommé « la perle de l'Afrique » depuis la formule de Winston Churchill, l'Ouganda réunit sur un territoire compact des paysages que tout oppose : forêts brumeuses, volcans, lacs, savanes et sommets glaciaires. L'équateur traverse le pays, et la faune comme la flore y sont d'une densité remarquable.")}
              </p>
              <p className="text-justify text-muted-foreground leading-relaxed">
                {tx(ugandaEnglish.page.aboutParagraphs[1], "C'est surtout la destination mondiale de l'observation des gorilles de montagne et des chimpanzés, dans des rencontres à pied, à quelques mètres seulement des animaux, encadrées par des rangers et des pisteurs. Le tout dans un pays réputé pour la chaleur de son accueil.")}
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href="/demande-devis"
                  className="inline-flex items-center justify-center rts-btn btn-primary"
                >
                  {tx(ugandaEnglish.page.planJourney, "Planifier mon voyage")}
                </Link>
              </div>
            </div>

            {/* Image div - centered vertically */}
            <div className="flex items-center justify-center h-full md:col-span-5 bg-[#F2F6F0] border-l-4 border-[#2E6F3E]  px-10">
              <span className="text-justify italic text-muted-foreground/80 block pl-4 ">
                {tx(ugandaEnglish.page.quote, "En Ouganda, on ne cherche pas la bête : on marche dans la forêt, et c'est elle qui, un matin, s'avance vers vous. Le regard d'un gorille se raconte mal, mais il ne s'oublie pas.")}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Raisons to visit Ouganda */}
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
              {tx(ugandaEnglish.page.reasonsEyebrow, "Pourquoi l'Ouganda")}
            </span>
            <h2>{tx(ugandaEnglish.page.reasonsTitle, "4 raisons de tomber amoureux")}</h2>
            <p>
              {tx(ugandaEnglish.page.reasonsIntro, "Entre primates, grands espaces et sources du Nil, l'Ouganda offre une palette d'expériences que peu de pays africains peuvent égaler.")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {displayedReasons.map((reason: any, idx: number) => (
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
                alt="icon"
              />
              {tx(ugandaEnglish.page.placesEyebrow, "Incontournables")}
            </span>
            <h2>{tx(ugandaEnglish.page.placesTitle, "Les sites à ne pas manquer")}</h2>
            <p>
              {tx(ugandaEnglish.page.placesIntro, "Des forêts du sud-ouest aux rives du Nil, voici les quatre régions qui définissent un voyage en Ouganda. Cliquez sur un lieu pour en savoir plus.")}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {displayedSites.map((site: any, idx: number) => {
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
                                  href="#sites"
                                  className="rts-btn btn-primary"
                                >{t("viewMorePlaces")}</Link>
                              </div> */}
        </div>
      </section>

      {/* Uniqueness about Uganda */}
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
              {tx(ugandaEnglish.page.signatureEyebrow, "Expériences signature")}
            </span>
            <h2>{tx(ugandaEnglish.page.signatureTitle, "Ce que seul l'Ouganda peut offrir")}</h2>
            <p>
              {tx(ugandaEnglish.page.signatureIntro, "Des rencontres à pied avec les grands singes, des croisières sur le Nil et des safaris variés — pour une immersion rare en Afrique de l'Est.")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {displayedSignature.map((item: any, idx: number) => (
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
                        <span className="text-lg">{tx(ugandaEnglish.page.authenticExperience, "Expérience authentique")}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
                />
                {tx(ugandaEnglish.page.featuredToursEyebrow, "Circuits favoris")}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl lg:text-5xl">
                {tx(ugandaEnglish.page.featuredToursTitle, "Nos circuits phares en Ouganda")}
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-relaxed text-gray-600 md:text-lg">
                {tx(ugandaEnglish.page.featuredToursIntro, "Des itinéraires construits autour des forces du pays : primates, savanes et Nil.")}
              </p>
            </div>

            <Link href="/demande-devis" className="rts-btn btn-primary">
              {tx(ugandaEnglish.page.createItinerary, "Créer mon itinéraire")}
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {displayedTours.map((circuit: any) => (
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
                        <span className="text-xl text-muted-foreground">
                          {tx(ugandaEnglish.page.startingFrom, "À partir de")}
                        </span>{" "}
                        <br />
                        <span className="text-4xl mt-0 pt-0 font-display text-[#BA6827]">
                          {circuit.price}
                          <span className="ml-1 text-lg font-normal text-muted-foreground">
                            / {tx(ugandaEnglish.page.perPerson, "par personne")}
                          </span>
                        </span>
                      </div>
                      <Link
                        href="/demande-devis"
                        className="rts-btn btn-primary text-lg"
                      >
                        {tx(ugandaEnglish.page.requestTourQuote, "Demander un devis")}
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/*CTA 1 */}
      <section className="relative overflow-hidden bg-[#1B2420] py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2420]/95 via-[#1B2420]/82 to-[#1B2420]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B2420] via-transparent to-transparent" />

        <div className="container-x relative z-10">
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-7 shadow-2xl shadow-black/20 backdrop-blur-md md:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="mb-10 inline-flex items-center rounded-full border border-[#D49A3A]/40 bg-[#D49A3A]/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0C46C]">
                  {tx(ugandaEnglish.page.tailorMade, "Voyage sur mesure")}
                </span>

                <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
                  {tx(ugandaEnglish.page.ctaTitle, "Votre aventure ougandaise commence ici")}
                </h2>

                <p className="mt-5 max-w-3xl text-base leading-8 text-white/78 md:text-lg">
                  {tx(ugandaEnglish.page.ctaText, "Gorilles de Bwindi, chimpanzés de Kibale, safaris à Queen Elizabeth et croisières sur le Nil : un voyage sur mesure entre forêts, savanes et lodges de charme.")}
                </p>
              </div>

              <div className="flex justify-start lg:justify-end">
                <Link
                  href="/demande-devis"
                  className="rts-btn btn-primary w-full justify-center text-center sm:w-auto"
                >
                  {tx(ugandaEnglish.page.requestQuote, "Demander un devis")}
                </Link>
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
              />
              {tx(ugandaEnglish.page.beforeYouGo, "Avant de partir")}
            </span>
            <h2>{tx(ugandaEnglish.page.entryTitle, "Conditions d’entrée en Ouganda")}</h2>
            <p>
              {tx(ugandaEnglish.page.entryIntro, "Les informations utiles pour préparer votre voyage sereinement.")}
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {displayedEntryConditions.map((item: any, index: number) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#BA6827]/50 hover:bg-white/[0.07]"
              >
                <div className="absolute right-6 top-6 text-6xl font-black text-white/[0.03]">
                  {String(index + 1).padStart(2, "0")}
                </div>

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
              />
              {tx(ugandaEnglish.page.accommodationEyebrow, "Hébergements")}
            </span>
            <h2>{tx(ugandaEnglish.page.accommodationTitle, "Nos camps et lodges coups de cœur")}</h2>
            <p>
              {tx(ugandaEnglish.page.accommodationIntro, "Une sélection de lodges reconnus pour leur emplacement et leur cadre — à confirmer selon disponibilité et accords de partenariat.")}
            </p>
          </div>
          <CampsLodge />
        </div>
      </section>

      {/* When to visit Uganda */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />
              {tx(ugandaEnglish.page.seasonsEyebrow, "Saisons")}
            </span>
            <h2>{tx(ugandaEnglish.page.seasonsTitle, "Quand partir en Ouganda ?")}</h2>
            <p>
              {tx(ugandaEnglish.page.seasonsIntro, "Le pays est équatorial : les treks de primates se font toute l'année, mais les deux saisons sèches rendent les pistes plus praticables et les marches plus confortables.")}
            </p>
          </div>
          <UgandaSeason />
        </div>
      </section>

      {/* Where is Uganda */}
      <section className="bg-[#E3DAC4] py-10 lg:py-12">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-5">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />
              {tx(ugandaEnglish.page.geographyEyebrow, "Géographie")}
            </span>
            <h2>{tx(ugandaEnglish.page.geographyTitle, "Où se trouve l'Ouganda ?")}</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
            <div className="flex flex-col justify-between rounded-2xl bg-[#1B2420] p-5 text-white shadow-2xl shadow-black/10 md:p-6">
              <div>
                <div className="mt-3 space-y-3 text-sm leading-6 text-white/78">
                  {(isEnglish ? ugandaEnglish.page.geographyParagraphs : geographyParagraphs).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {displayedGeographyStats.map((stat, index) => {
                  const Icon = geographyIcons[index];
                  return (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5"
                    >
                      <Icon className="mb-1.5 h-4 w-4 text-[#D49A3A]" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                        {stat.label}
                      </span>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {stat.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#1B2420]/10 bg-[#FBF9F4] p-3 shadow-xl shadow-black/5 md:p-3">
              <div className="grid gap-3 lg:grid-cols-[1fr_0.72fr] lg:items-stretch">
                <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-[#1B2420]/10 bg-[#D8CBB3] shadow-sm">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4589628.605646746!2d29.66114228493623!3d1.375208549912268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1771a69f6499f945%3A0x874155ce43014549!2sUganda!5e1!3m2!1sen!2sna!4v1794490306868!5m2!1sen!2sna"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={tx("Map of Uganda", "Carte de l'Ouganda")}
                    className="h-full min-h-[280px] w-full"
                  />
                </div>
                <div className="flex flex-col justify-between gap-3">
                  <div className="rounded-xl border border-[#1B2420]/10 bg-white p-3">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#BA6827]">
                      {tx(ugandaEnglish.page.bordersHeading, "Pays frontaliers")}
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {displayedBorders.map((border) => (
                        <div
                          key={border.name}
                          className="flex items-start justify-between gap-4 border-b border-[#1B2420]/10 pb-1.5 last:border-0 last:pb-0"
                        >
                          <span className="font-display text-base font-bold text-[#1B2420]">
                            {border.name}
                          </span>
                          <span className="text-right text-xs font-semibold uppercase tracking-[0.12em] text-[#1B2420]/55">
                            {border.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#B47B2A] p-3 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                      {tx(ugandaEnglish.page.safety, "Sécurité")}
                    </p>
                    <p className="mt-1.5 text-lg font-display font-bold text-white">
                      {tx(ugandaEnglish.page.safetyTitle, "Respect de la faune et des guides")}
                    </p>
                    <p className="mt-1.5 text-sm leading-5 text-white">
                      {tx(ugandaEnglish.page.safetyText, "Pendant les treks de primates, les consignes des rangers (distance, groupe restreint, interdiction de s'approcher en cas de maladie) doivent être strictement respectées. Nos voyageurs sont briefés avant chaque étape.")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ouganda FAQS */}
      <section className="rts-faq-area carcamping rts-section-gapTop bg-[#EFEAE0] py-20 md:py-28">
        <div className="container">
          <Faqs />
        </div>
      </section>

      {/* CTA 2 */}
      <section className="bg-[#2E6F3E] py-20 md:py-28" items-center>
        <div className="container-x pt-28 items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div>
              {/* <span className="text-[#BA6827] font-semibold text-3xl uppercase tracking-wide mb-3">
                        Voyage sur mesure au Rwanda
                      </span> */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
              {tx(ugandaEnglish.page.finalTitle, "Prêt à découvrir l'Ouganda autrement ?")}
              </h2>
              <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
              {tx(ugandaEnglish.page.finalText, "Confiez-nous votre projet et créons un voyage sur mesure en Ouganda, entre rencontres avec les primates, safaris en savane, confort et expériences locales authentiques. Notre équipe vous répond sous 24 heures.")}
              </span>
            </div>
            <div>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link href="#circuits" className="rts-btn btn-primary">
                  {tx(ugandaEnglish.page.discoverTours, "Découvrir nos circuits")}
                </Link>
                <Link
                  href="/demande-devis"
                  className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  {tx(ugandaEnglish.page.requestQuote, "Demander un devis")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer1 />
    </>
  );
}

export default page;
