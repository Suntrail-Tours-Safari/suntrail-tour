import { defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons";

export const post = defineType({
  name: "post",
  title: "Article",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Contenu", default: true },
    { name: "meta", title: "Infos et SEO" },
  ],
  fields: [
    // Géré par le plugin document-internationalization (fr / en)
    defineField({
      name: "language",
      type: "string",
      readOnly: true,
      hidden: true,
      initialValue: "fr",
    }),
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      group: "content",
      validation: (r) => r.required().max(110),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      description: "Peut différer entre le français et l’anglais.",
      type: "slug",
      group: "content",
      options: {
        source: "title",
        maxLength: 96,
        // Unique par langue : FR et EN peuvent partager le même slug
        isUnique: async (slug, { document, getClient }) => {
          if (!slug) return true;
          const client = getClient({ apiVersion: "2025-01-01" });
          const id = (document?._id ?? "").replace(/^drafts\./, "");
          const taken = await client.fetch<boolean>(
            `count(*[_type == "post" && slug.current == $slug && coalesce(language, "") == $language && !(_id in [$id, "drafts." + $id])]) > 0`,
            {
              slug,
              // New documents may not have a language until the i18n plugin initializes them.
              language: (document?.language as string | undefined) ?? "",
              id,
            },
          );
          return !taken;
        },
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Résumé",
      description:
        "Affiché sur la liste du blog et utilisé comme description SEO par défaut.",
      type: "text",
      rows: 3,
      group: "content",
      validation: (r) => r.required().min(60).max(200),
    }),
    defineField({
      name: "mainImage",
      title: "Image principale",
      description:
        "Facultative : sans image, le site affiche l’illustration de dunes de la catégorie.",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Texte alternatif",
          type: "string",
          validation: (r) =>
            r.custom((value, ctx) =>
              (ctx.parent as { asset?: unknown })?.asset && !value
                ? "Ajoutez un texte alternatif."
                : true,
            ),
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Contenu de l’article",
      type: "blogContent",
      group: "content",
    }),
    defineField({
      name: "destination",
      title: "Destination",
      description:
        "Pays ou lieu principal, affiché sur les cartes (ex. Namibie, Botswana).",
      type: "string",
      group: "meta",
      validation: (r) => r.max(40),
    }),
    defineField({
      name: "category",
      title: "Catégorie",
      type: "reference",
      to: [{ type: "category" }],
      group: "meta",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "authors",
      title: "Auteurs",
      description: "Un ou plusieurs auteurs. Le premier est affiché en tête.",
      type: "array",
      group: "meta",
      of: [{ type: "reference", to: [{ type: "author" }] }],
      validation: (r) => r.required().min(1).max(4).unique(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      description: "Pays, thèmes, saisons… (3 à 6 tags conseillés).",
      type: "array",
      group: "meta",
      of: [{ type: "reference", to: [{ type: "tag" }] }],
      validation: (r) => r.max(8).unique(),
    }),
    defineField({
      name: "publishedAt",
      title: "Date de publication",
      description: "Une date future programme la publication.",
      type: "datetime",
      group: "meta",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "readingMinutes",
      title: "Temps de lecture (minutes)",
      description: "Laissez vide pour le calculer automatiquement.",
      type: "number",
      group: "meta",
      validation: (r) => r.min(1).max(60).integer(),
    }),
    defineField({
      name: "relatedPosts",
      title: "Articles liés",
      description:
        "Facultatif, dans la même langue. Sinon, les articles les plus récents sont affichés.",
      type: "array",
      group: "meta",
      of: [{ type: "reference", to: [{ type: "post" }] }],
      validation: (r) => r.max(3).unique(),
    }),
    defineField({
      name: "seoTitle",
      title: "Titre SEO",
      type: "string",
      group: "meta",
      validation: (r) => r.max(60),
    }),
    defineField({
      name: "seoDescription",
      title: "Description SEO",
      type: "text",
      rows: 2,
      group: "meta",
      validation: (r) => r.max(160),
    }),
  ],
  orderings: [
    {
      title: "Date de publication (récent d’abord)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      language: "language",
      date: "publishedAt",
      media: "mainImage",
    },
    prepare: ({ title, language, date, media }) => ({
      title,
      subtitle: [
        language?.toUpperCase(),
        date && new Date(date).toLocaleDateString("fr-FR"),
      ]
        .filter(Boolean)
        .join(" · "),
      media,
    }),
  },
});
