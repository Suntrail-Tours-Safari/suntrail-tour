import { getTranslations } from "next-intl/server";
import type { Tag } from "@/sanity/lib/types";

export default async function TagList({ tags }: { tags?: Tag[] }) {
  if (!tags?.length) return null;
  const t = await getTranslations("Blog");

  return (
    <ul aria-label={t("tagsLabel")} className="mt-10 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag.slug}
          className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[0.68rem] font-medium text-emerald-800"
        >
          {tag.title}
        </li>
      ))}
    </ul>
  );
}
