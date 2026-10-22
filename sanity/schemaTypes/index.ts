import { type SchemaTypeDefinition } from "sanity";
import { author } from "./author";
import { post } from "./post";
import { category } from "./category";
import { tag } from "./tag";
import { blockContent } from "./blockContent";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [author, post, category, tag, blockContent],
};
