import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import {
  getFormatter,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { ArrowLeft, ArrowRight, Clock, Languages, MapPin } from "lucide-react";

import { client } from "@/sanity/lib/client";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import Footer1 from "@/components/layout/Footer1";
import AuthorStack from "@/components/layout/AuthorStack";
import PortableBody from "@/components/layout/PortableBody";
import PostCard from "@/components/layout/PostCard";
import PostCover from "@/components/layout/PostCover";
import TagList from "@/components/layout/TagList";
import { postBySlugQuery, postParamsQuery } from "@/sanity/lib/queries";
import type { PostData } from "@/sanity/lib/types";

const options = { next: { revalidate: 30 } };

const load = (locale: string, slug: string) =>
  client.fetch<PostData | null>(postBySlugQuery, { locale, slug }, options);

export async function generateStaticParams() {
  return client.fetch<{ slug: string; locale: string }[]>(postParamsQuery);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await load(locale, slug);
  if (!post) return {};

  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.excerpt;
  // hreflang: every translated version, including the current one
  const languages = Object.fromEntries(
    [{ slug: post.slug, language: locale }, ...(post.translations ?? [])].map(
      (x) => [x.language, `/${x.language}/blog/${x.slug}`],
    ),
  );

  return {
    title: `${title} | Suntrail Tours & Safaris`,
    description,
    authors: post.authors?.map((a) => ({ name: a.name })),
    alternates: { canonical: `/${locale}/blog/${post.slug}`, languages },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      authors: post.authors?.map((a) => a.name),
      tags: post.tags?.map((x) => x.title),
      locale,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const post = await load(locale, slug);
  if (!post) notFound();

  const t = await getTranslations("Blog");
  const format = await getFormatter();

  const otherLocale = locale === "fr" ? "en" : "fr";
  const alternate = post.translations?.find((x) => x.language === otherLocale);
  const names = post.authors?.length
    ? format.list(
        post.authors.map((a) => a.name),
        { type: "conjunction" },
      )
    : t("author");

  return (
    <>
      <article>
        {/* Hero (same look as the blog list) */}
        <section className="relative isolate -mx-8 overflow-hidden bg-[#2f6e62] px-6 pb-16 pt-24 md:pb-20 md:pt-32">
          <div className="container-x relative z-10">
            <div className="px-6 py-20 sm:px-12 md:py-32">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 text-md">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 !text-white/90 underline-offset-4 hover:underline"
                >
                  <ArrowLeft className="h-6 w-6" /> {t("back")}
                </Link>
                {/* No translation yet? The link goes to the blog list in the other language */}
                {/* <Link
                  href={alternate ? `/blog/${alternate.slug}` : "/blog"}
                  locale={otherLocale}
                  hrefLang={otherLocale}
                  className="inline-flex items-center gap-2 !text-white/90 underline-offset-4 hover:underline"
                >
                  <Languages className="h-6 w-6" />
                  {alternate ? t("otherLanguage") : t("otherLanguageBlog")}
                </Link> */}
              </div>

              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] !text-amber-400/95">
                {post.category.title}
              </p>
              <h1 className="!mb-4 max-w-5xl !leading-[1.01] !text-white">
                {post.title}
              </h1>
              <p className="mb-0 max-w-3xl text-lg leading-relaxed !text-white/90">
                {post.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-start gap-x-6 gap-y-4 !text-white">
                <div className="flex min-w-0 flex-nowrap items-start gap-3">
                  {!!post.authors?.length && (
                    <AuthorStack
                      authors={post.authors}
                      ring="ring-[#2f6e62]"
                      size="lg"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="flex h-10 items-center truncate whitespace-nowrap text-sm !text-white/70 font-medium">
                      {names}
                    </p>
                  </div>
                </div>
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs !text-white/80">
                  <span className="inline-flex items-center justify-center gap-1">
                    <Clock className="h-5 w-5 !text-white" />
                    {t("readingTime", {
                      count: Math.max(1, post.readingMinutes),
                    })}
                  </span>
                  {post.destination && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-5 w-5 !text-white" />{" "}
                      {post.destination}
                    </span>
                  )}
                </p>
              </div>
              <p className="mt-3 text-md !text-white/70">
                {format
                  .dateTime(new Date(post.publishedAt), {
                    month: "long",
                    year: "numeric",
                  })
                  .replace(/^\p{L}/u, (month) => month.toLocaleUpperCase())}
              </p>
            </div>
          </div>
        </section>

        {/* Cover */}
        <section className="container px-4 py-8 sm:px-6">
          <div className="overflow-hidden rounded-[2rem] border border-stone-200 max-w-7xl mx-auto">
            <PostCover post={post} priority className="aspect-[21/9] w-full" />
          </div>
        </section>

        {/* Body */}
        <section className="container !max-w-6xl mx-auto py-12 text-lg leading-8 text-stone-700">
          <div className="mx-auto max-w-7xl py-12 text-lg leading-8 text-stone-700">
            <PortableBody value={post.body} />
            <TagList tags={post.tags} />
          </div>
        </section>
      </article>

      {/* Call to action */}
      <section className="container py-16">
        <div className="rounded-[2rem] bg-emerald-950 p-8 sm:p-12 max-w-7xl mx-auto text-center">
          <h2 className="font-serif text-3xl leading-tight tracking-tight !text-amber-50">
            {t("ctaTitle")}
          </h2>
          <p className="mt-3 !text-amber-50/75">{t("ctaText")}</p>
          <Link
            href="/contact"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-amber-400/95 px-6 text-md font-semibold text-amber-50/90 transition hover:bg-amber-300"
          >
            {t("ctaButton")} <ArrowRight className="h-6 w-6" />
          </Link>
        </div>
      </section>

      {/* Related posts */}
      {!!post.related?.length && (
        <section className="py-16">
          <div className="container-x">
            <h2 className="mb-6 font-serif text-2xl tracking-tight text-stone-900">
              {t("related")}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {post.related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer1 />
    </>
  );
}
