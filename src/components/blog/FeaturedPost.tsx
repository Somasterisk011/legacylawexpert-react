import { Link } from "react-router";
import type { WordPressPost } from "../../types/wordpress";

interface Props {
  post: WordPressPost;
}

const FeaturedPost = ({ post }: Props) => {
  // Featured Image
  const image =
    post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    "/images/placeholder.webp";

  // Image Alt
  const alt =
    post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text || post.title.rendered;

  // Remove HTML tags from title
  const title = post.title.rendered.replace(/<[^>]*>/g, "");

  // Remove HTML tags from excerpt
  const excerpt = post.excerpt.rendered
    .replace(/<[^>]*>/g, "")
    .replace("[...]", "")
    .trim();

  // Format Date
  const date = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="block group hover:no-underline focus:no-underline"
    >
      <article className="mb-10 grid gap-6 lg:grid-cols-12 items-start dark:text-white">
        {/* Image */}
        <div className="lg:col-span-7 overflow-hidden rounded-xl shadow-2xl border border-on-hover brightness-100 group-hover:brightness-70 duration-300">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="w-full h-72 sm:h-96 object-cover rounded-xl transition duration-500"
          />
        </div>

        {/* Content */}
        <div className="lg:col-span-5 space-y-4">
          <p className="text-sm text-body-subtle">{date}</p>

          <h2 className="text-2xl md:text-3xl font-bold leading-tight text-fg-brand group-hover:underline transition">
            {title}
          </h2>

          <p className="text-lg leading-7 line-clamp-5">{excerpt}</p>

          <div className="pt-2">
            <span className="inline-flex items-center font-semibold group-hover:gap-3 transition-all gap-2 text-lg">
              Read Article
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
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
      </article>
    </Link>
  );
};

export default FeaturedPost;
