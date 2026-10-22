import { Clock, MapPin } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { ComponentProps } from "react";
import AuthorStack from "./AuthorStack";
import PostCover from "./PostCover";
import type { PostCardData } from "@/sanity/lib/types";

// Same card as the blog list grid (used for "related posts")
export default async function PostCard({ post }: { post: PostCardData }) {
  const t = await getTranslations("Blog");
  const format = await getFormatter();
  const authors = (
    post as PostCardData & {
      authors?: ComponentProps<typeof AuthorStack>["authors"];
    }
  ).authors;
  const names = authors?.length
    ? format.list(
        authors.map((a) => a.name),
        { type: "conjunction" },
      )
    : t("author");
  const publicationDate = format
    .dateTime(new Date(post.publishedAt), {
      month: "short",
      year: "numeric",
    })
    .replace(/^\p{L}/u, (month) => month.toLocaleUpperCase());

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-emerald-950/5"
    >
      <div className="relative block aspect-[16/10] overflow-hidden">
        <PostCover
          post={post}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-stone-950/70 px-3 py-1 text-base font-medium uppercase tracking-wider text-amber-50 backdrop-blur-sm">
          {post.category.title}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-x-3 text-md text-stone-500">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            {/* {post.destination && (
              <>
                <MapPin className="h-5 w-5 text-emerald-700" />
                <span>{post.destination}</span>
                <span className="text-stone-300">•</span>
              </>
            )} */}
            <Clock className="h-5 w-5" />
            <span>
              {t("readingTime", { count: Math.max(1, post.readingMinutes) })}
            </span>
          </div>
          <time
            dateTime={post.publishedAt}
            className="shrink-0 whitespace-nowrap text-md text-stone-400"
          >
            {publicationDate}
          </time>
        </div>

        <h3 className="font-serif text-xl !leading-[1.05] tracking-tight text-stone-900 transition-colors group-hover:text-emerald-900">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600">
          {post.excerpt}
        </p>

        {!!post.tags?.length && (
          <div className="mt-3 flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag.slug}
                className="rounded-full bg-emerald-50 px-3 py-1 text-base font-medium text-emerald-800"
              >
                {tag.title}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-start gap-2 border-t border-stone-100 pt-4">
          {!!authors?.length && (
            <AuthorStack authors={authors} ring="ring-white" />
          )}
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2 leading-tight">
            <p className="min-w-0 truncate whitespace-nowrap text-xs font-medium text-stone-800">
              {names}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
