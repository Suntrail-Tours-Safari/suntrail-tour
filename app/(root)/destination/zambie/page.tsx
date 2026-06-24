import Link from "next/link";
import Image from "next/image";
import Footer1 from "@/components/layout/Footer1";
import {
  Building2,
  CheckCircle,
  ChevronRight,
  Clock,
  Globe2,
  Map,
  MapPin,
  Phone,
  Plane,
} from "lucide-react";
import {
  chooseReasons,
  circuits,
  entryConditions,
  sites,
  uniqueness,
} from "@/data/zambie";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import bgImage from "@/public/assets/images/destination/namibia/sossusvlei.jpg";
import Faqs from "@/components/zambia/Faqs";
import CampsLodge from "@/components/zambia/CampsLodge";
import ZambiaSeason from "@/components/zambia/ZambiaSeason";

const info = [
  { label: "Superficie", value: "752 618 km²" },
  { label: "Population", value: "Environ 21 millions" },
  { label: "Animal emblématique", value: "Aigle pêcheur africain" },
  { label: "Territoire protégé", value: "Environ 30%" },
];

const reasons = [
  "Admirer les dunes rouges de Sossusvlei et les paysages du Namib.",
  "Vivre un safari accessible et riche dans le parc national d'Etosha.",
  "Parcourir de grands espaces parfaits pour un autotour ou un circuit guide.",
];

export default function NamibiePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/destination/zambia/zambia.jpg"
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
            La Zambie
            {/* Le Botswana, l'elegance sauvage de l'Afrique australe */}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            Du Bas-Zambèze à la vallée de la Luangwa, en passant par les vastes
            plaines du Kafue et le tonnerre des chutes Victoria — la Zambie est
            le berceau du safari à pied, vécu loin des foules.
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
      <section className="bg-[#2E6F3E]">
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

      {/* About Zambia */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-12 items-center md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <span className="text-3xl text-[#BA6827] font-display">
                Le berceau du safari à pied
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                Ici, le safari se vit au pas
              </h2>
              <p className="text-justify text-muted-foreground leading-relaxed">
                La Zambie occupe une place à part en Afrique australe : c'est
                dans la vallée de la Luangwa que le guide Norman Carr a inventé
                le safari à pied dans les années 1950, une tradition que le pays
                a conservée comme nulle part ailleurs. Moins de camps, moins de
                visiteurs, et des guides parmi les plus expérimentés du
                continent.
              </p>
              <p className="text-justify text-muted-foreground leading-relaxed">
                Du Bas-Zambèze et ses safaris en canoë aux vastes plaines
                inondées du Kafue, en passant par le grondement des chutes
                Victoria — la Zambie offre une Afrique authentique, sauvage et
                étonnamment préservée du tourisme de masse.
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
            <div className="flex items-center justify-center h-full md:col-span-5 bg-[#F2F6F0] border-l-4 border-[#2E6F3E] px-10">
              <span className="text-justify italic text-muted-foreground/80 block pl-4 ">
                « En Zambie, le safari ne se regarde pas depuis un véhicule : il
                se vit au pas, l'oreille tendue, dans le sillage d'un guide qui
                a grandi dans la brousse. C'est ici, sur les rives de la
                Luangwa, que le safari à pied est né. »
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Raisons to visit Zambia */}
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
              Pourquoi choisir la Zambie
            </span>
            <h2>4 raisons de tomber amoureux</h2>
            <p>
              Moins connue que ses voisins, la Zambie séduit par son
              authenticité et son héritage de safari. Voici pourquoi elle mérite
              une place sur votre itinéraire.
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
              De la vallée de la Luangwa aux rives du Zambèze, voici les quatre
              régions qui définissent un safari en Zambie. Cliquez sur un lieu
              pour en savoir plus.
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
            <h2>Ce que seule la Zambie peut offrir</h2>
            <p>
              Des expériences façonnées par l'héritage du safari à pied et la
              présence constante du Zambèze — pour une immersion rare en Afrique
              australe.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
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
                Nos circuits phares en Zambie
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-relaxed text-gray-600 md:text-lg">
                Des itinéraires construits autour des forces du pays : safari à
                pied, safari fluvial et grands espaces préservés.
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
                  Votre aventure zambienne
                  <br />
                  commence ici
                </h2>

                <p className="mt-5 max-w-3xl text-base leading-8 text-white/78 md:text-lg">
                  Autotour en liberté, safari guidé privé, lodges de charme ou
                  extension vers le Botswana : notre équipe basée à Windhoek
                  conçoit un voyage en Zambie fluide, réaliste et entièrement
                  adapté à votre rythme.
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
      {/* <section className=" bg-[#FBF9F4] py-20 text-white lg:py-28">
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

          
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {entryConditions.map((item, index) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#BA6827]/50 hover:bg-white/[0.07]"
              >
                <div className="absolute right-6 top-6 text-6xl font-black text-white/[0.03]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div
                  className={`mb-6 flex h-20 w-20 items-center justify-center rounded-2xl transition duration-300 group-hover:bg-[#BA6827] group-hover:text-white ${item.iconBg} ${item.iconRing}`}
                >
                  <item.icon
                    className={`h-15 w-15 transition duration-300 ${item.iconColor} group-hover:text-white`}
                  />
                </div>

                <h3 className="text-xl font-semibold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-white/65">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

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
              Une sélection de camps reconnus pour leurs guides, leur
              emplacement et leur authenticité — à confirmer selon disponibilité
              et accords de partenariat.
            </p>
          </div>
          <CampsLodge />
        </div>
      </section>

      {/* When to visit Zambia */}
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
            <h2>Quand partir en Zambie ?</h2>
            <p>
              La saison sèche concentre l'essentiel des safaris à pied et
              fluviaux ; certains camps de brousse ferment pendant les pluies
              les plus fortes.
            </p>
          </div>
          <ZambiaSeason />
        </div>
      </section>

      {/* Where is Zambia */}
      <section className="bg-[#E3DAC4] py-16 lg:py-20">
        <div className="container-x">
          <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-8">
            <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />
              Géographie
            </span>
            <h2>Où se trouve la Zambie ?</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
            <div className="flex flex-col justify-between rounded-2xl bg-[#1B2420] p-6 text-white shadow-2xl shadow-black/10 md:p-8">
              <div>
                <div className="mt-5 space-y-4 text-sm leading-7 text-white/78">
                  <p>
                    Un carrefour de l'Afrique australe. Pays enclavé en forme de
                    papillon, la Zambie partage ses frontières avec huit pays —
                    l'un des chiffres les plus élevés du continent : la
                    République démocratique du Congo, la Tanzanie, le Malawi, le
                    Mozambique, le Zimbabwe, le Botswana, la Namibie et
                    l'Angola.
                  </p>
                  <p>
                    Le plateau zambien, situé entre 1 000 et 1 600 mètres
                    d'altitude, est traversé par le fleuve Zambèze et son
                    principal affluent, la Luangwa. Cette géographie de plateaux
                    et de vallées explique la richesse de ses parcs nationaux,
                    qui couvrent environ 30 % du territoire.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  { label: "Capitale", value: "Lusaka", icon: Building2 },
                  { label: "Superficie", value: "752 618 km²", icon: Map },
                  { label: "Fuseau", value: "CAT (GMT+2)", icon: Clock },
                  {
                    label: "Vol depuis Paris",
                    value: "12 à 14 h",
                    icon: Plane,
                  },
                  { label: "Statut", value: "Pays enclavé", icon: Globe2 },
                  {
                    label: "Frontières",
                    value: "8 pays voisins",
                    icon: MapPin,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-white/[0.06] p-3"
                  >
                    <stat.icon className="mb-2 h-4 w-4 text-[#D49A3A]" />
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

            <div className="relative overflow-hidden rounded-2xl border border-[#1B2420]/10 bg-[#FBF9F4] p-4 shadow-xl shadow-black/5 md:p-4">
              <div className="grid gap-4 lg:grid-cols-[1fr_0.72fr] lg:items-stretch">
                <div className="relative min-h-[340px] overflow-hidden rounded-xl border border-[#1B2420]/10 bg-[#D8CBB3] shadow-sm">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7959293.213417743!2d22.5596833212525!3d-13.075490220249142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1940f4a5fcfc0b71%3A0xf19ff9ac7e583e45!2sZambia!5e0!3m2!1sen!2sna!4v1782308562483!5m2!1sen!2sna"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Carte Google Maps de la Zambie"
                    className="h-full min-h-[340px] w-full"
                  />
                </div>
                <div className="flex flex-col justify-between gap-4">
                  <div className="rounded-xl border border-[#1B2420]/10 bg-white p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#BA6827]">
                      Frontières
                    </p>
                    <div className="mt-3 space-y-2">
                      {[
                        { name: "RDC", detail: "frontière nord" },
                        { name: "Tanzanie", detail: "nord-est" },
                        { name: "Malawi", detail: "est" },
                        { name: "Mozambique", detail: "sud-est" },
                        { name: "Zimbabwe", detail: "sud" },
                        { name: "Botswana", detail: "sud" },
                        { name: "Namibie", detail: "sud-ouest" },
                        { name: "Angola", detail: "ouest" },
                      ].map((border) => (
                        <div
                          key={border.name}
                          className="flex items-start justify-between gap-4 border-b border-[#1B2420]/10 pb-2 last:border-0 last:pb-0"
                        >
                          <span className="font-display text-lg font-bold text-[#1B2420]">
                            {border.name}
                          </span>
                          <span className="text-right text-xs font-semibold uppercase tracking-[0.12em] text-[#1B2420]/55">
                            {border.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#B47B2A] p-4 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                      Sécurité
                    </p>
                    <p className="mt-2 text-xl font-display font-bold text-white">
                      Briefing systématique avant chaque étape.
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white">
                      Dans les réserves, les consignes des guides doivent être
                      rigoureusement respectées, en particulier lors des safaris
                      à pied.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zambia FAQS */}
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
                  Voyage sur mesure au Botswana
                </span> */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                Prêt à découvrir la Zambie autrement ?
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
