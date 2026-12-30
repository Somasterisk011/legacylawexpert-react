import { MdKeyboardArrowDown } from "react-icons/md";
import { NavLink } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { practiceAreas } from "../data/practiceAreas/AllLists";

const MenuBar = () => {
  const { t } = useLanguage();
  return (
    <div className="h-full hidden md:block">
      <ul className="flex gap-5 lg:gap-8 xl:gap-12 items-center h-full">
        <li className="lg:text-lg md:text-sm md:tracking-normal lg:tracking-wide">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "font-bold" : "font-light"
            }
          >
            {t.navbar.home}
          </NavLink>
        </li>

        <li className="lg:text-lg md:text-sm md:tracking-normal lg:tracking-wide">
          <div className="relative group">
            <NavLink
              to="/all-legal-areas"
              className={({ isActive }) =>
                `flex items-center gap-1 ${
                  isActive ? "font-bold" : "font-light"
                }`
              }
            >
              Practice Areas
              <MdKeyboardArrowDown
                size={20}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </NavLink>

            <div
              className="
      absolute left-0 top-full z-50 mt-2
      hidden w-60
      rounded-lg bg-white py-3 px-4 shadow-xl
      group-hover:block
    "
            >
              {practiceAreas.map((area) => (
                <NavLink
                  key={area.path}
                  to={area.path}
                  className={({ isActive }) =>
                    `block px-2 py-1 transition text-base
          ${isActive ? "font-semibold text-[#C7A15B]" : "text-gray-700"}
          hover:bg-gray-50 hover:text-[#C7A15B]`
                  }
                >
                  {area.name}
                </NavLink>
              ))}
            </div>
          </div>
        </li>

        <li className="lg:text-lg md:text-sm md:tracking-normal lg:tracking-wide">
          <NavLink
            to="/articles"
            className={({ isActive }) =>
              isActive ? "font-bold" : "font-light"
            }
          >
            {t.navbar.blogs}
          </NavLink>
        </li>

        <li className="lg:text-lg md:text-sm md:tracking-normal lg:tracking-wide">
          <NavLink
            to="/help"
            className={({ isActive }) =>
              isActive ? "font-bold" : "font-light"
            }
          >
            {t.navbar.help}
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default MenuBar;
