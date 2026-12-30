import WORDPRESS_API from "../api/wordpress";
import type { WordPressPost } from "../types/wordpress";

export const getSinglePost = async (slug: string): Promise<WordPressPost> => {
  const response = await fetch(`${WORDPRESS_API}/posts?slug=${slug}&_embed`);

  if (!response.ok) {
    throw new Error("Unable to fetch post.");
  }

  const data: WordPressPost[] = await response.json();

  if (!data.length) {
    throw new Error("Post not found.");
  }

  return data[0];
};
