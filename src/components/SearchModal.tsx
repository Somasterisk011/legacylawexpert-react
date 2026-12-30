import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router";
import { useGlobalSearch } from "../hooks/useGlobalSearch";
import { navigateToSearchResult } from "../utils/searchNavigation";
import SearchSkeleton from "./SearchSkeleton";
import useDebounce from "../hooks/useDebounce";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SearchModal = ({ open, onClose }: SearchModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [query, setQuery] = useState("");

  const debouncedQuery = useDebounce(query);

  const { results, loading } = useGlobalSearch(debouncedQuery);

  const navigate = useNavigate();

  useEffect(() => {
    itemRefs.current[selectedIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [selectedIndex]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [results]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return;

      switch (e.key) {
        case "Escape":
          onClose();
          break;

        case "ArrowDown":
          e.preventDefault();

          setSelectedIndex((prev) =>
            prev === results.length - 1 ? 0 : prev + 1,
          );
          break;

        case "ArrowUp":
          e.preventDefault();

          setSelectedIndex((prev) =>
            prev === 0 ? results.length - 1 : prev - 1,
          );
          break;

        case "Enter":
          if (!results[selectedIndex]) return;

          navigateToSearchResult(results[selectedIndex].url, navigate);

          onClose();

          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, results, selectedIndex, navigate, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-9999 flex justify-center items-start pt-24">
      <div
        ref={modalRef}
        className="bg-white dark:bg-neutral-900 rounded-xl shadow-2xl w-[90%] max-w-3xl overflow-hidden"
      >
        <div className="border-b dark:border-neutral-700 p-4">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anything..."
            className="w-full bg-transparent outline-none text-lg"
          />
        </div>

        <div className="max-h-125 overflow-y-auto">
          {loading && <SearchSkeleton />}

          {!loading &&
            results.map((item, index) => (
              <button
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                key={`${item.type}-${item.id}`}
                onClick={() => {
                  navigateToSearchResult(item.url, navigate);
                  onClose();
                }}
                className={`w-full text-left px-5 py-4 transition
                            ${
                              selectedIndex === index
                                ? "bg-on-hover/70 dark:bg-neutral-800"
                                : "hover:bg-gray-100 dark:hover:bg-neutral-800"
                            }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>

                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>

                  <span className="text-xs uppercase text-gray-400">
                    {item.type}
                  </span>
                </div>
              </button>
            ))}

          {!loading && query && results.length === 0 && (
            <div className="p-8 text-center text-gray-500">Nothing found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
