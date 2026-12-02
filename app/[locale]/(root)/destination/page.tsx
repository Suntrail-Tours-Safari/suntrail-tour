import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import SiteFooter from "@/components/site/SiteFooter";
import { siteDestinations } from "@/lib/site-nav";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.destinationIndex");
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default async function DestinationsPage() {
  const t = await getTranslations("Site");
  const namibiaPlaces = t.raw("countries.namibia.places") as string[];
  const [namibia, ...neighbours] = siteDestinations;

  return (
    <>
      <main id="main-content" className="st-page">
        <section className="st-section">
          <div className="st-wrap">
            <div className="st-section-head">
              <h1 className="st-h2 st-h1">{t("destinationIndex.title")}</h1>
              <p className="st-lead">{t("destinationIndex.lead")}</p>
            </div>

            <div className="st-dest">
              <Link
                href={namibia.href}
                className="st-dest__card st-dest__card--lead"
              >
                <Image
                  src={namibia.image}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1100px) 66vw, 100vw"
                />
                <div className="st-dest__body">
                  <h2 className="st-dest__name">
                    {t("countries.namibia.name")}
                  </h2>
                  <p className="st-dest__note">{t("countries.namibia.note")}</p>
                  <ul className="st-dest__places">
                    {namibiaPlaces.map((place) => (
                      <li key={place}>{place}</li>
                    ))}
                  </ul>
                </div>
              </Link>

              {neighbours.map((destination) => (
                <Link
                  key={destination.key}
                  href={destination.href}
                  className="st-dest__card"
                >
                  <Image
                    src={destination.image}
                    alt=""
                    fill
                    sizes="(min-width: 1100px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="st-dest__body">
                    <h2 className="st-dest__name">
                      {t(`countries.${destination.key}.name`)}
                    </h2>
                    <p className="st-dest__note">
                      {t(`countries.${destination.key}.short`)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="st-close">
          <div className="st-wrap st-close__inner">
            <div style={{ display: "grid", gap: 20 }}>
              <h2 className="st-h2">{t("close.title")}</h2>
              <p>{t("close.text")}</p>
            </div>
            <div className="st-hero__cta">
              <Link href="/demande-devis" className="st-btn st-btn--light">
                {t("close.primary")}
              </Link>
              <Link href="/contact" className="st-btn st-btn--ghost">
                {t("close.secondary")}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
