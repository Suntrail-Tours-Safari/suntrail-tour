import { footerHtml } from "@/lib/homepage-html";
import { translateHomepageMarkup } from "@/lib/homepage-translations";
import { getLocale } from "next-intl/server";

export default async function Footer() {
  const locale = await getLocale();
  const html = translateHomepageMarkup(footerHtml, locale).replace(
    "__SUNTRAIL_CURRENT_YEAR__",
    String(new Date().getFullYear()),
  );

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
