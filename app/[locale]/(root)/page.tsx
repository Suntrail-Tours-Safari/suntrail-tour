import Script from "next/script";
import Footer from "@/components/layout/Footer";
import { getHomepageHtml } from "@/lib/homepage-circuits";

export default function Home() {
  return (
    <>
      <main dangerouslySetInnerHTML={{ __html: getHomepageHtml() }} />
      <Footer />
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
    </>
  );
}
