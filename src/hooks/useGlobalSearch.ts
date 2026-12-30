import { useEffect, useState } from "react";

import { searchPosts } from "../services/latestPostService";
import { searchIndex } from "../data/searchIndex";

import type { SearchResult } from "../types/search";
import type { WordPressPost } from "../types/wordpress";

export const useGlobalSearch = (query: string) => {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const search = async () => {
      setLoading(true);
      setError(null);

      try {
        const staticResults = searchIndex.filter((item) => {
          const searchText = query.toLowerCase();

          return (
            item.title.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText) ||
            item.keywords.some((keyword) =>
              keyword.toLowerCase().includes(searchText),
            )
          );
        });

        const posts = await searchPosts(query);
        const blogResults: SearchResult[] = posts.map(
          (post: WordPressPost) => ({
            id: post.id,

            title: post.title.rendered,

            description: post.excerpt?.rendered.replace(/<[^>]+>/g, "") ?? "",

            type: "blog",

            url: `/blog/${post.slug}`,

            keywords: [],

            image: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
          }),
        );
        setResults([...staticResults, ...blogResults]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Search failed.");
      } finally {
        setLoading(false);
      }
    };

    search();
  }, [query]);
  return {
    results,

    loading,

    error,
  };
};
