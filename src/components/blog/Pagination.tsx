import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const Pagination = ({
  currentPage,
  totalPages,
  nextPage,
  previousPage,
}: any) => {
  return (
    <div className="mt-10 flex justify-center">
      <div className="items-center space-y-2 text-xs sm:flex sm:space-y-0 sm:space-x-3">
        <span>
          Page {currentPage} of {totalPages}
        </span>

        <div className="space-x-1">
          <button
            onClick={previousPage}
            disabled={currentPage === 1}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border shadow disabled:opacity-40"
          >
            <FaAngleLeft />
          </button>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border shadow disabled:opacity-40"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
