import { useState } from "react";

type FAQ = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  faqs: FAQ[];
};

const FAQSection = ({ faqs }: FAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      className="bg-gray-50 dark:bg-gray-950 py-10 px-4 sm:py-16 lg:py-24"
      id="help-section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-black dark:text-white sm:text-4xl lg:text-5xl">
            Explore Common Questions
          </h2>
        </div>

        <div className="mx-auto mt-8 max-w-3xl space-y-4 md:mt-16">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden border border-gray-200 bg-white dark:bg-black shadow-lg transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-500"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between px-5 py-3 text-left"
              >
                <span className="md:text-lg text-sm font-semibold text-black dark:text-white">
                  {faq.question}
                </span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className={`h-6 w-6 text-gray-400 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-5 sm:px-6 sm:pb-6">
                    <p className="text-gray-600 text-sm md:text-base lg:text-lg">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-9 text-center text-base text-gray-600">
          Still have questions?{" "}
          <span className="cursor-pointer font-medium text-tertiary transition-colors hover:underline">
            <a href="#contact">Contact our support</a>
          </span>
        </p>
      </div>
    </section>
  );
};

export default FAQSection;
