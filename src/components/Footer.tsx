import LightLogo from "../assets/images/logo/logoLight.webp";
import DarkLogo from "../assets/images/logo/logoDark.webp";
import { useDisclaimerContext } from "../context/DisclaimerContext";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router";
import * as CookieConsent from "vanilla-cookieconsent";

interface PageLink {
  id: number;
  title: string;
  url: string;
  target: string;
  rel: string;
}

export default function Footer() {
  const { showDisclaimer } = useDisclaimerContext();

  const usefulPageLinks: PageLink[] = [
    {
      id: 1,
      title: "About Us",
      url: "/",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 2,
      title: "Blog/Articles",
      url: "/articles",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 3,
      title: "Services",
      url: "/services",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 4,
      title: "Contact",
      url: "/contact",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 5,
      title: "Help",
      url: "/help",
      target: "_self",
      rel: "noopener noreferrer",
    },
  ];
  const practiceAreaLinks: PageLink[] = [
    {
      id: 1,
      title: "Criminal Matters",
      url: "/criminal-defence",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 2,
      title: "Civil Matters",
      url: "/civil-litigation",
      target: "_self",
      rel: "noopener noreferrer",
    },
    // {
    //   id: 3,
    //   title: "Family Matters",
    //   url: "/family-matters",
    //   target: "_self",
    //   rel: "noopener noreferrer",
    // },
    {
      id: 4,
      title: "Business & Corporate Matters",
      url: "/corporate-business-law",
      target: "_self",
      rel: "noopener noreferrer",
    },
    // {
    //   id: 5,
    //   title: "Property Matters",
    //   url: "/property-matters",
    //   target: "_self",
    //   rel: "noopener noreferrer",
    // },
    {
      id: 6,
      title: "Cyber & Technology Law",
      url: "/cyber-technology-law",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 7,
      title: "Human Rights Law",
      url: "/human-rights-law",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 8,
      title: "Education Law",
      url: "/education-law",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 9,
      title: "Banking & Finance Law",
      url: "/banking-finance-law",
      target: "_self",
      rel: "noopener noreferrer",
    },
  ];
  const documentationsLinks: PageLink[] = [
    {
      id: 1,
      title: "Rent Agreements",
      url: "/rent-agreements",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 2,
      title: "Partnership Agreement",
      url: "/partnership-agreement",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 3,
      title: "Legal Heir Certificate",
      url: "/legal-heir-certificate",
      target: "_self",
      rel: "noopener noreferrer",
    },
    {
      id: 4,
      title: "Sale Deed Agreement",
      url: "/sale-deed-agreement",
      target: "_self",
      rel: "noopener noreferrer",
    },
  ];
  return (
    <div className="footer px-4 py-2 bg-black text-white dark:bg-white dark:text-black ">
      <div className="footer-container space-y-4 lg:py-10 lg:px-8 md:py-8 md:px-6 py-6 px-4">
        <div className="top grid md:grid-cols-2 grid-cols-1 gap-5">
          <div className="left flex flex-col gap-5">
            <div className="footer-logo-container grid w-45 md:w-50 lg:w-60">
              <img
                src={DarkLogo}
                alt="Logo"
                className="w-full col-start-1 row-start-1 h-auto opacity-100 dark:opacity-0"
              />
              <img
                src={LightLogo}
                alt="Logo"
                className="w-full col-start-1 row-start-1 h-auto opacity-0 dark:opacity-100"
              />
            </div>

            <div className="footer-para text-sm md:text-base tracking-wide md:tracking-normal lg:text-lg xl:text-xl xl:tracking-wide">
              <p>
                Legacy Law Firm is committed to upholding the highest standards
                of integrity, professionalism, and client-focused legal
                services. With decades of experience across diverse practice
                areas, we aim to deliver reliable counsel and trusted
                representation to individuals, families, and businesses. Our
                mission is to make justice accessible, protect rights, and
                provide solutions that stand the test of time.
              </p>
            </div>

            <div className="footer-social flex flex-row gap-5 items-center mt-2 text-xl md:text-2xl ">
              <a
                href="https://x.com/SaradaPras19105"
                target="_blank"
                aria-label="Legacy Law Expert on Twitter"
                className="hover:text-on-hover duration-200"
              >
                <FaXTwitter aria-hidden="true" />
              </a>

              <a
                href="https://www.instagram.com/official_legacylaw.expert/"
                target="_blank"
                aria-label="Legacy Law Expert on Instagram"
                className="hover:text-on-hover duration-200"
              >
                <FaInstagram aria-hidden="true" />
              </a>

              <a
                href="#"
                target="_blank"
                aria-label="Legacy Law Expert on Linkedin"
                className="hover:text-on-hover duration-200"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>

              <a
                href="https://www.facebook.com/people/Legacy-Law-Expert/61584472602899/"
                target="_blank"
                aria-label="Legacy Law Expert on Facebook"
                className="hover:text-on-hover duration-200"
              >
                <FaFacebook aria-hidden="true" />
              </a>

              <a
                href="https://www.youtube.com/@LegacyLawExpertOfficial"
                target="_blank"
                aria-label="Legacy Law Expert on Youtube"
                className="hover:text-on-hover duration-200"
              >
                <FaYoutube aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="right md:pl-5 grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            <div className="flex flex-col gap-2">
              <h3 className="text-sm md:text-base lg:text-lg xl:text-xl tracking-wide font-bold">
                Practice Areas
              </h3>
              {practiceAreaLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.url}
                  target={link.target}
                  rel={link.rel}
                  className="text-xs md:text-sm md:font-light lg:text-base hover:text-on-hover transition-colors duration-300 cursor-pointer"
                >
                  {link.title}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-sm md:text-base lg:text-lg xl:text-xl tracking-wide font-bold">
                Paperwork Services
              </h3>
              {documentationsLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.url}
                  target={link.target}
                  rel={link.rel}
                  className="text-xs md:text-sm md:font-light lg:text-base hover:text-on-hover transition-colors duration-300 cursor-pointer"
                >
                  {link.title}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-sm md:text-base lg:text-lg xl:text-xl tracking-wide font-bold">
                Useful Links
              </h3>
              {usefulPageLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.url}
                  target={link.target}
                  rel={link.rel}
                  className="text-xs md:text-sm md:font-light lg:text-base hover:text-on-hover transition-colors duration-300 cursor-pointer"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <hr />

        <div className="bottom flex flex-row gap-1 justify-between">
          <div className="left">
            <p className="text-xs md:text-sm">
              © 2026 Lagacy Law Expert. All rights reserved
            </p>
          </div>

          <div className="right flex flex-row gap-3">
            <button
              className="text-xs md:text-sm hover:text-on-hover transition-colors duration-300 cursor-pointer"
              onClick={() => {
                CookieConsent.showPreferences();
              }}
            >
              Cookie Settings
            </button>

            <Link
              to="/terms-of-service"
              className="text-xs md:text-sm hover:text-on-hover transition-colors duration-300 cursor-pointer"
            >
              Terms of Service
            </Link>
            <Link
              to="/privacy-policy"
              className="text-xs md:text-sm hover:text-on-hover transition-colors duration-300 cursor-pointer"
            >
              Privacy Policy
            </Link>
            <button
              className="text-xs md:text-sm hover:text-on-hover transition-colors duration-300 cursor-pointer"
              onClick={showDisclaimer}
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
