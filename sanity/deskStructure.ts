import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("author").title("Auteurs"),
      S.documentTypeListItem("post").title("Articles"),
      S.documentTypeListItem("category").title("Catégories"),
      S.documentTypeListItem("tag").title("Tags"),
      S.documentTypeListItem("blockContent").title("Contenu des blocs"),
    ]);
