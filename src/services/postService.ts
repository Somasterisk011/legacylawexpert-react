import WORDPRESS_API from "../api/wordpress";

export const getPosts = async (page = 1, perPage = 9) => {
  const response = await fetch(
    `${WORDPRESS_API}/posts?_embed&page=${page}&per_page=${perPage}`,
  );

  if (!response.ok) {
    throw new Error("Unable to fetch posts.");
  }

  return {
    posts: await response.json(),
    totalPages: Number(response.headers.get("X-WP-TotalPages")),
  };
};
