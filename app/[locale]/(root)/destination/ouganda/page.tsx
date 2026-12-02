import Image from "next/image";
import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import SiteFooter from "@/components/site/SiteFooter";
import { birdingToursHref } from "@/lib/site-nav";

const heroImage = "/assets/images/destination/ouganda/gorille-de-montagne.jpg";
// One photo per entry in Destination.uganda.places, in the same order.
const placeImages = [
  "/assets/images/destination/ouganda/bwindi.jpg",
  "/assets/images/destination/ouganda/kibale.jpeg",
  "/assets/images/destination/ouganda/queen-elisabeth-park.jpg",
  "/assets/images/destination/ouganda/murchison-falls.webp",
  "/assets/images/destination/ouganda/lake-bunyonyi.jpg",
  // No Mabamba photo yet; Jinja is also on Lake Victoria.
  "/assets/images/destination/ouganda/jinja-nil.jpg",
];

type Fact = { label: string; value: string };
type TitleText = { title: string; text: string };
type Place = TitleText & { tag: string };
type BirdItem = { where: string; what: string };
type Season = TitleText & { period: string };
type Tour = TitleText & { duration: string; route: string };
type Faq = { q: string; a: string };

export async function generateMetadata() {
  const t = await getTranslations("Destination.uganda");
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default async function UgandaPage() {
  const t = await getTranslations("Destination.uganda");
  const facts = t.raw("facts") as Fact[];
  const reasons = t.raw("reasons") as TitleText[];
  const places = t.raw("places") as Place[];
  const birds = t.raw("birds") as BirdItem[];
  const seasons = t.raw("seasons") as Season[];
  const before = t.raw("before") as TitleText[];
  const tours = t.raw("tours") as Tour[];
  const faqs = t.raw("faqs") as Faq[];

  return (
    <>
      <main id="main-content">
        <section className="st-hero st-hero--page">
          <Image
            className="st-hero__img"
            src={heroImage}
            alt={t("heroAlt")}
            fill
            priority
            sizes="100vw"
          />
          <div className="st-wrap st-hero__inner">
            <p className="st-hero__place">{t("heroPlace")}</p>
            <h1 className="st-hero__title">{t("heroTitle")}</h1>
            <p className="st-hero__lead">{t("heroText")}</p>
            <div className="st-hero__cta">
              <Link href="/demande-devis" className="st-btn st-btn--primary">
                {t("primary")}
              </Link>
              <Link href="/circuits" className="st-btn st-btn--ghost">
                {t("secondary")}
              </Link>
            </div>
            <ul className="st-proof">
              {facts.map((fact) => (
                <li key={fact.label}>
                  <strong>{fact.value}</strong>
                  {fact.label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="st-section">
          <div className="st-wrap">
            <div className="st-section-head">
              <h2 className="st-h2">{t("whyTitle")}</h2>
              <p className="st-lead">{t("whyLead")}</p>
            </div>
            <ul className="st-points">
              {reasons.map((reason) => (
                <li key={reason.title}>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="st-section st-band">
          <div className="st-wrap">
            <div className="st-section-head">
              <h2 className="st-h2">{t("placesTitle")}</h2>
              <p className="st-lead">{t("placesLead")}</p>
            </div>
            <div className="st-tours">
              {places.map((place, index) => (
                <article key={place.title} className="st-tour st-tour--static">
                  <div className="st-tour__media">
                    <Image
                      src={placeImages[index % placeImages.length]}
                      alt=""
                      fill
                      sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
                    />
                    <span className="st-tour__flag">{place.tag}</span>
                  </div>
                  <div className="st-tour__body">
                    <h3 className="st-tour__title">{place.title}</h3>
                    <p className="st-tour__text st-tour__text--full">
                      {place.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="st-section st-birds">
          <div className="st-wrap st-birds__grid">
            <div className="st-birds__intro">
              <h2 className="st-h2">{t("birdsTitle")}</h2>
              <p className="st-lead">{t("birdsLead")}</p>
              <div className="st-hero__cta">
                <Link
                  href={birdingToursHref as any}
                  className="st-btn st-btn--light"
                >
                  {t("birdsCta")}
                </Link>
              </div>
            </div>
            <ul className="st-birds__list">
              {birds.map((item) => (
                <li key={item.where}>
                  <span className="st-birds__where">{item.where}</span>
                  <span className="st-birds__what">{item.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="st-section">
          <div className="st-wrap">
            <div className="st-section-head">
              <h2 className="st-h2">{t("seasonsTitle")}</h2>
              <p className="st-lead">{t("seasonsLead")}</p>
            </div>
            <ol className="st-seasons">
              {seasons.map((season) => (
                <li key={season.period}>
                  <p className="st-seasons__period">{season.period}</p>
                  <h3>{season.title}</h3>
                  <p>{season.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="st-section st-band">
          <div className="st-wrap">
            <div className="st-section-head">
              <h2 className="st-h2">{t("toursTitle")}</h2>
              <p className="st-lead">{t("toursLead")}</p>
            </div>
            <ul className="st-routes">
              {tours.map((tour) => (
                <li key={tour.title}>
                  <p className="st-routes__days">{tour.duration}</p>
                  <div>
                    <h3>{tour.title}</h3>
                    <p className="st-routes__route">{tour.route}</p>
                    <p>{tour.text}</p>
                  </div>
                  <p className="st-routes__price">{t("onRequest")}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="st-section">
          <div className="st-wrap">
            <div className="st-section-head">
              <h2 className="st-h2">{t("beforeTitle")}</h2>
              <p className="st-lead">{t("beforeLead")}</p>
            </div>
            <ul className="st-points">
              {before.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="st-section st-band">
          <div className="st-wrap st-faq">
            <div className="st-birds__intro">
              <h2 className="st-h2">{t("faqTitle")}</h2>
            </div>
            <div className="st-faq__list">
              {faqs.map((item, index) => (
                <details key={item.q} open={index === 0}>
                  <summary>
                    {item.q}
                    <Plus size={22} aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="st-close">
          <div className="st-wrap st-close__inner">
            <div style={{ display: "grid", gap: 20 }}>
              <h2 className="st-h2">{t("closeTitle")}</h2>
              <p>{t("closeText")}</p>
            </div>
            <div className="st-hero__cta">
              <Link href="/demande-devis" className="st-btn st-btn--light">
                {t("primary")}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
