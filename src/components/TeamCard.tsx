import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

type Props = {
  title: string;
  image: string;
  designation: string;
  description: string;
};
const TeamCard = ({ title, image, designation, description }: Props) => {
  return (
    <div className="mb-0 md:mb-20 grid place-items-center">
      <div className="flex flex-col md:flex-row md:gap-10 gap-0 max-w-250">
        <div className="card-head md:w-1/3 w-full h-70 md:h-auto overflow-hidden relative z-9 border-15 border-gray-200">
          <img src={image} alt="" />
        </div>
        <div className="card-body bg-white dark:bg-black md:p-10 p-6 md:w-2/3 w-full space-y-2">
          <h2 className="md:text-3xl/snug text-xl font-bold line-clamp-2">
            {title}
          </h2>
          <p className="md:text-xl text-base text-gray-400 line-clamp-4 tracking-wider">
            {designation}
          </p>
          <p className="md:text-base/relaxed text-xs text-gray-400 md:line-clamp-4 line-clamp-3">
            {description}
          </p>

          <div className="flex md:gap-5 gap-2 md:mt-6 mt-1">
            <a
              href="#"
              aria-label="Legacy Law Expert Team on Facebook"
              className="text-2xl p-2 bg-gray-100 dark:bg-gray-800 rounded-full border-gray-800 border hover:border-(--primary) duration-200 group md:scale-100 scale-75"
            >
              <FaFacebookF
                aria-hidden="true"
                className="group-hover:text-on-hover duration-200"
              />
            </a>
            <a
              href="#"
              aria-label="Legacy Law Expert Team on Instagram"
              className="text-2xl p-2 bg-gray-100 dark:bg-gray-800 rounded-full border-gray-800 border hover:border-(--primary) duration-200 group md:scale-100 scale-75"
            >
              <FaInstagram
                aria-hidden="true"
                className="group-hover:text-on-hover duration-200"
              />
            </a>
            <a
              href="#"
              aria-label="Legacy Law Expert Team on Whatsapp"
              className="text-2xl p-2 bg-gray-100 dark:bg-gray-800 rounded-full border-gray-800 border hover:border-(--primary) duration-200 group md:scale-100 scale-75"
            >
              <FaWhatsapp
                aria-hidden="true"
                className="group-hover:text-on-hover duration-200"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
