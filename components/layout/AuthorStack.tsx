import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { urlFor } from "@/sanity/lib/image";
import type { Author } from "@/sanity/lib/types";

// Overlapping author photos. `ring` = Tailwind ring colour matching the background behind them.
export default function AuthorStack({
  authors,
  ring = "ring-white",
  size = "default",
}: {
  authors: Author[];
  ring?: string;
  size?: "default" | "sm" | "lg";
}) {
  const rowHeight = size === "lg" ? "h-10" : size === "sm" ? "h-6" : "h-8";

  return (
    <div className={`flex ${rowHeight} shrink-0 items-center -space-x-2`} aria-hidden="true">
      {authors.slice(0, 3).map((a) => (
        <span key={a.slug} className={`flex items-center rounded-full ring-2 ${ring}`}>
          <Avatar size={size}>
            {a.image?.asset && (
              <AvatarImage
                src={urlFor(a.image).width(96).height(96).fit("crop").auto("format").url()}
                alt={a.name}
              />
            )}
            <AvatarFallback>{a.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </span>
      ))}
    </div>
  );
}
