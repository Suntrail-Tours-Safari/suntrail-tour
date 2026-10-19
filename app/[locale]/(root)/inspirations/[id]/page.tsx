import Footer1 from "@/components/layout/Footer1";
import { inspirations } from "@/lib/constants";
import { Link } from "@/i18n/navigation";
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import {
  getInspirationIdFromSlug,
  getInspirationSlug,
  type SiteLocale,
} from "@/lib/inspiration-slugs";

type DetailCopy = {
  eyebrow: string;
  title: string;
  heroText: string;
  introTitle: string;
  introText: string;
  focusTitle: string;
  focus: string[];
  tipsTitle: string;
  tips: string[];
};

type PageProps = { params: Promise<{ id: string }> };

async function getCopy(id: string) {
  const t = await getTranslations("Inspirations");
  const pages = t.raw("detailPages") as Record<string, DetailCopy>;
  const canonicalId = getInspirationIdFromSlug(id);
  const inspiration = inspirations.find((item) => item.id === canonicalId);
  const copy = canonicalId ? pages[canonicalId] : undefined;

  if (!copy || !inspiration) notFound();
  return { t, copy, inspiration };
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const { copy, t } = await getCopy(id);
  return {
    title: `${copy.title} | ${t("metaTitle")}`,
    description: copy.heroText,
  };
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const { t, copy, inspiration } = await getCopy(id);
  const locale = (await getLocale()) as SiteLocale;
  const localizedSlug = getInspirationSlug(inspiration.id, locale);
  if (id !== localizedSlug)
    redirect(`/${locale}/inspirations/${localizedSlug}`);

  return (
    <>
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src={inspiration.heroImage}
          alt={copy.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          <p className="mb-5 flex items-center gap-3 font-serif italic text-[#C28A35] before:h-px before:w-7 before:bg-[#C28A35]">
            {copy.eyebrow}
          </p>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            {copy.heroText}
          </p>
        </div>
      </section>

      <section className="bg-[#FBF9F4] py-24 md:py-28">
        <div className="container-x grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="space-y-5 md:col-span-7">
            <span className="font-display text-2xl text-[#BA6827]">
              {copy.eyebrow}
            </span>
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              {copy.introTitle}
            </h2>
            <p className="leading-8 text-muted-foreground">{copy.introText}</p>
          </div>
          <div className="border-l-4 border-[#2F4A3A] bg-[#F2F6F0] px-8 py-10 text-lg italic leading-8 text-muted-foreground/80 md:col-span-5">
            {copy.heroText}
          </div>
        </div>
      </section>

      <section className="bg-[#EFEAE0] py-24 md:py-28">
        <div className="container-x">
          <h2 className="mb-10 font-display text-3xl font-bold md:text-5xl">
            {copy.focusTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {copy.focus.map((item, index) => (
              <article
                key={item}
                className="relative min-h-56 bg-white p-7 pt-14 shadow-sm"
              >
                <span className="absolute right-5 top-3 font-display text-5xl font-black text-[#BA6827]/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="relative leading-7 text-[#303832]">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBF9F4] py-24 md:py-28">
        <div className="container-x">
          <h2 className="mb-8 font-display text-3xl font-bold md:text-5xl">
            {copy.tipsTitle}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {copy.tips.map((tip) => (
              <li
                key={tip}
                className="border border-black/10 bg-white p-6 leading-7 text-[#303832]"
              >
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#2F6E62] py-20 text-white md:py-28">
        <div className="container-x grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.2fr)_auto]">
          <div className="max-w-4xl">
            <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
              {copy.title}
            </span>
            <h2 className="mb-6 font-display text-3xl text-white font-bold md:text-5xl">
              {t("detailCtaTitle")}
            </h2>
            <p className="text-xl leading-8 text-white">{t("detailCtaText")}</p>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <Link
              href="/demande-devis"
              className="rts-btn btn-primary uppercase"
            >
              {t("createTrip")}
            </Link>
            <Link
              href="/inspirations"
              className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white uppercase hover:border-[#BA6827] hover:bg-transparent"
            >
              {t("otherInspirations")}
            </Link>
          </div>
        </div>
      </section>
      <Footer1 />
    </>
  );
}
