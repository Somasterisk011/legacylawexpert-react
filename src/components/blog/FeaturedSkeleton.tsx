const FeaturedSkeleton = () => {
  return (
    <div className="animate-pulse mb-10">
      <div className="grid items-center gap-6 lg:grid-cols-12">
        {/* Image Skeleton */}
        <div className="lg:col-span-7">
          <div className="h-72 w-full rounded-xl bg-gray-200 dark:bg-gray-700 sm:h-96"></div>
        </div>

        {/* Content Skeleton */}
        <div className="space-y-4 lg:col-span-5">
          {/* Date */}
          <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700"></div>

          {/* Title */}
          <div className="space-y-3">
            <div className="h-8 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-8 w-5/6 rounded bg-gray-200 dark:bg-gray-700"></div>
          </div>

          {/* Excerpt */}
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-4 w-11/12 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-4 w-4/5 rounded bg-gray-200 dark:bg-gray-700"></div>
          </div>

          {/* Read More Button */}
          <div className="pt-4">
            <div className="h-5 w-32 rounded bg-gray-200 dark:bg-gray-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSkeleton;
