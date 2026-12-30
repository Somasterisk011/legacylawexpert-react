import { usePosts } from "../../hooks/usePosts";
import BlogGrid from "./BlogGrid";
import FeaturedSkeleton from "./FeaturedSkeleton";
import FeaturedPost from "./FeaturedPost";
import BlogCardSkeleton from "./BlogCardSkeleton";
import Pagination from "./Pagination";

const BlogSection = () => {
  const { posts, loading, currentPage, totalPages, nextPage, previousPage } =
    usePosts();

  return (
    <section className="md:py-10 md:px-12 py-6 px-8 bg-white dark:bg-black">
      <div>
        {loading ? (
          <div>
            <FeaturedSkeleton />
            <BlogCardSkeleton count={6} />
          </div>
        ) : (
          <>
            {posts.length > 0 && <FeaturedPost post={posts[0]} />}
            <BlogGrid posts={posts.slice(1)} />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              nextPage={nextPage}
              previousPage={previousPage}
            />
          </>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
