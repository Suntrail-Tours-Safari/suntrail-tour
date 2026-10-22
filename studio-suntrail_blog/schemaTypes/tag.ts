import { defineField, defineType } from "sanity";
import { TagsIcon } from "@sanity/icons";

export const tag = defineType({
  name: "tag",
  title: "Tag",
  type: "document",
  icon: TagsIcon,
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
          validation: (rule) => rule.required().max(30),
        }),
        defineField({
          name: "en",
          title: "English",
          type: "string",
          validation: (rule) => rule.required().max(30),
        }),
      ],
    }),
    defineField({
      name: "slug",
      title: "Slug",
      description:
        "Identique dans les deux langues, utilisé dans le filtre (?tag=...).",
      type: "slug",
      options: { source: "title.fr", maxLength: 40 },
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      title: "Titre (A-Z)",
      name: "titleAsc",
      by: [{ field: "title.fr", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title.fr", subtitle: "title.en" } },
});
