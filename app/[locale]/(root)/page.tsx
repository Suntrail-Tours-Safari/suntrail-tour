import Image from "next/image";
import Script from "next/script";
import { ArrowRight, Bird, Plus } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import SiteFooter from "@/components/site/SiteFooter";
import { circuitsData } from "@/data/circuits";
import { birdingToursHref, siteDestinations } from "@/lib/site-nav";

const defaultFrenchReviewsWidgetId = "13fe220e-0974-4e1a-bea3-18651203c810";

type Proof = { strong: string; text: string };
type BirdItem = { where: string; what: string };

export default async function Home() {
  const locale = await getLocale();
  const t = await getTranslations("Site");
  const home = await getTranslations("Homepage");
  const tours = await getTranslations("Tours");

  const circuitTranslations = tours.raw("circuitTranslations") as Record<
    string,
    Record<string, string>
  >;
  const proof = t.raw("proof") as Proof[];
  const birdItems = t.raw("birds.items") as BirdItem[];
  const namibiaPlaces = t.raw("countries.namibia.places") as string[];

  const [namibia, ...neighbours] = siteDestinations;

  const featuredTours = circuitsData.slice(0, 6).map((circuit) => {
    const localized = { ...circuit, ...circuitTranslations[circuit.slug] };
    const hasPrice = /\d/.test(circuit.price);
    return {
      slug: circuit.slug,
      title: localized.title,
      text: localized.excerpt ?? localized.desc,
      image: circuit.image?.startsWith("/assets/")
        ? circuit.image
        : "/assets/images/destination/namibia/tour-namibie.jpg",
      days: parseInt(circuit.duration, 10),
      style:
        circuit.category === "Autotour"
          ? t("tours.selfDrive")
          : t("tours.guided"),
      price: hasPrice ? circuit.price : null,
      birding: Boolean((circuit as { birding?: boolean }).birding),
    };
  });

  const reviewsWidgetId =
    locale === "en"
      ? process.env.NEXT_PUBLIC_ELFSIGHT_REVIEWS_EN_ID
      : (process.env.NEXT_PUBLIC_ELFSIGHT_REVIEWS_FR_ID ??
        defaultFrenchReviewsWidgetId);

  const whyPoints = [
    {
      title: home("tailorMadeNoCompromise"),
      text: home("tailorMadeDescription"),
    },
    { title: home("localExpertise"), text: home("localExpertiseDescription") },
    { title: home("certifiedLocalGuides"), text: home("guidesDescription") },
    { title: home("roundTheClockSupport"), text: home("supportDescription") },
  ];

  const faqs = [
    { q: home("bookingQuestion"), a: home("bookingAnswer") },
    { q: home("bestSeasonQuestion"), a: home("bestSeasonAnswer") },
    { q: home("namibiaVisaQuestion"), a: home("namibiaVisaAnswer") },
    { q: t("faq.otherVisasQuestion"), a: t("faq.otherVisasAnswer") },
    { q: home("familyTravelQuestion"), a: home("familyTravelAnswer") },
  ];

  return (
    <>
      <main id="main-content">
        {/* Hero: Namibia, the main destination */}
        <section className="st-hero">
          <Image
            className="st-hero__img"
            src="/assets/images/destination/namibia/sossusvlei.jpg"
            alt={t("hero.alt")}
            fill
            priority
            sizes="100vw"
          />
          <div className="st-wrap st-hero__inner">
            <p className="st-hero__place">{t("hero.place")}</p>
            <h1 className="st-hero__title">{t("hero.title")}</h1>
            <p className="st-hero__lead">{t("hero.lead")}</p>
            <div className="st-hero__cta">
              <Link href="/demande-devis" className="st-btn st-btn--primary">
                {t("hero.primary")}
              </Link>
              <Link href="/circuits" className="st-btn st-btn--ghost">
                {t("hero.secondary")}
              </Link>
            </div>
            <ul className="st-proof">
              {proof.map((item) => (
                <li key={item.strong}>
                  <strong>{item.strong}</strong>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Destinations */}
        <section className="st-section">
          <div className="st-wrap">
            <div className="st-section-head">
              <h2 className="st-h2">{t("destinations.title")}</h2>
              <p className="st-lead">{t("destinations.lead")}</p>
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
                  sizes="(min-width: 1100px) 66vw, 100vw"
                />
                <div className="st-dest__body">
                  <h3 className="st-dest__name">
                    {t("countries.namibia.name")}
                  </h3>
                  <p className="st-dest__note">{t("countries.namibia.note")}</p>
                  <ul className="st-dest__places">
                    {namibiaPlaces.map((place) => (
                      <li key={place}>{place}</li>
                    ))}
                  </ul>
                </div>
              </Link>

              {neighbours.map((destination, index) => (
                <Link
                  key={destination.key}
                  href={destination.href}
                  className={`st-dest__card${index >= 2 ? "" : ""}`}
                >
                  <Image
                    src={destination.image}
                    alt=""
                    fill
                    sizes="(min-width: 1100px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="st-dest__body">
                    <h3 className="st-dest__name">
                      {t(`countries.${destination.key}.name`)}
                    </h3>
                    <p className="st-dest__note">
                      {t(`countries.${destination.key}.short`)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Tours */}
        <section className="st-section st-band">
          <div className="st-wrap">
            <div className="st-section-head">
              <h2 className="st-h2">{t("tours.title")}</h2>
              <p className="st-lead">{t("tours.lead")}</p>
            </div>

            <div className="st-tours">
              {featuredTours.map((tour) => (
                <Link
                  key={tour.slug}
                  href={`/circuits/${tour.slug}` as any}
                  className="st-tour"
                >
                  <div className="st-tour__media">
                    <Image
                      src={tour.image}
                      alt=""
                      fill
                      sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
                    />
                    {tour.birding && (
                      <span className="st-tour__flag st-tour__flag--bird">
                        <Bird size={14} aria-hidden="true" />
                        {t("tours.birdingFlag")}
                      </span>
                    )}
                  </div>
                  <div className="st-tour__body">
                    <p className="st-tour__meta">
                      {tour.days} {t("tours.days")} · {tour.style}
                    </p>
                    <h3 className="st-tour__title">{tour.title}</h3>
                    <p className="st-tour__text">{tour.text}</p>
                    <p className="st-tour__foot">
                      {tour.price ? (
                        <>
                          <span>{t("tours.from")}</span>
                          <span className="st-tour__price">
                            {tour.price}{" "}
                            <small>{t("tours.perPerson")}</small>
                          </span>
                        </>
                      ) : (
                        <span className="st-tour__price">
                          {t("tours.onRequest")}
                        </span>
                      )}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="st-tours__more">
              <Link href="/circuits" className="st-btn st-btn--outline">
                {t("tours.all")}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Birding tours */}
        <section className="st-section st-birds">
          <div className="st-wrap st-birds__grid">
            <div className="st-birds__intro">
              <h2 className="st-h2">{t("birds.title")}</h2>
              <p className="st-lead">{t("birds.lead")}</p>
              <div className="st-hero__cta">
                <Link
                  href={birdingToursHref as any}
                  className="st-btn st-btn--light"
                >
                  {t("birds.cta")}
                </Link>
                <Link href="/contact" className="st-btn st-btn--ghost">
                  {t("birds.cta2")}
                </Link>
              </div>
            </div>
            <ul className="st-birds__list">
              {birdItems.map((item) => (
                <li key={item.where}>
                  <span className="st-birds__where">{item.where}</span>
                  <span className="st-birds__what">{item.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why Suntrail */}
        <section className="st-section">
          <div className="st-wrap st-why">
            <div className="st-why__media">
              <Image
                src="/assets/images/destination/namibia/tour-guide.jpg"
                alt={t("why.alt")}
                fill
                sizes="(min-width: 992px) 42vw, 100vw"
              />
            </div>
            <div>
              <h2 className="st-h2">{t("why.title")}</h2>
              <p className="st-lead" style={{ marginTop: 18 }}>
                {t("why.lead")}
              </p>
              <ul className="st-why__points">
                {whyPoints.map((point) => (
                  <li key={point.title}>
                    <h3>{point.title}</h3>
                    <p>{point.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Reviews */}
        {reviewsWidgetId && (
          <section className="st-section st-band">
            <div className="st-wrap">
              <div className="st-section-head">
                <h2 className="st-h2">{t("reviews.title")}</h2>
              </div>
              <div
                className={`elfsight-app-${reviewsWidgetId}`}
                data-elfsight-app-lazy
              />
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="st-section">
          <div className="st-wrap st-faq">
            <div className="st-birds__intro">
              <h2 className="st-h2">{t("faq.title")}</h2>
              <p className="st-lead">{t("faq.lead")}</p>
              <p style={{ margin: 0 }}>
                <Link href="/contact" className="st-link">
                  {t("faq.contact")}
                </Link>
              </p>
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

        {/* Closing call */}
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
      {reviewsWidgetId && (
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="lazyOnload"
        />
      )}
    </>
  );
}
