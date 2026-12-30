import { useEffect, useState } from "react";
import SearchModal from "./SearchModal";

const SearchBar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);

    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
      <div className="relative group">
        <input
          readOnly
          onClick={() => setOpen(true)}
          placeholder="Search..."
          className="cursor-pointer input shadow-lg md:shadow-none border focus:border-2 border-gray-300 px-3 py-1.5 lg:px-5 lg:py-2 rounded-xl w-36 lg:w-56 transition-all lg:focus:w-64 focus:w-44 outline-none text-xs lg:text-base group-hover:w-64 duration-500 ease-in-out placeholder:text-black dark:placeholder:text-gray-500"
        />

        <svg
          className="size-4 lg:size-6 absolute top-2 lg:top-3 right-3 text-gray-700 dark:text-gray-500 group-hover:text-on-hover transition-all duration-500 ease-in-out"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <SearchModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default SearchBar;
