import "server-only";
import { createClient } from "next-sanity";

// Server only. SANITY_WRITE_TOKEN needs the "Editor" role and must NOT be a NEXT_PUBLIC_ variable.
export const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2025-01-01",
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
  perspective: "raw", // include drafts
});
