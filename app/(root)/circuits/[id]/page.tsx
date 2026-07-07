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
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            {circuit.highlights?.length > 0 ? (
              <section className="rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold text-stone-950">
                  Temps forts
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {circuit.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-lg border border-stone-200 bg-[#FBF9F4] p-5 text-stone-700"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {circuit.itinerary?.length > 0 ? (
              <section className="rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold text-stone-950">
                  Itineraire
                </h2>
                <div className="mt-8 space-y-6">
                  {circuit.itinerary.map((day) => (
                    <article
                      key={`${day.day}-${day.location}`}
                      className="grid gap-4 border-b border-stone-200 pb-6 last:border-b-0 last:pb-0 md:grid-cols-[120px_1fr]"
                    >
                      <div className="text-sm font-semibold uppercase tracking-[0.16em] text-[#BA6827]">
                        Jour {day.day}
                      </div>
                      <div>
                        <h3 className="flex items-center gap-2 text-xl font-bold text-stone-950">
                          <MapPin className="size-5 text-[#BA6827]" />
                          {day.location}
                        </h3>
                        <p className="mt-3 text-stone-600">{day.desc}</p>
                        {day.activities?.length > 0 ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {day.activities.map((activity) => (
                              <span
                                key={activity}
                                className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-700"
                              >
                                {activity}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="h-fit rounded-xl border border-stone-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
            <h2 className="text-2xl font-bold text-stone-950">
              Reserver ce circuit
            </h2>
            <div className="mt-5 border-y border-stone-200 py-5">
              <span className="text-sm text-stone-500">A partir de</span>
              <div className="text-4xl font-bold text-[#BA6827]">
                {circuit.price}
              </div>
            </div>
            <Link href="/demande-devis" className="rts-btn btn-primary mt-6 w-full justify-center text-center">
              Demander un devis
            </Link>
            <Link
              href="/contact"
              className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-lg border border-stone-300 text-sm font-semibold uppercase tracking-[0.12em] text-stone-800 transition hover:border-[#BA6827] hover:text-[#BA6827]"
            >
              Nous contacter
            </Link>

            <div className="mt-8 grid gap-6">
              {circuit.inclus?.length > 0 ? (
                <div>
                  <h3 className="font-bold text-stone-950">Inclus</h3>
                  <ul className="mt-3 space-y-2 text-sm text-stone-700">
                    {circuit.inclus.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#2F6E62]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {circuit.exclusions?.length > 0 ? (
                <div>
                  <h3 className="font-bold text-stone-950">Non inclus</h3>
                  <ul className="mt-3 space-y-2 text-sm text-stone-700">
                    {circuit.exclusions.map((item) => (
                      <li key={item} className="flex gap-2">
                        <X className="mt-0.5 size-4 shrink-0 text-[#BA6827]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </section>

      <Footer1 />
    </main>
  );
}
