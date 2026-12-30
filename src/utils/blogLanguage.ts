import type { Language } from "../locales/multiLang";
import type { BlogPost } from "../types/wordpress";

export const getBlogByLanguage = (
  posts: BlogPost[],
  slug: string,
  language: Language,
) => {
  const translated = posts.find(
    (post) => post.slug === slug && post.language === language,
  );

  if (translated) return translated;

  return posts.find((post) => post.slug === slug && post.language === "en");
};
