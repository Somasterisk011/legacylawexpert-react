import { useState } from "react";
import {
  bankingFinanceFaq,
  civilLawFaq,
  corporateBusinessFaq,
  criminalLawFaq,
  cyberLawFaq,
  educationLawFaq,
  healthcareMedicalLawFaq,
  humanRightsLawFaq,
  taxationLawFaq,
} from "../data/faqs";
import FAQSection from "./FAQSection";
const faqOptions = [
  {
    label: "Civil Litigation",
    value: "civil matters",
    faq: civilLawFaq,
  },
  {
    label: "Criminal Defence",
    value: "criminal matters",
    faq: criminalLawFaq,
  },
  {
    label: "Corporate & Business Matters",
    value: "corporate & business matters",
    faq: corporateBusinessFaq,
  },
  {
    label: "Banking & Finance Matters",
    value: "banking & finance matters",
    faq: bankingFinanceFaq,
  },
  {
    label: "Cyber & Technology Frauds",
    value: "cyber & technology frauds",
    faq: cyberLawFaq,
  },
  {
    label: "Education Law",
    value: "education law",
    faq: educationLawFaq,
  },
  {
    label: "Healthcare & Medical Matters",
    value: "healthcare & medical matters",
    faq: healthcareMedicalLawFaq,
  },
  {
    label: "Human Rights Issues",
    value: "human rights issues",
    faq: humanRightsLawFaq,
  },
  {
    label: "Taxation Matters",
    value: "taxation matters",
    faq: taxationLawFaq,
  },
];
const HelpFaqs = () => {
  const [selectedArea, setSelectedArea] = useState("criminal matters");

  const selectedFaq = faqOptions.find(
    (option) => option.value === selectedArea,
  )?.faq;
  return (
    <section className="bg-white py-4 md:py-8 px-4 md:px-8 dark:bg-slate-950">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto mb-3 max-w-2xl text-center">
          <p className="md:mb-3 mb-1 md:text-sm text-xs font-semibold uppercase tracking-[0.2em] text-(--primary)">
            Frequently Asked Questions
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-neutral-50 md:text-4xl">
            How Can We Help You?
          </h2>

          <p className="md:mt-4 mt-1 text-xs md:text-base leading-7 text-gray-600 dark:text-neutral-400">
            Choose a legal practice area to explore answers to common questions.
          </p>
        </div>

        {/* Practice area dropdown */}
        <div className="animated-border focus: mx-auto mb-10 w-full max-w-xl rounded-2xl p-0.5">
          <select
            id="practiceArea"
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-[14px] border-0 bg-white dark:bg-slate-950 px-4 py-3.5 text-black dark:text-white outline-none text-sm md:text-base"
          >
            {faqOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>{selectedFaq && <FAQSection faqs={selectedFaq} />}</div>
      </div>
    </section>
  );
};

export default HelpFaqs;
