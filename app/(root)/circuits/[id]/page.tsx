import CircuitsTabs from "@/components/layout/CircuitsTabs";
import Footer1 from "@/components/layout/Footer1";
import { circuitsData } from "@/data/circuits";
import { CalendarDays, Check, MapPin, Users, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  Ban,
  UserCheck,
  ShieldCheck,
  Languages,
  CalendarClock,
} from "lucide-react";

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
  const circuit = circuitsData.find((item) => item.slug === id);

  if (!circuit) {
    return {
      title: "Circuit introuvable | Suntrail",
    };
  }

  return {
    title: `${circuit.title} | Suntrail`,
    description: circuit.desc,
  };
}

export default async function CircuitDetailPage({ params }: CircuitPageProps) {
  const { id } = await params;
  const circuit = circuitsData.find((item) => item.slug === id);

  if (!circuit) {
    notFound();
  }

  const image = circuit.image?.startsWith("/assets/")
    ? circuit.image
    : fallbackImage;

  return (
    <main>
      <section className="relative min-h-[82vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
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
          <Link
            href="/circuits"
            className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.18em] text-[#D99A58] transition hover:text-white"
          >
            Retour aux circuits
          </Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#D99A58]">
            {circuit.category} / {circuit.type}
          </p>
          <h1 className="mt-4 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            {circuit.title}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white/90">
            {circuit.desc}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold uppercase tracking-[0.12em]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-stone-950">
              <CalendarDays className="size-4" /> {circuit.duration} days
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-stone-950">
              <Users className="size-4" /> {circuit.people} pers.
            </span>
            <span className="rounded-full bg-[#BA6827] px-4 py-2 text-white">
              A partir de {circuit.price}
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
                      Namibie
                    </li>
                    {/* <li className="flex items-center gap-1">
                      <i className="fa-solid fa-star-sharp text-yellow-400"></i>
                      5 (2 review)
                    </li> */}
                  </ul>
                  <p>{circuit.excerpt}</p>
                </div>
                <div className="min-w-max">
                  <div className="overflow-hidden rounded-md border border-[#BA6827] text-center">
                    <h2 className="mb-0 bg-[#BA6827] px-15 py-[5px] text-5xl font-bold leading-none text-white">
                      {circuit.duration}
                    </h2>

                    <p className="py-[17px] text-sm font-medium leading-none text-stone-950">
                      days
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <ul>
                  <li>1</li>
                  <li>1</li>
                  <li>1</li>
                  <li>1</li>
                  <li>1</li>
                  <li>1</li>
                </ul>
              </div>
            </div>
            <CircuitsTabs id={id} />
          </div>
          <aside className="h-fit rounded-xl border border-stone-200 bg-white p-6 shadow-sm md:sticky md:top-28 md:self-start">
            <div className="p-4">
              {" "}
              <h2 className="text-2xl font-bold text-stone-950">
                Reserver ce circuit
              </h2>
              <div className="mt-5 border-y border-stone-200 py-5">
                <span className="text-md text-stone-500">A partir de</span>
                <div className="text-5xl font-bold text-[#BA6827]">
                  {circuit.price}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 p-6">
                {badges.map(({ icon: Icon, label }) => (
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
              <Link
                href="/demande-devis"
                className="mt-6 py-3 inline-flex w-full justify-center text-center border rounded-lg"
              >
                Demander un devis
              </Link>
              <Link
                href="/contact"
                className="mt-3 inline-flex py-3 w-full items-center justify-center rounded-lg border border-stone-300 font-semibold uppercase tracking-[0.12em] text-stone-800 transition hover:border-[#BA6827] hover:text-[#BA6827]"
              >
                Nous contacter
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <Footer1 />
    </main>
  );
}
