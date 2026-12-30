import FeatureSection from "./FeatureSection";
import Hero from "./Hero";
import LiveStatDisplay from "./LiveStatDisplay";
import PracticeAreas from "./PracticeAreas";
import SectionHeadingGenerator from "./SectionHeadingGenerator";
import Navbar from "./Navbar";
import { RiPencilAi2Line } from "react-icons/ri";
import { useEffect, useState } from "react";

const MainContent = () => {
  const words = [
    "Property Dispute Lawyers in Odisha",
    "Divorce Lawyers in Odisha",
    "Criminal Defense Advocates",
    "Civil Law Experts",
    "Corporate Law Services",
    "Legal Heir Certificate Assistance",
    "Family Law Specialists",
    "Court Representation Across India",
    "Professional Legal Documentation",
  ];
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentWord.substring(0, text.length + 1));

          if (text.length + 1 === currentWord.length) {
            setTimeout(() => setIsDeleting(true), 800);
          }
        } else {
          setText(currentWord.substring(0, text.length - 1));

          if (text.length === 0) {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? 60 : 100,
    );

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <div className="main-content text-black dark:text-white">
      <Navbar />
      <Hero />
      <SectionHeadingGenerator
        heading="About Us"
        shadowCount="2xl"
        color="white"
        darkColor="gray-950"
      />
      <FeatureSection />
      <SectionHeadingGenerator
        heading="Area of Expertise"
        shadowCount="2xl"
        color="gray-100"
        darkColor="gray-950"
      />
      <PracticeAreas />

      <div className="md:py-20 md:px-48 px-8">
        <div className="w-full md:h-8 h-4 flex justify-center items-center">
          <h4 className="lg:text-base md:text-sm sm:text-sm text-xs flex gap-0.5 items-center font-bold text-center tracking-wider text-stat-gradient">
            {text}
            <span className="animate-pulse">
              <RiPencilAi2Line className="md:text-2xl text-lg text-(--secondary)" />
            </span>
          </h4>
        </div>
        <h2 className="my-4 text-center font-head text-xl font-bold md:text-3xl">
          Cases Running Across India
        </h2>

        <p className="md:mb-12 mb-4 text-center text-base text-gray-500 md:text-xl md:tracking-wider">
          Live overview of ongoing legal cases handled across different states.
        </p>
        <div className="shadow-2xl mb-10">
          <LiveStatDisplay />
        </div>
      </div>
    </div>
  );
};

export default MainContent;
