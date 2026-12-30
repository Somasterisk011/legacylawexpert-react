import { useEffect, useState } from "react";
import LightButton from "../assets/images/theme/dayMode.webp";
import DarkButton from "../assets/images/theme/darkMode.webp";
import { useLanguage } from "../context/LanguageContext";

const Darkmode = () => {
  const { t } = useLanguage();
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light",
  );
  const element = document.documentElement;

  useEffect(() => {
    if (theme === "dark") {
      element.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);
  return (
    <div
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="md:text-xs lg:text-sm xl:text-lg tracking-normal lg:tracking-wide xl:tracking-wider flex flex-row items-center gap-1.5 font-light cursor-default"
    >
      <span className="relative w-5 h-5">
        <img
          src={LightButton}
          alt="Light Mode Image"
          width={20}
          height={20}
          loading="lazy"
          decoding="async"
          className="absolute opacity-100 dark:opacity-0"
        />
        <img
          src={DarkButton}
          alt="Dark Mode Image"
          width={20}
          height={20}
          loading="lazy"
          decoding="async"
          className="filter invert absolute dark:filter-none dark:invert-0 "
        />
      </span>
      {t.navbar.theme}
    </div>
  );
};

export default Darkmode;
