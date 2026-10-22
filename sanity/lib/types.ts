import type { PortableTextBlock } from "@portabletext/types";

export type ColorKey = "sable" | "dune" | "acacia";

export interface SanityImageRef {
  asset?: { _ref: string };
  hotspot?: unknown;
  crop?: unknown;
}

export interface Tag {
  slug: string;
  title: string;
}

export interface Author {
  name: string;
  slug: string;
  role?: string;
  image?: SanityImageRef | null;
}

export interface PostCardData {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingMinutes: number;
  destination?: string;
  category: { slug: string; title: string; color: ColorKey };
  tags?: Tag[];
  mainImage?: (SanityImageRef & { alt: string }) | null;
}

export interface PostData extends PostCardData {
  language: "fr" | "en";
  body: PortableTextBlock[];
  authors?: Author[];
  seoTitle?: string;
  seoDescription?: string;
  translations?: { slug: string; language: "fr" | "en" }[];
  related: PostCardData[];
}

export interface PostListItem extends PostCardData {
  authors?: Author[];
}
