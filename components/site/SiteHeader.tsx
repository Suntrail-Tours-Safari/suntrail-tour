"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import {
  birdingToursHref,
  contactDetails,
  siteDestinations,
} from "@/lib/site-nav";

type MenuId = "destinations" | "tours" | "about";

export default function SiteHeader() {
  const t = useTranslations("Site");
  const home = useTranslations("Homepage");
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close everything when the route changes.
  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const toggle = (id: MenuId) =>
    setOpenMenu((current) => (current === id ? null : id));

  const destinationLinks = siteDestinations.map((destination, index) => ({
    href: destination.href,
    label: t(`countries.${destination.key}.name`),
    hint: index === 0 ? t("nav.mainDestination") : undefined,
  }));

  const tourLinks = [
    { href: "/circuits" as const, label: t("nav.allTours") },
    { href: birdingToursHref, label: t("nav.birdingTours") },
  ];

  const aboutLinks = [
    { href: "/engagements/a-propos", label: t("nav.aboutUs") },
    { href: "/engagements/notre-agence", label: t("nav.ourAgency") },
    { href: "/engagements/notre-equipe", label: t("nav.ourTeam") },
  ];

  return (
    <>
      <a className="st-skip" href="#main-content">
        {t("nav.skip")}
      </a>
      {/* Top bar: tagline, contact details and language, as on the original site */}
      <div className="st-topbar">
        <div className="st-wrap st-topbar__inner">
          <p className="st-topbar__tagline">
            {home("customTravelTagline")}{" "}
            <Link href="/destination">{home("discoverDestinations")}</Link>
          </p>
          <div className="st-topbar__right">
            <a
              className="st-topbar__contact"
              href={`mailto:${contactDetails.email}`}
            >
              <Mail size={15} aria-hidden="true" />
              {contactDetails.email}
            </a>
            <a className="st-topbar__contact" href={contactDetails.whatsapp}>
              <Phone size={15} aria-hidden="true" />
              {contactDetails.phoneLabel}
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <header className="st-header" data-scrolled={scrolled}>
        <div className="st-header__bar">
          <Link href="/" className="st-header__logo" aria-label={t("footer.home")}>
            <Image
              src="/assets/images/logo/logo.png"
              alt={t("footer.logoAlt")}
              width={789}
              height={316}
              priority
            />
          </Link>

          <nav className="st-nav" aria-label={t("nav.main")} ref={navRef}>
            <ul className="st-nav__list">
              <li className="st-nav__item">
                <button
                  type="button"
                  className="st-nav__link"
                  aria-expanded={openMenu === "destinations"}
                  aria-controls="st-menu-destinations"
                  onClick={() => toggle("destinations")}
                >
                  {t("nav.destinations")}
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                {openMenu === "destinations" && (
                  <ul className="st-menu" id="st-menu-destinations">
                    {destinationLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          {link.label}
                          {link.hint && <small>{link.hint}</small>}
                        </Link>
                      </li>
                    ))}
                    <li className="st-menu__divider" role="presentation" />
                    <li>
                      <Link href="/destination">
                        {t("nav.allDestinations")}
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
              <li className="st-nav__item">
                <button
                  type="button"
                  className="st-nav__link"
                  aria-expanded={openMenu === "tours"}
                  aria-controls="st-menu-tours"
                  onClick={() => toggle("tours")}
                >
                  {t("nav.tours")}
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                {openMenu === "tours" && (
                  <ul className="st-menu" id="st-menu-tours">
                    {tourLinks.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href as any}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              <li className="st-nav__item">
                <Link
                  href="/inspirations"
                  className="st-nav__link"
                  aria-current={
                    pathname.startsWith("/inspirations") ? "page" : undefined
                  }
                >
                  {t("nav.inspiration")}
                </Link>
              </li>
              <li className="st-nav__item">
                <button
                  type="button"
                  className="st-nav__link"
                  aria-expanded={openMenu === "about"}
                  aria-controls="st-menu-about"
                  onClick={() => toggle("about")}
                >
                  {t("nav.about")}
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                {openMenu === "about" && (
                  <ul className="st-menu" id="st-menu-about">
                    {aboutLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              <li className="st-nav__item">
                <Link
                  href="/blog"
                  className="st-nav__link"
                  aria-current={pathname.startsWith("/blog") ? "page" : undefined}
                >
                  {t("nav.blog")}
                </Link>
              </li>
              <li className="st-nav__item">
                <Link
                  href="/contact"
                  className="st-nav__link"
                  aria-current={pathname === "/contact" ? "page" : undefined}
                >
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="st-header__actions">
            <Link href="/demande-devis" className="st-btn st-btn--primary">
              {t("nav.quote")}
            </Link>
            <button
              type="button"
              className="st-burger"
              aria-expanded={drawerOpen}
              aria-controls="st-drawer"
              aria-label={drawerOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              onClick={() => setDrawerOpen((open) => !open)}
            >
              {drawerOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="st-drawer" id="st-drawer">
          <nav aria-label={t("nav.main")}>
            <ul>
              <li className="st-drawer__group">
                <details open>
                  <summary>
                    {t("nav.destinations")}
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <ul>
                    {destinationLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/destination">
                        {t("nav.allDestinations")}
                      </Link>
                    </li>
                  </ul>
                </details>
              </li>
              <li className="st-drawer__group">
                <details>
                  <summary>
                    {t("nav.tours")}
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <ul>
                    {tourLinks.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href as any}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
              <li className="st-drawer__group">
                <details>
                  <summary>
                    {t("nav.about")}
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <ul>
                    {aboutLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
              <li className="st-drawer__group">
                <Link href="/inspirations">{t("nav.inspiration")}</Link>
              </li>
              <li className="st-drawer__group">
                <Link href="/blog">{t("nav.blog")}</Link>
              </li>
              <li className="st-drawer__group">
                <Link href="/contact">{t("nav.contact")}</Link>
              </li>
            </ul>
          </nav>
          <div className="st-drawer__cta">
            <Link href="/demande-devis" className="st-btn st-btn--primary">
              {t("nav.quote")}
            </Link>
          </div>
          <p className="st-drawer__contact">
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            <br />
            <a href={contactDetails.whatsapp}>
              WhatsApp {contactDetails.phoneLabel}
            </a>
          </p>
        </div>
      )}
    </>
  );
}
