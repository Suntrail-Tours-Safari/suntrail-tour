import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",

  localePrefix: "always",
  localeDetection: false,

  pathnames: {
    "/": "/",
    "#": "#",
    "/blog": {
      fr: "/blog",
      en: "/blog",
    },
    "/blog/[slug]": {
      fr: "/blog/[slug]",
      en: "/blog/[slug]",
    },
    "/contact": {
      fr: "/contact",
      en: "/contact",
    },
    "/circuits": {
      fr: "/circuits",
      en: "/tours",
    },
    "/circuits/[id]": {
      fr: "/circuits/[id]",
      en: "/tours/[id]",
    },
    "/demande-devis": {
      fr: "/demande-devis",
      en: "/request-a-quote",
    },
    "/engagements/a-propos": {
      fr: "/engagements/a-propos",
      en: "/about",
    },
    "/engagements/notre-agence": {
      fr: "/engagements/notre-agence",
      en: "/our-agency",
    },
    "/engagements/notre-equipe": {
      fr: "/engagements/notre-equipe",
      en: "/our-team",
    },
    "/destination/namibie": {
      fr: "/destination/namibie",
      en: "/destination/namibia",
    },
    "/destination/namibie/[site]": {
      fr: "/destination/namibie/[site]",
      en: "/destination/namibia/[site]",
    },
    "/destination/ouganda": {
      fr: "/destination/ouganda",
      en: "/destination/uganda",
    },
    "/destination/zambie": {
      fr: "/destination/zambie",
      en: "/destination/zambia",
    },
  },
});

export const { Link, redirect, usePathname, useRouter } = createNavigation(
  routing as any,
);
