import { useParams } from "react-router";
import { useSinglePost } from "../hooks/useSinglePost";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SingleBlog = () => {
  const { slug } = useParams();

  const { post, loading, error } = useSinglePost(slug!);

  if (loading) return <div>Loading...</div>;

  if (error) return <div>{error}</div>;

  if (!post) return <div>Post not found.</div>;

  // Props / Variables
  const title = post.title.rendered;

  const featuredImage =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    "/images/blog-placeholder.jpg";

  const author = post._embedded?.author?.[0]?.name ?? "Legacy Law Expert";

  const formattedDate = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const categories = post._embedded?.["wp:term"]?.[0] ?? [];

  //   const tags = post._embedded?.["wp:term"]?.[1] ?? [];

  return (
    <div className="bg-white">
      <Navbar />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-12">
        <div className="overflow-hidden rounded-2xl">
          <img
            src={featuredImage}
            alt={title}
            className="h-156.5 w-full object-fill"
          />
        </div>

        <div className="mx-auto mt-8 max-w-4xl">
          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category.id}
                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase text-primary"
              >
                {category.name}
              </span>
            ))}
          </div>

          <h1 className="mb-4 text-4xl font-bold leading-tight">{title}</h1>

          <div className="mb-10 flex items-center gap-4 text-sm text-gray-500">
            <span>{author}</span>
            <span>•</span>
            <span>{formattedDate}</span>
          </div>

          <article
            className="prose prose-lg max-w-none
                 prose-headings:font-bold
                 prose-p:text-gray-700
                 prose-p:leading-8
                 prose-img:rounded-xl
                 prose-img:shadow-lg
                 prose-blockquote:border-l-4
                 prose-blockquote:border-primary
                 prose-blockquote:italic
                 prose-blockquote:bg-gray-50
                 prose-blockquote:px-6
                 prose-blockquote:py-4
                 dark:prose-invert"
            dangerouslySetInnerHTML={{
              __html: post.content.rendered,
            }}
          />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default SingleBlog;
