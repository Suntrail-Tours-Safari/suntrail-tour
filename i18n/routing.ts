import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",

  localePrefix: "always",

  pathnames: {
    "/": "/",
    "#": "#",
    "/blog": {
      fr: "/blog",
      en: "/blog",
    },
  },
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
