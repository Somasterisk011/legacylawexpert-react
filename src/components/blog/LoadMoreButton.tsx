interface Props {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
}

const LoadMoreButton = ({
  onClick,
  loading = false,
  disabled = false,
}: Props) => {
  return (
    <div className="flex justify-center mt-12">
      <button
        type="button"
        onClick={onClick}
        disabled={loading || disabled}
        className={`
          inline-flex items-center gap-3
          rounded-lg
          bg-primary
          px-6
          py-3
          text-white
          font-medium
          transition-all
          duration-300
          hover:opacity-90
          disabled:cursor-not-allowed
          disabled:opacity-60
        `}
      >
        {loading ? (
          <>
            {/* Spinner */}
            <svg
              className="h-5 w-5 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-20"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />

              <path
                className="opacity-90"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            Loading...
          </>
        ) : (
          <>
            Load More Articles
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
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
          </>
        )}
      </button>
    </div>
  );
};

export default LoadMoreButton;
