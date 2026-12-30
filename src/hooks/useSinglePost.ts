import { useEffect, useState } from "react";

import type { WordPressPost } from "../types/wordpress";
import { getSinglePost } from "../services/singlePostService";

export const useSinglePost = (slug: string) => {
  const [post, setPost] = useState<WordPressPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    const loadPost = async () => {
      setLoading(true);

      try {
        const data = await getSinglePost(slug);
        setPost(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [slug]);

  return {
    post,
    loading,
    error,
  };
};
