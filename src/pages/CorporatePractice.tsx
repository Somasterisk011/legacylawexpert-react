import PracticeTabs from "../components/practice_areas/PracticeTabs";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { corporateTabs } from "../data/practiceAreas/CorporateData";
import FAQSection from "../components/FAQSection";
import { corporateBusinessFaq } from "../data/faqs";

const CorporatePractice = () => {
  return (
    <div>
      <Navbar />
      <section className="w-full h-[40vh] bg-[url('/images/123.webp')] bg-fill bg-top-left flex items-center justify-center">
        <h2 className="text-center px-8 text-white md:text-4xl text-xl font-semibold font-head md:tracking-[10px] tracking-[6px] [text-shadow:-2px_3px_4px_#000000] uppercase">
          Corporate & Business Law
        </h2>
      </section>

      <section>
        <PracticeTabs tabs={corporateTabs} />
      </section>

      <section>
        <FAQSection faqs={corporateBusinessFaq} />
      </section>
      <Footer />
    </div>
  );
};

export default CorporatePractice;
