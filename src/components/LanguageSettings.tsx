import { IoLanguageOutline } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useLanguage } from "../context/LanguageContext";
import { useState } from "react";
const LanguageSettings = () => {
  const { language, setLanguage } = useLanguage();
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const languages = [
    {
      code: "en",
      name: "English",
    },
    {
      code: "hi",
      name: "हिन्दी",
    },
    {
      code: "od",
      name: "ଓଡ଼ିଆ",
    },
    {
      code: "bn",
      name: "বাংলা",
    },
    {
      code: "te",
      name: "తెలుగు",
    },
    {
      code: "ta",
      name: "தமிழ்",
    },
  ];
  return (
    <div className="relative md:text-xs lg:text-sm xl:text-lg tracking-normal lg:tracking-wide xl:tracking-wider flex flex-row items-center gap-1.5 font-light cursor-default">
      <button
        onClick={() => setShowLanguageMenu(!showLanguageMenu)}
        className="flex items-center gap-1.5"
      >
        <IoLanguageOutline className="md:text-sm lg:text-lg" />

        <span className="flex items-center gap-0.5 group">
          {languages.find((item) => item.code === language)?.name}

          <span className="text-[9px] font-bold p-0.5 border bg-amber-400 group-hover:animate-breath text-black rounded-full">
            Beta
          </span>
          <MdKeyboardArrowDown />
        </span>
      </button>

      {showLanguageMenu && (
        <div
          className="
      absolute -right-25 md:right-0 -top-30 md:top-8 md:w-44 w-22
      md:rounded-lg
      bg-white
      dark:bg-neutral-900
      shadow-xl
      border
      dark:border-neutral-700
      overflow-hidden
      z-50

      "
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code as any);
                setShowLanguageMenu(false);
              }}
              className={`

          w-full
          text-left
          md:px-4
          md:py-3
          py-0.5
          px-1
          text-black
          hover:bg-gray-100
          dark:text-white
          dark:hover:bg-neutral-800

          ${
            language === lang.code
              ? "bg-blue-50 dark:bg-neutral-700 font-semibold"
              : ""
          }

          `}
            >
              {lang.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSettings;
