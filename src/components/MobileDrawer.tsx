import { NavLink } from "react-router";
import { MdDarkMode } from "react-icons/md";
import Darkmode from "./DarkMode";
import LanguageSettings from "./LanguageSettings";

interface Props {
  open: boolean;
  onClose: () => void;
}

const MobileDrawer = ({ open, onClose }: Props) => {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-998 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-screen w-72 bg-white dark:bg-gray-950 shadow-xl z-999 transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between px-6 py-5 border-b dark:border-gray-800">
          <h3 className="font-semibold text-lg">Menu</h3>

          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            className="w-9 h-10 cursor-pointer scale-70 flex flex-col items-center justify-center space-y-1.5"
          >
            <div className="w-full h-1 bg-(--primary) rounded-lg -rotate-45 translate-y-1.25 transition-all duration-300" />

            <div className="hidden" />

            <div className="w-full h-1 bg-black dark:bg-white rounded-lg rotate-45 -translate-y-1.25 transition-all duration-300" />
          </button>
        </div>

        {/* Navigation */}

        <nav className="flex flex-col py-3">
          <NavLink
            to="/"
            onClick={onClose}
            className="px-6 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Home
          </NavLink>

          <NavLink
            to="/all-legal-areas"
            onClick={onClose}
            className="px-6 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Legal Services
          </NavLink>

          <NavLink
            to="/articles"
            onClick={onClose}
            className="px-6 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Articles
          </NavLink>

          <NavLink
            to="/help"
            onClick={onClose}
            className="px-6 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Help
          </NavLink>
        </nav>

        {/* Bottom */}

        <div className="absolute bottom-0 left-0 w-full border-t mb-10 dark:border-gray-800">
          <div className="flex items-center justify-between px-6 py-4">
            <span className="relative flex items-center gap-2">
              <MdDarkMode className="absolute hidden dark:block" />
              <Darkmode />
            </span>
          </div>

          <div className="flex items-center justify-between px-6 py-4 pt-0">
            <span className="flex items-center gap-2 font-extralight">
              <LanguageSettings />
            </span>

            {/* Your language dropdown */}
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileDrawer;
