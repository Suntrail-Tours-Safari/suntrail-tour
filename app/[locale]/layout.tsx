import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import ChunkLoadRecovery from "@/components/layout/ChunkLoadRecovery";
import LegacyBackgrounds from "@/components/layout/LegacyBackgrounds";
import LegacyScripts from "@/components/layout/LegacyScripts";
import LegacyFaqAccordions from "@/components/layout/LegacyFaqAccordions";
import PageChrome from "@/components/layout/PageChrome";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import LocaleDocumentLang from "@/components/layout/LocaleDocumentLang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === "en";
  const title = isEnglish
    ? "Namibia Safaris & Tailor-Made Tours | Suntrail Tours & Safaris"
    : "Safari en Namibie avec guide francophone | Suntrail Tours & Safaris";
  const description = isEnglish
    ? "A local travel agency based in Windhoek, creating tailor-made journeys in Namibia, Botswana and Southern Africa with expert local guides."
    : "Agence locale basée à Windhoek. Voyages sur mesure en Namibie, au Botswana et aux chutes Victoria, avec guides francophones et conseillers qui vous répondent en français.";

  return {
  metadataBase: new URL("https://www.suntrailtours.com"),
  title,
  description,
  keywords: [
    "safari Namibie",
    "voyage Botswana",
    "circuit Rwanda",
    "gorilles Rwanda",
    "chutes Victoria Zimbabwe",
    "delta Okavango",
    "safari Zambie",
    "voyage Mozambique",
    "agence de voyage Afrique australe",
    "tour operator Namibie",
    "Suntrail Tours",
  ],
  authors: [{ name: "Suntrail Tours & Safaris" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `https://www.suntrailtours.com/${locale}/`,
  },
  openGraph: {
    type: "website",
    title,
    description,
    url: `https://www.suntrailtours.com/${locale}/`,
    images: ["/assets/images/banner/leopard.webp"],
    locale: isEnglish ? "en_US" : "fr_FR",
    siteName: "Suntrail Tours & Safaris",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/images/banner/leopard.webp"],
  },
  other: {
    "geo.region": "NA",
    "geo.placename": isEnglish ? "Windhoek, Namibia" : "Windhoek, Namibie",
  },
  };
}

const travelAgencySchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Suntrail Tours & Safaris",
  description:
    "Agence spécialisée dans les voyages privés sur mesure en Afrique australe : Namibie, Botswana, Mozambique, Rwanda, Zimbabwe et Zambie.",
  url: "https://www.suntrailtours.com/fr/",
  logo: "/assets/images/logo/suntrail_logo.png",
  telephone: "+264813266654",
  address: {
    "@type": "PostalAddress",
    addressCountry: "NA",
    addressLocality: "Windhoek",
  },
  areaServed: [
    "Namibie",
    "Botswana",
    "Mozambique",
    "Rwanda",
    "Zimbabwe",
    "Zambie",
  ],
  sameAs: [
    "https://www.facebook.com/suntrailtours",
    "https://www.linkedin.com/company/suntrailtours",
    "https://www.youtube.com/@suntrailtours",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "5",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <>
      <LocaleDocumentLang locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(travelAgencySchema),
        }}
      />
      <NextIntlClientProvider>
        <ChunkLoadRecovery />
        <LegacyFaqAccordions />
        <Header />
        {children}
        <LegacyBackgrounds />
        <PageChrome />
        <LegacyScripts />
      </NextIntlClientProvider>
    </>
  );
}
