import PracticeTabs from "../components/practice_areas/PracticeTabs";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { educationTabs } from "../data/practiceAreas/EducationData";
import { educationLawFaq } from "../data/faqs";
import FAQSection from "../components/FAQSection";

const EducationLaw = () => {
  return (
    <div>
      <Navbar />
      <section className="w-full h-[40vh] bg-[url('/images/123.webp')] bg-fill bg-top-left flex items-center justify-center">
        <h2 className="text-center px-8 text-white md:text-4xl text-xl font-semibold font-head md:tracking-[10px] tracking-[6px] [text-shadow:-2px_3px_4px_#000000] uppercase">
          Education Law
        </h2>
      </section>

      <section>
        <PracticeTabs tabs={educationTabs} />
      </section>

      <section>
        <FAQSection faqs={educationLawFaq} />
      </section>
      <Footer />
    </div>
  );
};

export default EducationLaw;
