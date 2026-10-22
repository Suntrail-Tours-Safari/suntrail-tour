import Image from "next/image";
import DuneCover from "./DuneCover";
import { urlFor } from "@/sanity/lib/image";
import type { PostCardData } from "@/sanity/lib/types";

// Image Sanity si elle existe, sinon illustration de dunes de la catégorie.
// Pensez à autoriser cdn.sanity.io dans images.remotePatterns (next.config).
export default function PostCover({
  post,
  className = "",
  priority = false,
  fill = false,
}: {
  post: PostCardData;
  className?: string;
  priority?: boolean;
  fill?: boolean;
}) {
  if (post.mainImage?.asset) {
    return (
      <Image
        src={urlFor(post.mainImage)
          .width(1600)
          .height(900)
          .auto("format")
          .url()}
        alt={post.mainImage.alt}
        {...(fill ? { fill: true } : { width: 1600, height: 900 })}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }
  return <DuneCover color={post.category.color} className={className} />;
}
