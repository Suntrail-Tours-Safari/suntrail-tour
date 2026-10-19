import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { ArrowLeft, Compass, MapPin, Sparkles } from "lucide-react";

import { sites } from "@/data/botswana";
import Footer1 from "@/components/layout/Footer1";

type SitePageProps = {
  params: Promise<{
    site: string;
  }>;
};

function getSite(slug: string) {
  return sites.find((site) => site.slug === slug);
}

export function generateStaticParams() {
  return sites.map((site) => ({
    site: site.slug,
  }));
}

export async function generateMetadata({
  params,
}: SitePageProps): Promise<Metadata> {
  const { site: slug } = await params;
  const site = getSite(slug);

  if (!site) {
    return {
      title: "Site Botswana | Suntrail",
    };
  }

  return {
    title: `${site.title} | Botswana | Suntrail`,
    description: site.text,
  };
}

export default async function BotswanaSitePage({ params }: SitePageProps) {
  const { site: slug } = await params;
  const site = getSite(slug);

  if (!site) {
    notFound();
  }

  const experiences = site.experiences
    .replace(/\.$/, "")
    .split(",")
    .map((experience) => experience.trim())
    .filter(Boolean);

  const otherSites = sites.filter((item) => item.slug !== site.slug);

  return (
    <main>
      <section className="relative min-h-[72vh] overflow-hidden px-6 py-28 text-white md:py-40">
        <Image
          src={site.image}
          alt={site.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

        <div className="container-x relative pt-14">
          <Link
            href="/destination/botswana"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-[#BA6827]"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au Botswana
          </Link>

          <div className="mt-14 max-w-5xl">
            <span className="inline-flex rounded-full bg-[#BA6827] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {site.badge}
            </span>
            <h1 className="mt-5 text-4xl font-bold uppercase text-white md:text-6xl">
              {site.title}
            </h1>
            <p className="mt-5 flex items-center gap-2 text-base font-medium text-white/85">
              <MapPin className="h-5 w-5 shrink-0 text-[#BA6827]" />
              {site.location}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex items-center gap-3 text-md text-[#BA6827]">
                <Compass className="h-5 w-5" />
                Details du site
              </span>
              <h2 className="mt-3 text-3xl font-display font-bold md:text-5xl">
                Une etape essentielle au Botswana
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                {site.text}
              </p>
            </div>

            <aside className="rounded-2xl border border-border bg-card p-7 shadow-lg">
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#BA6827]">
                <Sparkles className="h-4 w-4" />
                Experiences a vivre
              </span>
              <div className="mt-6 grid gap-3">
                {experiences.map((experience) => (
                  <div
                    key={experience}
                    className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground"
                  >
                    {experience}
                  </div>
                ))}
              </div>
              <Link
                href="/demande-devis"
                className="rts-btn btn-primary mt-8 w-full justify-center"
              >
                Demander un devis
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="container-x">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-md text-[#BA6827]">Incontournables</span>
              <h2 className="mt-2 text-3xl font-display font-bold">
                Explorer les autres sites
              </h2>
            </div>
            <Link href="/destination/botswana" className="rts-btn btn-primary">
              Tous les sites
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {otherSites.slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                href={`/destination/botswana/${item.slug}`}
                className="group relative min-h-[260px] overflow-hidden rounded-2xl bg-stone-950"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BA6827]">
                    {item.badge}
                  </span>
                  <h3 className="mt-2 text-2xl font-display text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-xs text-white/80">
                    <MapPin className="h-4 w-4" />
                    {item.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer1 />
    </main>
  );
}
