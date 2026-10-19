import CircuitsTabs from "@/components/layout/CircuitsTabs";
import Footer1 from "@/components/layout/Footer1";
import { circuitsData } from "@/data/circuits";
import { CalendarDays, ChevronDown, Download, Star, Users } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import {
  BadgeCheck,
  Ban,
  UserCheck,
  ShieldCheck,
  Languages,
  CalendarClock,
} from "lucide-react";
import TripFacts from "@/components/layout/Tripfacts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AvailabilityForm } from "@/components/forms/AvailabilityForm";
import { Button } from "@/components/ui/button";

const badgeKeys = [
  "badgeBestPrice",
  "badgeNoBookingFee",
  "badgeLocalGuide",
  "badgeFrenchSpeaking",
  "badgeSecurePayment",
  "badgeFlexibleBooking",
] as const;

const badges = [
  {
    icon: BadgeCheck,
    label: "Meilleur Prix Garanti",
  },

  {
    icon: Ban,
    label: "Sans Frais de Réservation",
  },
  {
    icon: UserCheck,
    label: "Guide Local Professionnel",
  },
  {
    icon: Languages,
    label: "Équipe 100% Francophone",
  },
  {
    icon: ShieldCheck,
    label: "Paiement Sécurisé",
  },
  {
    icon: CalendarClock,
    label: "Réservation Flexible",
  },
];

const fallbackImage = "/assets/images/destination/namibia/tour-namibie.jpg";

type CircuitPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return circuitsData.map((circuit) => ({ id: circuit.slug }));
}

export async function generateMetadata({ params }: CircuitPageProps) {
  const { id } = await params;
  const t = await getTranslations("Tours");
  const circuitTranslations = t.raw("circuitTranslations") as Record<string, Record<string, string>>;
  const circuit = circuitsData.find((item) => item.slug === id);

  if (!circuit) {
    return {
      title: `${t("tourNotFound")} | Suntrail`,
    };
  }

  return {
    title: `${circuitTranslations[circuit.slug]?.title ?? circuit.title} | Suntrail`,
    description: circuitTranslations[circuit.slug]?.desc ?? circuit.desc,
  };
}

export default async function CircuitDetailPage({ params }: CircuitPageProps) {
  const t = await getTranslations("Tours");
  const circuitTranslations = t.raw("circuitTranslations") as Record<string, Record<string, any>>;
  const translatedBadges = badges.map(({ icon }, index) => ({
    icon,
    label: t(badgeKeys[index]),
  }));
  const { id } = await params;
  const sourceCircuit = circuitsData.find((item) => item.slug === id);

  if (!sourceCircuit) {
    notFound();
  }
  const circuit = { ...sourceCircuit, ...circuitTranslations[sourceCircuit.slug] };

  const image = circuit.image?.startsWith("/assets/")
    ? circuit.image
    : fallbackImage;
  const relatedCircuits = circuitsData
    .filter((item) => item.slug !== circuit.slug)
    .slice(0, 3)
    .map((item) => ({ ...item, ...circuitTranslations[item.slug] }));

  return (
    <main>
      <section className="relative min-h-[40vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white">
        <Image
          src={image}
          alt={circuit.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-72">
          <h1 className="max-w-5xl mb-0 text-4xl font-bold uppercase text-white md:text-6xl">
            {circuit.title}
          </h1>
          <p>{circuit.excerpt}</p>
          <div className="flex flex-wrap gap-3 text-sm font-semibold uppercase tracking-[0.12em]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-stone-950">
              <CalendarDays className="size-4" /> {circuit.duration} {t("days")}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-stone-950">
              <Users className="size-4" /> {circuit.people} {t("travellerUnit")}
            </span>
            <span className="rounded-full bg-[#BA6827] px-4 py-2 text-white">
              {circuit.category} / {circuit.type}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="space-y-10">
            <div className="bg-white shadow-sm px-10 py-15 rounded-xl">
              <div className="flex items-center justify-between border-b border-b-1 border-b-[#BA6827] pb-3">
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900 !important mb-0 pt-0">
                    {circuit.title}
                  </h4>
                  <ul className="flex items-center gap-4 mt-0 py-0 text-sm text-gray-600">
                    <li className="flex items-center gap-1 !text-[#BA6827]">
                      <i className="fa-regular fa-location-dot !text-[#BA6827]"></i>{" "}
                      {t("departureFrom")}: {circuit.tripFacts?.departureFrom ?? t("destinationNamibia")}
                    </li>
                    {/* <li className="flex items-center gap-1">
                      <i className="fa-solid fa-star-sharp text-yellow-400"></i>
                      5 (2 review)
                    </li> */}
                  </ul>
                  <p>{circuit.desc}</p>
                </div>
                <div className="min-w-max">
                  <div className="overflow-hidden rounded-md border border-[#BA6827] text-center">
                    <h2 className="mb-0 bg-[#BA6827] px-15 py-[5px] text-5xl font-bold leading-none text-white">
                      {circuit.duration}
                    </h2>

                    <p className="py-[17px] text-sm font-medium leading-none text-stone-950">
                      {t("days")}
                    </p>
                  </div>
                </div>
              </div>
              {/* <div>
                <TripFacts tripFacts={circuit.tripFacts} />
              </div> */}
            </div>
            <CircuitsTabs id={id} />
          </div>
          <aside className="h-fit rounded-xl border border-stone-200 bg-white p-6 shadow-sm md:sticky md:top-28 md:self-start">
            <div className="p-4">
              {" "}
              <h2 className="text-2xl font-bold text-stone-950">
                {t("bookThisTour")}
              </h2>
              <div className="mt-5 border-y border-stone-200 py-5">
                <span className="text-md text-stone-500">{t("startingAt")}</span>
                <br />
                <span className="text-5xl font-bold text-[#BA6827]">
                  {circuit.price}
                  <span className="font-normal text-[16px] text-gray-400">
                    {" "}
                    {t("perPersonShort")}
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 p-6">
                {translatedBadges.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon
                      className="h-8 w-8 shrink-0 text-[#BA6827]"
                      strokeWidth={2}
                    />
                    <span className="text-md font-medium text-[var(--ink)]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
              <Dialog>
                <DialogTrigger className="w-full">
                  <a className="rts-btn btn-primary !w-full !max-w-none text-center">
                    {t("availability")}
                  </a>
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] w-full overflow-y-auto sm:max-w-7xl">
                  <DialogHeader className="pt-15">
                    <DialogTitle>{t("availability")}</DialogTitle>
                  </DialogHeader>
                  <AvailabilityForm
                    circuit={{ name: circuit.title, slug: circuit.slug }}
                  />
                </DialogContent>
              </Dialog>
              <Link
                href="/contact"
                className="!inline-flex !w-full !max-w-none items-center justify-center gap-2 whitespace-nowrap rts-btn !border !border-[#BA6827] !bg-transparent !text-[#BA6827] leading-none hover:!bg-[#BA6827] hover:!text-white"
              >
                <span className="leading-none">{t("contactUs")}</span>
              </Link>
              <Link
                href={circuit.donwnloadLink}
                className="mt-3 !inline-flex !w-full !max-w-none items-center justify-center gap-2 whitespace-nowrap rts-btn btn-primary leading-none"
                target="_blank"
              >
                <Download className="h-6 w-6 shrink-0" />
                <span className="leading-none">{t("downloadTour")}</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-28">
        <div className="container-x">
          <div className="">
            <span className="text-md font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
              {t("discoverMore")}
            </span>
            <h2 className="mt-3 font-[Archivo] text-3xl font-bold tracking-tight text-[color:var(--ink)] md:text-5xl">
              {t("otherTours")}
            </h2>
            <p className="mt-4 font-[Spectral] text-lg leading-8 text-stone-600">
              {t("relatedToursIntro")}
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {relatedCircuits.map((relatedCircuit) => {
              const relatedImage = relatedCircuit.image?.startsWith("/assets/")
                ? relatedCircuit.image
                : fallbackImage;

              return (
                <Link key={relatedCircuit.id} href={`/circuits/${relatedCircuit.slug}`}>
                  <article
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.09)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[color:var(--ink)]">
                      <Image
                        src={relatedImage}
                        alt={relatedCircuit.title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />

                      {/* Dark scrim, anchored to bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                      <span className="absolute right-4 top-4 z-10 rounded-2xl bg-[#BA6827] px-3 py-2 text-[11px] font-semibold text-white backdrop-blur-sm">
                        {relatedCircuit.price}
                        <span className="font-normal text-white/70">
                          {" "}
                          {t("perPersonShort")}
                        </span>
                      </span>

                      {/* Text block pinned to the very bottom of the image */}
                      <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                        <span className="mb-0 line-clamp-1 text-4xl font-display font-bold leading-snug tracking-tight text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]">
                          <Link
                            href={`/circuits/${relatedCircuit.slug}`}
                            className="static after:absolute after:inset-0 after:content-['']"
                          >
                            {relatedCircuit.title}
                          </Link>
                        </span>
                          <p className="flex items-center gap-3  text-sm text-white/95">
                          <CalendarDays className="size-4" aria-hidden="true" />
                          {relatedCircuit.duration} {t("days")}
                        </p>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer1 />
    </main>
  );
}
