export const inspirationSlugs = {
  "escapade-a-deux": { fr: "escapade-a-deux", en: "couples-getaway" },
  "safari-en-famille": { fr: "en-famille", en: "family-safari" },
  "voyage-de-luxe": { fr: "voyage-de-luxe", en: "luxury-travel" },
  "voyage-de-noces": { fr: "voyage-de-noces", en: "safari-honeymoon" },
  "safari-photo-ornitho": {
    fr: "safari-photo-ornitho",
    en: "photography-birding-safari",
  },
  safari: { fr: "safari", en: "safari" },
} as const;

export type InspirationId = keyof typeof inspirationSlugs;
export type SiteLocale = "fr" | "en";

export function getInspirationSlug(id: string, locale: SiteLocale) {
  const slugs = inspirationSlugs[id as InspirationId];
  return slugs ? slugs[locale] : id;
}

export function getInspirationIdFromSlug(slug: string): InspirationId | undefined {
  return (Object.keys(inspirationSlugs) as InspirationId[]).find(
    (id) =>
      inspirationSlugs[id].fr === slug ||
      inspirationSlugs[id].en === slug ||
      id === slug,
  );
}
