import Link from "next/link";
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
import WhySuntrail from "@/components/namibia/WhySuntrail";
import {
  chooseReasons,
  circuits,
  entryConditions,
  sites,
  uniqueness,
} from "@/data/namibie";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import bgImage from "@/public/assets/images/destination/namibia/sossusvlei.jpg";

const info = [
  { label: "Superficie", value: "825,615 km2" },
  { label: "Population", value: "Environ 3 millions" },
  { label: "Animal emblematique", value: "Oryx gemsbok" },
  { label: "Territoire protege", value: "Environ 40%" },
];

const reasons = [
  "Admirer les dunes rouges de Sossusvlei et les paysages du Namib.",
  "Vivre un safari accessible et riche dans le parc national d'Etosha.",
  "Parcourir de grands espaces parfaits pour un autotour ou un circuit guide.",
];
const geographyStats = [
  { icon: MapPinned, label: "Capitale", value: "Windhoek" },
  { icon: Compass, label: "Région", value: "Afrique australe" },
  { icon: Ruler, label: "Superficie", value: "824 292 km²" },
  { icon: Waves, label: "Façade", value: "Côte atlantique" },
  { icon: Clock3, label: "Fuseau", value: "GMT+2" },
  { icon: Plane, label: "Depuis Paris", value: "~12h de vol" },
];

const namibiaBorders = [
  { name: "Angola", detail: "frontière nord" },
  { name: "Botswana", detail: "frontière est" },
  { name: "Afrique du Sud", detail: "frontière sud" },
  { name: "Atlantique", detail: "côte ouest · 1 572 km" },
];

export default function NamibiePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/destination/namibia/heroImg1.jpg"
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
          {/* <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/75">
               Destination
             </p> */}
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            La Namibie
            {/* Le Botswana, l'elegance sauvage de l'Afrique australe */}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            Sossusvlei, Etosha, le Fish River Canyon, la Côte des Squelettes et
            Damaraland — une Afrique spectaculaire, conçue à votre rythme par
            notre équipe basée à Windhoek.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="#circuits" className="rts-btn btn-primary">
              Decouvrir nos circuits
            </Link>
            <Link
              href="/demande-devis"
              className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
            >
              Demander un devis
            </Link>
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
                À la découverte de la Namibie
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                Un territoire immense,intime et profondément sauvage
              </h2>
              <p className="text-justify text-muted-foreground leading-relaxed">
                La Namibie rassemble certains des paysages les plus puissants
                d'Afrique : les dunes ocres de Sossusvlei, les plaines infinies
                d'Etosha, les montagnes escarpées du Damaraland, la mystérieuse
                Côte des Squelettes et le vertigineux Fish River Canyon. Un pays
                où l'espace est une richesse et le silence, un luxe absolu.
              </p>
              <p className="text-justify text-muted-foreground leading-relaxed">
                Avec Suntrail, votre voyage prend la forme que vous lui donnez —
                autotour en liberté, safari guidé privé, circuit en famille ou
                aventure combinée avec le Botswana, le Zimbabwe ou la Zambie.
                Notre équipe, basée à Windhoek, conçoit chaque détail de votre
                expérience namibienne.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href="/demande-devis"
                  className="inline-flex items-center justify-center rts-btn btn-primary"
                >
                  Planifier mon voyage
                </Link>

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
                « En Namibie, le voyage est une expérience sensorielle totale —
                la chaleur de la dune, l'odeur du karoo, la beauté brutale d'un
                pays qui ne ressemble à aucun autre sur Terre. »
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
              Pourquoi choisir la Namibie
            </span>
            <h2>4 raisons de tomber amoureux</h2>
            <p>
              La Namibie séduit par ses paysages sans équivalent et ses safaris
              d'une rare authenticité. Voici pourquoi elle s'impose comme l'une
              des plus belles aventures africaines.
            </p>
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
              Incontournables
            </span>
            <h2>Les sites à ne pas manquer</h2>
            <p>
              Des dunes de Sossusvlei aux plaines d'Etosha, voici les joyaux qui
              font de la Namibie une destination hors du commun.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {sites.map((site, idx) => {
              const isWide = idx === 0 || idx === 4;

              return (
                <Link
                  key={site.slug}
                  href={`/destination/namibie/${site.slug}`}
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
                    >
                      Voir plus de sites
                    </Link>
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
              />
              Expériences signature
            </span>
            <h2>Ce que seule la Namibie peut offrir</h2>
            <p>
              Des expériences rares, conçues pour ceux qui cherchent davantage
              qu'un safari — une immersion totale au cœur d'une nature africaine
              unique.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {uniqueness.map((item, idx) => (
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
                    {item.tags.map((tag, tagIdx) => (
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
                      <span className="text-lg">Expérience authentique</span>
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
                Circuits favoris
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl lg:text-5xl">
                Nos circuits phares en Namibie
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-relaxed text-gray-600 md:text-lg">
                Des itinéraires soigneusement construits, alliant safaris
                d'exception, hébergements de caractère et expériences
                immersives.
              </p>
            </div>

            <Link href="/demande-devis" className="rts-btn btn-primary">
              Creer mon itineraire
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {circuits.map((circuit) => (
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
                          À partir de
                        </span>{" "}
                        <br />
                        <span className="text-4xl mt-0 pt-0 font-display text-[#BA6827]">
                          {circuit.price}
                          <span className="ml-1 text-lg font-normal text-muted-foreground">
                            / pers.
                          </span>
                        </span>
                      </div>
                      <Link
                        href="/demande-devis"
                        className="rts-btn btn-primary text-lg"
                      >
                        Demander un devis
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
        <Image
          src={bgImage}
          alt="Dunes de Sossusvlei en Namibie"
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
                <span className="mb-10 inline-flex items-center rounded-full border border-[#D49A3A]/40 bg-[#D49A3A]/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0C46C]">
                  Voyage sur mesure
                </span>

                <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
                  Votre aventure namibienne
                  <br />
                  commence ici
                </h2>

                <p className="mt-5 max-w-3xl text-base leading-8 text-white/78 md:text-lg">
                  Autotour en liberté, safari guidé privé, lodges de charme ou
                  extension Botswana : notre équipe basée à Windhoek conçoit un
                  voyage fluide, réaliste et entièrement adapté à votre rythme.
                </p>
              </div>

              <div className="flex justify-start lg:justify-end">
                <Link
                  href="https://suntrail-tour.vercel.app/demande-devis"
                  className="rts-btn btn-primary w-full justify-center text-center sm:w-auto"
                >
                  Demander un devis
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
              Avant de partir
            </span>
            <h2>Conditions d'entrée en Namibie</h2>
            <p>
              Tout ce qu'il faut savoir pour préparer votre voyage en toute
              sérénité.
            </p>
          </div>

          {/* Content Grid */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {entryConditions.map((item, index) => (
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
              Hébergements
            </span>
            <h2>Nos lodges et camps coups de cœur</h2>
            <p>
              Chacun de ces établissements a été sélectionné pour sa
              localisation exceptionnelle, la qualité de ses guides naturalistes
              et l'authenticité de l'expérience proposée.
            </p>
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
              />
              Climat & Saisons
            </span>
            <h2>Quand partir en Namibie ?</h2>
            <p>
              La Namibie se visite toute l'année, mais chaque saison offre une
              expérience différente et tout aussi mémorable.
            </p>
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
              Géographie
            </span>
            <h2>Où se trouve la Namibie ?</h2>
          </div>
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
            <div className="flex flex-col justify-between rounded-2xl bg-[#1B2420] p-7 text-white shadow-2xl shadow-black/10 md:p-10">
              <div>
                <div className="mt-7 space-y-5 text-base leading-8 text-white/78">
                  <p>
                    Située en Afrique australe, la Namibie est bordée au nord
                    par l'Angola et la Zambie, à l'est par le Botswana, au sud
                    par l'Afrique du Sud, et à l'ouest par l'océan Atlantique.
                    C'est l'un des pays les moins densément peuplés du monde —
                    une densité qui explique l'immensité des espaces intacts.
                  </p>
                  <p>
                    La géographie namibienne est dominée par trois zones
                    distinctes : le désert du Namib, le plus ancien désert du
                    monde, le Plateau central où se trouve Windhoek, et le
                    désert du Kalahari à l'est. Le Fish River Canyon au sud et
                    le Caprivi Strip au nord-est complètent ce territoire de
                    contrastes.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {geographyStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <stat.icon className="mb-3 h-5 w-5 text-[#D49A3A]" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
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
                    title="Carte Google Maps de la Namibie"
                    className="h-full min-h-[430px] w-full"
                  />
                </div>
                <div className="flex flex-col justify-between gap-5">
                  <div className="rounded-xl border border-[#1B2420]/10 bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#BA6827]">
                      Frontières
                    </p>
                    <div className="mt-4 space-y-3">
                      {namibiaBorders.map((border) => (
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
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                      Repère clé
                    </p>
                    <p className="mt-3 text-2xl font-display font-bold text-white">
                      Le Namib longe toute la côte atlantique.
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white">
                      Ce désert vieux d'environ 55 millions d'années façonne
                      l'identité du pays et ses itinéraires les plus iconiques.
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
                Prêt à découvrir la Namibie autrement ?
              </h2>
              <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
                Confiez-nous votre projet et créons ensemble un voyage sur
                mesure au cœur des déserts namibiens. Dans l'émotion, le confort
                et l'authenticité — notre équipe basée à Windhoek vous répond
                sous 24 heures.
              </span>
            </div>
            <div>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link href="#circuits" className="rts-btn btn-primary">
                  Découvrir nos circuits
                </Link>
                <Link
                  href="/demande-devis"
                  className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  Demander un devis
                </Link>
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
