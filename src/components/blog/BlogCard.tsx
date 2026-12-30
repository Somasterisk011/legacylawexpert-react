import { Link } from "react-router";
import type { WordPressPost } from "../../types/wordpress";

interface Props {
  post: WordPressPost;
}

const BlogCard = ({ post }: Props) => {
  // Featured Image
  const image =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    "/images/placeholder.webp";

  // Image Alt
  const alt =
    post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text || post.title.rendered;

  // Clean Title
  const title = post.title.rendered.replace(/<[^>]*>/g, "");

  // Clean Excerpt
  const excerpt = post.excerpt.rendered
    .replace(/<[^>]*>/g, "")
    .replace("[...]", "")
    .trim();

  // Format Date
  const date = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-xl bg-white dark:bg-neutral-900 dark:text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="space-y-3 p-5">
        <p className="text-sm text-body-subtle">{date}</p>

        <h3 className="line-clamp-2 text-lg sm:text-xl lg:text-2xl font-semibold text-fg-brand transition group-hover:underline">
          {title}
        </h3>

        <p className="line-clamp-3 text-body leading-7">{excerpt}</p>

        <div className="pt-2">
          <span className="inline-flex items-center gap-2 font-medium text-primary transition-all group-hover:gap-3">
            Read More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
