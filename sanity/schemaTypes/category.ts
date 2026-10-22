import { defineField, defineType } from "sanity";
import { TagIcon } from "@sanity/icons";

export const category = defineType({
  name: "category",
  title: "Catégorie",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "title",
      title: "Titre",
      type: "object",
      options: { columns: 2 },
      fields: [
        defineField({
          name: "fr",
          title: "Français",
          type: "string",
          validation: (r) => r.required().max(40),
        }),
        defineField({
          name: "en",
          title: "English",
          type: "string",
          validation: (r) => r.required().max(40),
        }),
      ],
    }),
    defineField({
      name: "slug",
      title: "Slug",
      description:
        "Identique dans les deux langues, utilisé dans le filtre (?categorie=...).",
      type: "slug",
      options: { source: "title.fr", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "color",
      title: "Palette de la couverture",
      description:
        "Utilisée pour l’illustration de dunes quand l’article n’a pas d’image.",
      type: "string",
      initialValue: "sable",
      options: {
        list: [
          { title: "Sable", value: "sable" },
          { title: "Dune rouge", value: "dune" },
          { title: "Acacia", value: "acacia" },
        ],
        layout: "radio",
      },
    }),
  ],
  preview: { select: { title: "title.fr", subtitle: "title.en" } },
});
