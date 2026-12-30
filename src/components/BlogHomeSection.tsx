import BlogCard from "./BlogHomeCard";
import { FaAnglesRight } from "react-icons/fa6";
import { Link } from "react-router";
import { useLatestPosts } from "../services/useLatestPosts";
import { formatBlogDate } from "../utils/formatBlogDate";
import { stripHtml } from "../utils/stripHtml";
import { truncate } from "../utils/truncate";
import BlogHomeCardSkeleton from "./blog/BlogHomeCardSkeleton";
const BlogHomeSection = () => {
  const { posts, loading, error } = useLatestPosts(4);

  return (
    <div className="py-10 px-10 bg-white dark:bg-gray-950">
      <Link
        to="/articles"
        className="w-full lg:mt-5 md:mt-3 mt-2 lg:text-lg text-base"
      >
        <span className="flex items-center justify-end gap-2 group">
          View All{" "}
          <FaAnglesRight className="duration-500 transition-opacity opacity-0 group-hover:opacity-100" />
        </span>
      </Link>
      <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 place-items-center">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <BlogHomeCardSkeleton key={i} />
          ))
        ) : error ? (
          <p>{error}</p>
        ) : (
          posts.map((post) => (
            <BlogCard
              key={post.id}
              title={post.title.rendered}
              desc={truncate(stripHtml(post.excerpt.rendered), 120)}
              image={
                post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? ""
              }
              link={`/blog/${post.slug}`}
              batch={formatBlogDate(post.date)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default BlogHomeSection;
