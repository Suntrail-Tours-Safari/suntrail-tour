import { pageChromeHtml } from "@/lib/homepage-html";
import { translateHomepageMarkup } from "@/lib/homepage-translations";
import { getLocale } from "next-intl/server";

export default async function PageChrome() {
  const locale = await getLocale();
  const html = translateHomepageMarkup(pageChromeHtml, locale);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
