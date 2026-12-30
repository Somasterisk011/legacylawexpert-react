import { useEffect, useState } from "react";
import DarkLogo from "../assets/images/logo/logoDark.webp";
import LightLogo from "../assets/images/logo/logoLight.webp";
import ButtonMain from "./ButtonMain";
import MenuBar from "./MenuBar";
import SearchBar from "./SearchBar";
import { NavLink } from "react-router";
import MobileDrawer from "./MobileDrawer";
const LowerNav = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`lower-nav md:px-10 px-8 py-1.5 text-black bg-white dark:bg-black dark:text-white h-14 lg:h-16 xl:h-20 grid gap-1 grid-cols-2 place-item-center transition-all duration-300 ${isScrolled ? "fixed left-0 top-0 z-100 w-full shadow-md dark:shadow-gray-400/50 duration-300 ease-linear" : "bg-transparent"}`}
    >
      <div className="left-nav order-2 md:order-1 relative flex md:flex-row flex-row-reverse items-center justify-between md:pr-10">
        <NavLink
          to="/"
          className="logo-wrapper flex flex-row items-center relative w-25 lg:w-40 h-full"
        >
          <img
            src={LightLogo}
            alt="Light Mode Logo"
            className={`absolute left-0 opacity-100 dark:opacity-0 w-full`}
          />
          <img
            src={DarkLogo}
            alt="Dark Mode Logo"
            width={100}
            className={`absolute left-0 opacity-0 dark:opacity-100 w-full`}
          />
        </NavLink>

        <div className="hidden md:block">
          <SearchBar />
        </div>
      </div>

      {/* Menubar code */}
      <div className="right-nav order-1 md:order-2 flex flex-row items-center gap-3 justify-between">
        <div className="mobile-menu-btn block md:hidden">
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="w-9 h-10 cursor-pointer scale-70 flex flex-col items-center justify-center space-y-1.5"
          >
            <div
              className={`w-2/3 h-1 bg-black dark:bg-white rounded-lg transition-all duration-300 origin-right ${
                drawerOpen ? "w-full rotate-[-24deg] -translate-y-1.25" : ""
              }`}
            />

            <div
              className={`w-full h-1 bg-(--primary) rounded-lg transition-all duration-300 origin-center ${
                drawerOpen ? "rotate-90 translate-x-4 opacity-0" : ""
              }`}
            />

            <div
              className={`w-2/3 h-1 bg-black dark:bg-white rounded-lg transition-all duration-300 origin-right ${
                drawerOpen ? "w-full rotate-24 translate-y-1.25" : ""
              }`}
            />
          </button>
          <MobileDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
          />
        </div>
        <MenuBar />
        <div className="contact-btn-wrpper relative">
          <ButtonMain />
        </div>
      </div>
    </div>
  );
};

export default LowerNav;
