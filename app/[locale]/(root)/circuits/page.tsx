import CircuitItinerarySection from "@/components/layout/CircuitItineraryMap";
import Circuits from "@/components/layout/Circuits";
import Footer1 from "@/components/layout/Footer1";
import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Tours");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function CircuitsPage({
  searchParams,
}: {
  searchParams: Promise<{ birding?: string }>;
}) {
  // "Birding tours" links arrive as /circuits?birding=1.
  const { birding } = await searchParams;
  const t = await getTranslations("Tours");
  const home = await getTranslations("Homepage");
  return (
    <>
      <div
        className="rts-breadcrumb-area two circuits-breadcrumb"
        style={{ backgroundImage: "url('/assets/images/destination/namibia/namibie-botswana.jpg')" }}
      >
        <div className="container h-100">
          <div className="breadcrumb-area-wrapper">
            <div className="nav-bread-crumb">
              <Link href="/">{home("home")}</Link>
              <span>
                <i className="fa-regular fa-chevron-right" />
              </span>
              <Link href="/circuits" className="current">
                {t("allTours")}
              </Link>
            </div>
            <h1 className="title">{t("allTours")}</h1>
          </div>
        </div>
      </div>

      <main id="circuits">
        <Circuits initialBirding={birding === "1"} />
      </main>

      {/* <section className="bg-[#2F6E62] py-20 md:py-28">
        <div className="container-x items-center pt-10 md:pt-16">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                Pret a imaginer votre prochain circuit ?
              </h2>
              <p className="max-w-6xl text-xl leading-relaxed text-white/80 md:text-2xl">
                Confiez-nous vos envies et creons ensemble un itineraire sur
                mesure en Afrique australe, entre grands espaces, rencontres et
                adresses choisies avec soin.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 md:justify-end">
              <Link href="/demande-devis" className="rts-btn btn-primary uppercase">
                Demander un devis
              </Link>
              <Link
                href="/contact"
                className="rts-btn botswana-hero-quote uppercase border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section> */}

      {/* <CircuitItinerarySection />  */}

      <Footer1 />
    </>
  );
}
