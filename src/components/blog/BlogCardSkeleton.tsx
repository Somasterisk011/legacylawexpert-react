interface Props {
  count?: number;
}

const BlogCardSkeleton = ({ count = 6 }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl bg-white dark:bg-gray-900 shadow-sm animate-pulse"
        >
          {/* Image */}
          <div className="h-60 w-full bg-gray-200 dark:bg-gray-700"></div>

          {/* Content */}
          <div className="space-y-4 p-5">
            {/* Date */}
            <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-700"></div>

            {/* Title */}
            <div className="space-y-2">
              <div className="h-6 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
              <div className="h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-700"></div>
            </div>

            {/* Excerpt */}
            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
              <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700"></div>
            </div>

            {/* Read More */}
            <div className="pt-2">
              <div className="h-5 w-24 rounded bg-gray-200 dark:bg-gray-700"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogCardSkeleton;
