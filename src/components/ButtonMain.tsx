import { useLanguage } from "../context/LanguageContext";

const ButtonMain = () => {
  const { t } = useLanguage();
  return (
    <>
      <span className="buttons hidden md:flex flex-row items-center">
        <a
          href="/#contact"
          className="group relative block w-full cursor-pointer rounded-[30px] border-none bg-transparent px-2.5 py-1.25 md:px-5 md:py-2.5 text-center text-sm 2xl:text-lg font-bold text-(--primary) outline-none transition-colors duration-500 z-10 hover:text-white before:absolute before:inset-0 before:z-10 before:rounded-[30px] before:border-2 before:border-(--primary) before:content-[''] after:absolute after:left-0.75 after:top-0.75 after:z-[-2] after:h-full after:w-full after:rounded-[30px] after:transition-all after:duration-300 after:delay-200 after:content-[''] hover:after:left-0 hover:after:top-0 hover:after:delay-0"
        >
          <span className="relative z-20 text-base">{t.navbar.button}</span>

          <span className="absolute inset-0 z-[-1] overflow-hidden rounded-[30px] bg-white">
            <span className="relative block h-full filter-[url('#goo')]">
              <span className="absolute left-0 top-0.5 h-full w-1/4 translate-y-[150%] scale-[1.4] rounded-full bg-(--primary) transition-transform duration-450 delay-[0s] group-hover:translate-y-0 group-hover:scale-[1.4]"></span>

              <span className="absolute left-[30%] top-0.5 h-full w-1/4 translate-y-[150%] scale-[1.4] rounded-full bg-(--primary) transition-transform duration-450 delay-80 group-hover:translate-y-0 group-hover:scale-[1.4]"></span>

              <span className="absolute left-[60%] top-0.5 h-full w-1/4 translate-y-[150%] scale-[1.4] rounded-full bg-(--primary) transition-transform duration-450 delay-160 group-hover:translate-y-0 group-hover:scale-[1.4]"></span>

              <span className="absolute left-[90%] top-0.5 h-full w-1/4 translate-y-[150%] scale-[1.4] rounded-full bg-(--primary) transition-transform duration-450 delay-240 group-hover:translate-y-0 group-hover:scale-[1.4]"></span>
            </span>
          </span>
        </a>
        <br />

        <svg
          className="hidden"
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
        >
          <defs>
            <filter id="goo">
              <feGaussianBlur
                in="SourceGraphic"
                result="blur"
                stdDeviation="10"
              ></feGaussianBlur>
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -7"
                result="goo"
              ></feColorMatrix>
              <feBlend in2="goo" in="SourceGraphic" result="mix"></feBlend>
            </filter>
          </defs>
        </svg>
      </span>
    </>
  );
};

export default ButtonMain;
