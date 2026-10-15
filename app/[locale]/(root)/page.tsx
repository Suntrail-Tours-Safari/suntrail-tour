import Script from "next/script";
import Footer from "@/components/layout/Footer";
import { getHomepageHtml } from "@/lib/homepage-circuits";
import { getLocale } from "next-intl/server";

export default async function Home() {
  const locale = await getLocale();

  return (
    <>
      <main dangerouslySetInnerHTML={{ __html: getHomepageHtml(locale) }} />
      <Footer />
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
    </>
  );
}
