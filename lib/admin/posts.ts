import "server-only";
import { writeClient } from "./sanity-write";
import { isoToLocalInput } from "./time";
import type { AdminPost, PostStatus } from "./types";

interface RawPost {
  _id: string;
  _updatedAt: string;
  title?: string;
  language?: "fr" | "en";
  slug?: string;
  excerpt?: string;
  destination?: string;
  imageUrl?: string;
  publishedAt?: string;
  category?: string;
  authors?: (string | null)[];
}

const fmt = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Windhoek",
});

const QUERY = `*[_type == "post" && !(_id in path("versions.**"))]{
  _id, _updatedAt, title, language, "slug": slug.current, excerpt, destination, publishedAt,
  "imageUrl": mainImage.asset->url + "?w=112&h=80&fit=crop&auto=format",
  "category": category->title.fr,
  "authors": authors[]->name
}`;

export async function listAdminPosts(): Promise<AdminPost[]> {
  const docs = await writeClient.fetch<RawPost[]>(
    QUERY,
    {},
    { cache: "no-store" },
  );

  const groups = new Map<string, { draft?: RawPost; published?: RawPost }>();
  for (const d of docs) {
    const id = d._id.replace(/^drafts\./, "");
    const g = groups.get(id) ?? {};
    if (d._id.startsWith("drafts.")) g.draft = d;
    else g.published = d;
    groups.set(id, g);
  }

  return [...groups.entries()]
    .map(([id, { draft, published }]) => {
      const doc = (draft ?? published)!; // the draft shows the latest edits
      const scheduled =
        !!published?.publishedAt &&
        new Date(published.publishedAt) > new Date();
      const status: PostStatus = !published
        ? "draft"
        : draft
          ? "changed"
          : scheduled
            ? "scheduled"
            : "published";
      return {
        id,
        title: doc.title || "(sans titre)",
        slug: doc.slug,
        excerpt: doc.excerpt,
        destination: doc.destination,
        imageUrl: doc.imageUrl,
        publishedAtLocal: isoToLocalInput(doc.publishedAt),
        language: doc.language,
        category: doc.category,
        authors: (doc.authors ?? []).filter(Boolean) as string[],
        status,
        hasDraft: !!draft,
        hasPublished: !!published,
        updatedAt: doc._updatedAt,
        updatedLabel: fmt.format(new Date(doc._updatedAt)),
        publishedLabel: doc.publishedAt
          ? fmt.format(new Date(doc.publishedAt))
          : undefined,
      } satisfies AdminPost;
    })
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
}
