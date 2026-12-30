import { useLatestPosts } from "../../services/useLatestPosts";
import SidebarPost from "./SidebarPost";

const BlogSidebar = () => {
  const { posts, loading } = useLatestPosts(5);

  return (
    <aside className="sticky top-24 space-y-8">
      {/* Latest Posts */}
      <div className="rounded-xl border border-gray-200 bg-white dark:bg-neutral-900 p-6 shadow-sm">
        <h3 className="mb-6 border-b pb-3 text-xl font-semibold dark:text-white">
          Latest Posts
        </h3>

        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : (
          <div className="space-y-5">
            {posts.slice(0, 5).map((post) => (
              <SidebarPost key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>

      {/* Categories (Optional) */}
      <div className="rounded-xl border border-gray-200 bg-white dark:bg-neutral-900 p-6 shadow-sm dark:text-white">
        <h3 className="mb-4 border-b pb-3 text-xl font-semibold">Categories</h3>

        <ul className="space-y-3 text-sm">
          <li>Property Law</li>
          <li>Civil Law</li>
          <li>Criminal Law</li>
          <li>Corporate Law</li>
          <li>Family Law</li>
        </ul>
      </div>
    </aside>
  );
};

export default BlogSidebar;
