import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  birdingToursHref,
  contactDetails,
  siteDestinations,
} from "@/lib/site-nav";

// Synchronous on purpose: it is rendered from both server and client pages.
export default function SiteFooter() {
  const t = useTranslations("Site");
  const legacy = useTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="st-footer">
      <div className="st-wrap">
        <div className="st-footer__top">
          <div className="st-footer__brand">
            <Link href="/" aria-label={t("footer.home")}>
              <Image
                className="st-footer__logo"
                src="/assets/images/logo/logo.png"
                alt={t("footer.logoAlt")}
                width={789}
                height={316}
              />
            </Link>
            <p>{t("footer.tagline")}</p>
            <p>{t("footer.registration")}</p>
          </div>

          <div>
            <h2>{t("nav.destinations")}</h2>
            <ul>
              {siteDestinations.map((destination) => (
                <li key={destination.key}>
                  <Link href={destination.href}>
                    {t(`countries.${destination.key}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>{t("footer.explore")}</h2>
            <ul>
              <li>
                <Link href="/circuits">{t("nav.allTours")}</Link>
              </li>
              <li>
                <Link href={birdingToursHref as any}>
                  {t("nav.birdingTours")}
                </Link>
              </li>
              <li>
                <Link href="/inspirations">{t("nav.inspiration")}</Link>
              </li>
              <li>
                <Link href="/blog">{t("nav.blog")}</Link>
              </li>
              <li>
                <Link href="/engagements/a-propos">{t("nav.aboutUs")}</Link>
              </li>
              <li>
                <Link href="/engagements/notre-equipe">{t("nav.ourTeam")}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2>{t("footer.contact")}</h2>
            <ul>
              <li>{t("footer.address")}</li>
              <li>
                <a href={`mailto:${contactDetails.email}`}>
                  {contactDetails.email}
                </a>
              </li>
              <li>
                <a href={contactDetails.whatsapp}>
                  WhatsApp {contactDetails.phoneLabel}
                </a>
              </li>
              <li>
                <Link href="/demande-devis">{t("nav.quote")}</Link>
              </li>
              <li>
                <a
                  href={contactDetails.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={contactDetails.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={contactDetails.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="st-footer__bottom">
          <span>
            © {year} Suntrail Tours &amp; Safaris. {t("footer.rights")}
          </span>
          <span>{legacy("slogan")}</span>
        </div>
      </div>
    </footer>
  );
}
