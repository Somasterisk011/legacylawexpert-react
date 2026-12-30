import type { WordPressPost } from "../../types/wordpress";
import BlogCard from "./BlogCard";
import BlogSidebar from "./BlogSidebar";

interface Props {
  posts: WordPressPost[];
}
const BlogGrid = ({ posts }: Props) => {
  return (
    <div className="container max-w-7xl grid gap-30 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      <div className="lg:col-span-4">
        <BlogSidebar />
      </div>
    </div>
  );
};

export default BlogGrid;
