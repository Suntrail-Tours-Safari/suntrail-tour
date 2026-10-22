import { groq } from "next-sanity";

const card = groq`
  "slug": slug.current,
  title,
  excerpt,
  publishedAt,
  destination,
  "readingMinutes": coalesce(readingMinutes, round(length(pt::text(body)) / 1000)),
  "category": category->{"slug": slug.current, color, "title": coalesce(title[$locale], title.fr)},
  "tags": tags[]->{"slug": slug.current, "title": coalesce(title[$locale], title.fr)},
  mainImage{asset, hotspot, crop, "alt": coalesce(alt, "")}
`;

const authors = groq`"authors": authors[]->{name, "slug": slug.current, image{asset, hotspot, crop}}`;

export const allPostsQuery = groq`
  *[_type == "post" && coalesce(language, "fr") == $locale && defined(slug.current) && publishedAt <= now()]
  | order(publishedAt desc){${card}}
`;

// Page liste : le plus récent (index 0) est mis en avant, les autres vont dans la grille.
// La recherche et le filtre par catégorie s'appliquent côté serveur sur ces résultats.
export const blogListQuery = groq`
  *[_type == "post" && coalesce(language, "fr") == $locale && defined(slug.current) && publishedAt <= now()]
  | order(publishedAt desc)[0...60]{${card}, ${authors}}
`;

export const postBySlugQuery = groq`
  *[_type == "post" && coalesce(language, "fr") == $locale && slug.current == $slug && publishedAt <= now()][0]{
    ${card},
    ${authors},
    language,
    body,
    seoTitle,
    seoDescription,
    "translations": *[_type == "translation.metadata" && references(^._id)][0]
      .translations[].value->{"slug": slug.current, language}[defined(slug) && publishedAt <= now()],
    "related": select(
      count(relatedPosts) > 0 => relatedPosts[]->{${card}, ${authors}},
      *[_type == "post" && language == ^.language && slug.current != ^.slug.current && publishedAt <= now()]
        | order(publishedAt desc)[0...2]{${card}, ${authors}}
    )
  }
`;

export const postParamsQuery = groq`
  *[_type == "post" && defined(slug.current) && publishedAt <= now()]{"slug": slug.current, "locale": coalesce(language, "fr")}
`;

// Catégories qui ont au moins un article publié dans la langue courante
export const blogCategoriesQuery = groq`
  *[_type == "category" && count(*[_type == "post" && coalesce(language, "fr") == $locale && references(^._id) && publishedAt <= now()]) > 0]
  | order(coalesce(title[$locale], title.fr) asc){
    "slug": slug.current,
    "title": coalesce(title[$locale], title.fr)
  }
`;
