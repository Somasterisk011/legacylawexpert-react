const BlogHomeCardSkeleton = () => {
  return (
    <div className="w-full p-4 rounded-sm overflow-hidden animate-pulse">
      <div className="h-52 bg-gray-200 dark:bg-gray-700 grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 place-items-center gap-5" />

      <div className=" flex flex-col gap-2 mt-2">
        <div className="h-4 w-4/5  rounded bg-gray-200 dark:bg-gray-700" />

        <div className="h-6 w-60 rounded bg-gray-200 dark:bg-gray-700" />

        <div className="h-4 w-45 rounded bg-gray-200 dark:bg-gray-700" />

        <div className="h-4 w-20 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  );
};

export default BlogHomeCardSkeleton;
