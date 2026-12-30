import { useEffect, useState } from "react";
import { getLatestPosts } from "../services/latestPostService";
import type { WordPressPost } from "../types/wordpress";

export const useLatestPosts = (limit = 5) => {
  const [posts, setPosts] = useState<WordPressPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadLatestPosts = async () => {
      try {
        const data = await getLatestPosts(limit);
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    loadLatestPosts();
  }, [limit]);

  return {
    posts,
    loading,
    error,
  };
};
