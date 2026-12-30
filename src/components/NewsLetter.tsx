import { IoMdPaperPlane } from "react-icons/io";
import Banner from "../assets/images/Gold-Line-PNG-Photos.webp";
const NewsLetter = () => {
  return (
    <>
      <div className="newsletter bg-[url(/images/newsletter-banner.webp)] w-full md:w-1/2 bg-no-repeat bg-cover bg-center relative grid place-items-center h-60 md:h-70 lg:h-89">
        <div className="text-center w-[65%] md:w-[80%] space-y-1 md:space-y-3">
          <h2 className="lg:text-4xl font-extralight tracking-wide font-[--font-head] text-xl">
            <span className="text-gradient tracking-wider">
              Subscribe to Our
            </span>
            <br />
            <span className="text-(--primary)">Legal </span>
            <span className="text-gradient ">Newsletter</span>
          </h2>
          <img
            src={Banner}
            alt="banner image for newsletter"
            loading="lazy"
            decoding="async"
            className="w-1/5 place-self-center"
          />
          <p className="text-white text-[7px] md:text-xs tracking-wider font-extralight">
            Get the latest legal updates, insights and expert opinions
            <br />
            delivered straight to your inbox.
          </p>
          <form className="text-white md:mt-6 mt-2">
            <input
              type="email"
              id="newzletter-email"
              placeholder="Enter your email"
              className="w-1/2 md:p-2 p-0.5 md:pr-10 pr-7 md:pl-2 pl-1 mb-4 border rounded-sm outline-none text-[9px] md:text-base"
            />
            <button
              type="submit"
              className="bg-white text-black md:p-2 md:px-2 md:py-2 px-1.5 py-0.5 text-[9px] outline-none border-none  hover:cursor-pointer transition-colors duration-200 rounded-sm -translate-x-1/3 scale-105 md:text-base"
            >
              <span className="flex gap-0.5 items-center group">
                Subscribe
                <IoMdPaperPlane className="group-hover:translate-x-1.5 group-hover:-translate-y-1.5 duration-500" />
              </span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default NewsLetter;
