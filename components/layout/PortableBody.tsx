import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "@/sanity/lib/client";

const imageBuilder = imageUrlBuilder(client);

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="my-5">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mb-3 mt-12 font-serif text-2xl leading-snug tracking-tight text-stone-900">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-2 mt-8 font-serif text-xl leading-snug tracking-tight text-stone-900">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-10 border-l-4 border-emerald-700 pl-5 font-serif text-xl italic leading-relaxed text-stone-800">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-5 list-disc space-y-2 pl-6 marker:text-emerald-700">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-5 list-decimal space-y-2 pl-6 marker:text-emerald-700">
        {children}
      </ol>
    ),
  },
  marks: {
    link: ({ value, children }) => (
      <a
        href={value?.href}
        className="text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
        {...(value?.blank
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => (
      <figure className="my-10">
        <Image
          src={imageBuilder.image(value).width(1200).auto("format").url()}
          alt={value.alt ?? ""}
          width={1200}
          height={800}
          className="h-auto w-full rounded-2xl"
        />
        {value.caption && (
          <figcaption className="mt-2 text-center text-sm text-stone-500">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
  },
};

export default function PortableBody({
  value,
}: {
  value: PortableTextBlock[];
}) {
  return <PortableText value={value} components={components} />;
}
