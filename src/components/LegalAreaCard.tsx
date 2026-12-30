import { LuArrowRight } from "react-icons/lu";

type Props = {
  id: string;
  law: string;
  icon: string;
  desc: string;
  link: string;
};
const LegalAreaCard = ({ law, icon, desc, link, id }: Props) => {
  return (
    <>
      <div className="card-wrapper bg-white dark:bg-black border border-gray-200 lg:w-80 lg:h-90 w-70 h-80 shadow-sm rounded-md lg:p-8 md:p-6 p-6 overflow-hidden relative transition-all duration-300 hover:shadow-on-hover hover:shadow-lg">
        <div className="card-container flex flex-col gap-0 h-full">
          <div className="card-head flex flex-row justify-between h-1/5 mb-5 items-start">
            <h4 className="lg:text-5xl text-4xl font-bold text-transparent text-gradient-numbers">
              {id}
            </h4>
            <img
              src={icon}
              alt={`${law} law matters`}
              loading="lazy"
              decoding="async"
              className="md:w-10 w-8"
            />
          </div>

          <div className="card-body h-3/5 space-y-3">
            <h4 className="md:text-lg text-base font-bold tracking-wide uppercase  text-(--primary)">
              {law}
            </h4>

            <p className="text-gray-400 text-sm">{desc}</p>

            <a
              href={link}
              aria-label="Learn More About The Practice Area"
              className="flex items-center justify-between group"
            >
              <p className="relative trasition-width duration-300 before:content-[''] before:w-0 before:h-0.5 before:bg-black dark:before:bg-white before:rounded-sm cursor-pointer before:absolute before:bottom-0 before:left-0 before:duration-300 group-hover:before:w-full text-sm md:text-base">
                Learn More
              </p>

              <div className="md:text-xl text-lg p-1 rounded-full bg-gray-100 hover:bg-on-hover dark:bg-gray-700 dark:hover:bg-on-hover">
                <LuArrowRight />
              </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default LegalAreaCard;
