import WORDPRESS_API from "../api/wordpress";
import type { WordPressPost } from "../types/wordpress";

export const getLatestPosts = async (limit = 5): Promise<WordPressPost[]> => {
  const response = await fetch(
    `${WORDPRESS_API}/posts?_embed&per_page=${limit}&orderby=date&order=desc`,
  );

  if (!response.ok) {
    throw new Error("Unable to fetch latest posts.");
  }

  return await response.json();
};

export const searchPosts = async (query: string): Promise<WordPressPost[]> => {
  if (!query.trim()) return [];

  const response = await fetch(
    `${WORDPRESS_API}/posts?_embed&search=${encodeURIComponent(query)}&per_page=8`,
  );

  if (!response.ok) {
    throw new Error("Unable to search posts.");
  }

  return await response.json();
};
