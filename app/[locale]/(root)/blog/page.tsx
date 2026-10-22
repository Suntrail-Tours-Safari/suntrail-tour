import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import {
  getFormatter,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { ArrowRight, Clock, MapPin, Sparkles } from "lucide-react";

import { client } from "@/sanity/lib/client";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import Footer1 from "@/components/layout/Footer1";
import AuthorStack from "@/components/layout/AuthorStack";
import BlogFilters, {
  type FilterCategory,
} from "@/components/layout/BlogFilters";
import PostCard from "@/components/layout/PostCard";
import PostCover from "@/components/layout/PostCover";
import { blogCategoriesQuery, blogListQuery } from "@/sanity/lib/queries";
import type { Author, PostListItem } from "@/sanity/lib/types";

const options = { next: { revalidate: 30 } };

type SearchParams = Promise<{
  q?: string | string[];
  categorie?: string | string[];
}>;
const one = (v?: string | string[]) =>
  (Array.isArray(v) ? v[0] : v)?.trim() ?? "";

// Accent- and case-insensitive matching ("ete" finds "Été")
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
const haystack = (p: PostListItem) =>
  norm(
    [
      p.title,
      p.excerpt,
      p.destination,
      p.category.title,
      ...(p.tags ?? []).map((x) => x.title),
      ...(p.authors ?? []).map((a) => a.name),
    ]
      .filter(Boolean)
      .join(" "),
  );

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}): Promise<Metadata> {
  const { locale } = await params;
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: "Blog" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { languages: { fr: "/fr/blog", en: "/en/blog" } },
    // Filtered views are not worth indexing
    ...(one(sp.q) || one(sp.categorie)
      ? { robots: { index: false, follow: true } }
      : {}),
  };
}

export default async function BlogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const sp = await searchParams;
  const q = one(sp.q);
  const categorie = one(sp.categorie);
  const filtering = Boolean(q || categorie);

  const t = await getTranslations("Blog");
  const format = await getFormatter();
  const [posts, categories] = await Promise.all([
    client.fetch<PostListItem[]>(blogListQuery, { locale }, options),
    client.fetch<FilterCategory[]>(blogCategoriesQuery, { locale }, options),
  ]);

  const terms = norm(q).split(/\s+/).filter(Boolean);
  const results = filtering
    ? posts.filter(
        (p) =>
          (!categorie || p.category.slug === categorie) &&
          terms.every((term) => haystack(p).includes(term)),
      )
    : [];

  // Not filtering: the most recent post (sorted by publishedAt) is featured
  const [featured, ...rest] = posts;
  const names = (a?: Author[]) =>
    a?.length
      ? format.list(
          a.map((x) => x.name),
          { type: "conjunction" },
        )
      : t("author");

  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate -mx-8 mb-12 overflow-hidden bg-[#2f6e62] px-6 py-24 md:py-32">
        <div className="container-x relative z-10">
          <div className=" px-6 py-24 md:py-32">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] !text-amber-400/95">
              {t("eyebrow")}
            </p>
            <h1 className="!mb-4 !text-white">{t("heroTitle")}</h1>
            <p className="mb-0 max-w-3xl text-lg leading-relaxed !text-white/90">
              {t("intro")}
            </p>
          </div>
        </div>
      </section>

      {/* Search + categories */}
      <section className="container-x pb-10">
        <BlogFilters
          categories={categories}
          labels={{
            search: t("searchLabel"),
            placeholder: t("searchPlaceholder"),
            clearSearch: t("clearSearch"),
            categories: t("filterLabel"),
            all: t("all"),
          }}
        />
      </section>

      {posts.length === 0 ? (
        <section className="container mx-auto pb-12">
          <p className="text-stone-600">{t("empty")}</p>
        </section>
      ) : filtering ? (
        /* Filtered / searched results */
        <section className="pb-12">
          <div className="container-x">
            <p aria-live="polite" className="mb-6 text-sm text-stone-600">
              {t("results", { count: results.length })}{" "}
              <Link
                href="/blog"
                className="underline underline-offset-4 hover:text-emerald-900"
              >
                {t("clearFilters")}
              </Link>
            </p>

            {results.length === 0 ? (
              <p className="py-10 text-stone-600">{t("noResults")}</p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {results.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Featured: the most recently published post */}
          <section className="container mx-auto py-8">
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative block min-h-[32rem] overflow-hidden rounded-[1.5rem] border border-stone-200 bg-emerald-950 sm:min-h-[36rem] sm:rounded-[2rem] md:rounded-[3rem] lg:min-h-[52rem]"
            >
              <div className="absolute inset-0">
                <PostCover
                  post={featured}
                  priority
                  fill
                  className="h-full w-full opacity-70 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-emerald-950/10" />
              </div>

              <div className="relative flex min-h-[32rem] flex-col justify-end p-5 sm:min-h-[36rem] sm:p-10 sm:pt-14 lg:min-h-[52rem] lg:p-14">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/95 px-3 py-1 text-md font-semibold uppercase tracking-wider text-emerald-950">
                    <Sparkles className="h-5 w-5" /> {t("featured")}
                  </span>
                  <span className="rounded-full border border-amber-50/30 px-3 py-1 text-md font-medium uppercase tracking-wider text-amber-50/90">
                    {featured.category.title}
                  </span>
                </div>

                <h2 className="mt-2 max-w-3xl font-serif text-3xl leading-[1.08] tracking-tight !text-amber-50 sm:mt-3 sm:text-4xl lg:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-4xl text-sm leading-relaxed !text-amber-50/75 sm:text-base">
                  {featured.excerpt}
                </p>

                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0 !text-amber-50">
                    <div className="flex h-8 min-w-0 items-center gap-3">
                      {!!featured.authors?.length && (
                        <AuthorStack
                          authors={featured.authors}
                          ring="ring-emerald-950"
                        />
                      )}
                      <p className="flex h-full min-w-0 items-center truncate whitespace-nowrap !text-white/80 text-sm font-medium">
                        {names(featured.authors)}
                      </p>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs !text-amber-50/70">
                      <span className="inline-flex items-center gap-2">
                        <Clock className="h-6 w-6" />
                        {t("readingTime", {
                          count: Math.max(1, featured.readingMinutes),
                        })}
                      </span>
                      {featured.destination && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-6 w-6" /> {featured.destination}
                        </span>
                      )}
                    </p>
                  </div>

                  <span className="inline-flex h-11 items-center gap-2 rounded-full !bg-amber-400 px-6 text-md font-semibold !text-emerald-950 transition group-hover:bg-amber-300">
                    {t("read")} <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </section>

          {/* Posts Cards */}
          {rest.length > 0 && (
            <section className="py-12">
              <div className="container-x">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {rest.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
      <Footer1 />
    </>
  );
}
