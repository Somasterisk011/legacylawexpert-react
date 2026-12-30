import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PracticeTabs from "../components/practice_areas/PracticeTabs";
import { criminalLawFaq } from "../data/faqs";
import { criminalTabs } from "../data/practiceAreas/CriminalData";

const CriminalDefence = () => {
  return (
    <div>
      <Navbar />
      <section className="w-full h-[40vh] bg-[url('/images/123.webp')] bg-fill bg-top-left flex items-center justify-center">
        <h2 className="text-center px-8 text-white md:text-4xl text-xl font-semibold font-head md:tracking-[10px] tracking-[6px] [text-shadow:-2px_3px_4px_#000000] uppercase">
          Criminal Law
        </h2>
      </section>

      <section>
        <PracticeTabs tabs={criminalTabs} />
      </section>

      <section>
        <FAQSection faqs={criminalLawFaq} />
      </section>
      <Footer />
    </div>
  );
};

export default CriminalDefence;
