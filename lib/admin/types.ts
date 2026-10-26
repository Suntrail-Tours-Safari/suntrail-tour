export type PostStatus = "draft" | "published" | "changed" | "scheduled";

export interface AdminPost {
  id: string; // published id (without "drafts.")
  title: string;
  slug?: string;
  imageUrl?: string; // small thumbnail of the main image
  excerpt?: string;
  destination?: string;
  publishedAtLocal?: string; // value for the quick-edit date input
  language?: "fr" | "en";
  category?: string;
  authors: string[];
  status: PostStatus;
  hasDraft: boolean;
  hasPublished: boolean;
  updatedLabel: string;
  publishedLabel?: string;
  updatedAt: string;
}

export interface ActionResult {
  ok: boolean;
  message: string;
}
