const SearchSkeleton = () => {
  return (
    <div className="animate-pulse">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="px-5 py-4 border-b border-gray-100 dark:border-neutral-800"
        >
          <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-neutral-700 mb-2"></div>

          <div className="h-3 w-full rounded bg-gray-100 dark:bg-neutral-800"></div>

          <div className="h-3 w-1/2 rounded bg-gray-100 dark:bg-neutral-800 mt-2"></div>
        </div>
      ))}
    </div>
  );
};

export default SearchSkeleton;
