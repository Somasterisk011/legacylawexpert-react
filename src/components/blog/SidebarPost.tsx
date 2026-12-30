import { Link } from "react-router";
import type { WordPressPost } from "../../types/wordpress";

interface Props {
  post: WordPressPost;
}

const SidebarPost = ({ post }: Props) => {
  const image =
    post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    "/images/blog-placeholder.jpg";

  const title =
    new DOMParser().parseFromString(post.title.rendered, "text/html").body
      .textContent || "";

  const date = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="flex gap-4 border-b border-gray-200 pb-4 last:border-0 hover:opacity-80 transition"
    >
      <img
        src={image}
        alt={title}
        className="h-20 w-20 rounded-lg object-cover shrink-0"
        loading="lazy"
      />

      <div className="flex flex-col justify-between">
        <h4 className="line-clamp-2 text-sm font-semibold leading-6 dark:text-white">
          {title}
        </h4>

        <span className="text-xs text-gray-500">{date}</span>
      </div>
    </Link>
  );
};

export default SidebarPost;
