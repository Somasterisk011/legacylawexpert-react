import { NavLink } from "react-router";
import HeaderPage from "../components/HeaderPage";
import Navbar from "../components/Navbar";
import BlogSection from "../components/blog/BlogSection";
import StickyCart from "../components/StickyCart";

const Articles = () => {
  const HeaderContent = {
    headTitle: "Blog",
    headDesc:
      "Our blog shares clear legal insights and answers to common questions, helping you stay informed and confident in legal matters.",
  };

  return (
    <div className="">
      <div className="bg-[url(/images/blog-banner.webp)] bg-top bg-cover bg-no-repeat">
        <Navbar />
        <StickyCart />
        <HeaderPage
          headTitle={HeaderContent.headTitle}
          headDesc={HeaderContent.headDesc}
        />
      </div>

      <div className="px-10 pt-5 bg-white dark:bg-black text-black dark:text-white">
        <nav className="flex" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
            <li className="inline-flex items-center">
              <NavLink
                to="/"
                className="inline-flex items-center text-lg font-medium text-body hover:text-fg-brand"
              >
                <svg
                  className="w-6 h-6 me-1.5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"
                  />
                </svg>
                Home
              </NavLink>
            </li>
            <li aria-current="page">
              <div className="flex items-center space-x-1.5">
                <svg
                  className="w-3.5 h-3.5 rtl:rotate-180 text-body"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m9 5 7 7-7 7"
                  />
                </svg>
                <span className="inline-flex items-center text-lg font-medium text-gray-500 dark:text-gray-400">
                  Articles
                </span>
              </div>
            </li>
          </ol>
        </nav>
      </div>

      <BlogSection />
    </div>
  );
};

export default Articles;
