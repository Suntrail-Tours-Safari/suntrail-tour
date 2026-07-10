import CircuitsTabs from "@/components/layout/CircuitsTabs";
import Footer1 from "@/components/layout/Footer1";
import { circuitsData } from "@/data/circuits";
import { CalendarDays, Check, MapPin, Users, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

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
              <CalendarDays className="size-4" /> {circuit.duration}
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
              <p>Hello</p>
            </div>
            <CircuitsTabs id={id} />
          </div>
          <aside className="h-fit rounded-xl border border-stone-200 bg-white p-6 shadow-sm md:sticky md:top-28 md:self-start">
            <div>
              {" "}
              <h2 className="text-2xl font-bold text-stone-950">
                Reserver ce circuit
              </h2>
              <div className="mt-5 border-y border-stone-200 py-5">
                <span className="text-sm text-stone-500">A partir de</span>
                <div className="text-4xl font-bold text-[#BA6827]">
                  {circuit.price}
                </div>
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
