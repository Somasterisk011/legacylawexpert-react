import { CiLocationOn, CiMobile1 } from "react-icons/ci";
import { SlEnvolope } from "react-icons/sl";
import Darkmode from "./DarkMode";
import LanguageSettings from "./LanguageSettings";

const UpperNav = () => {
  return (
    <div className="upper-nav hidden px-10 py-1 bg-black text-white dark:bg-white dark:border-b dark:text-black h-8 xl:h-12 md:flex md:justify-between md:items-center">
      <div className="contact-info flex flex-row justify-between gap-8 xl:gap-15 items-center">
        <p className="md:text-xs lg:text-sm xl:text-lg tracking-normal lg:tracking-wide xl:tracking-wider flex flex-row items-center gap-1.5 font-light ">
          <CiMobile1 className="md:text-sm lg:text-lg" /> +91 7899469002
        </p>

        <p className="md:text-xs lg:text-sm xl:text-lg tracking-normal lg:tracking-wide xl:tracking-wider flex flex-row items-center gap-1.5 font-light ">
          <SlEnvolope className="md:text-sm lg:text-lg font-mono" />{" "}
          sarada.law.chamber@gmail.com
        </p>

        <p className="md:text-xs lg:text-sm xl:text-lg tracking-normal lg:tracking-wide xl:tracking-wider flex flex-row items-center gap-1.5 font-light">
          <CiLocationOn className="md:text-sm lg:text-lg" /> Bhubaneswar,
          Odisha, 751002
        </p>
      </div>

      <div className="lang-option flex flex-row justify-between gap-5 xl:gap-10  items-center">
        <div>
          <Darkmode />
        </div>

        <div className="flex flex-row gap-2 items-center">
          <LanguageSettings />
          
        </div>
      </div>
    </div>
  );
};

export default UpperNav;
