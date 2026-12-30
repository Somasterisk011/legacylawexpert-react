import { generalFaqs } from "../data/faqs";
import AddressMap from "./AddressMap";
import BlogSection from "./BlogHomeSection";
import FAQSection from "./FAQSection";
import Footer from "./Footer";
// import GalleryHome from "./GalleryHome";
import SectionHeadingGenerator from "./SectionHeadingGenerator";
import TeamSection from "./TeamSection";
import LottieGraphic from "../assets/images/Customer_review.gif";

const BottomSection = () => {
  return (
    <div>
      <SectionHeadingGenerator
        heading="Latest Insights & Articles"
        shadowCount="2xl"
        color="white"
        darkColor="gray-950"
      />
      <BlogSection />
      <SectionHeadingGenerator
        heading="Meet Expert Attorneys"
        shadowCount="2xl"
        color="gray-300"
        darkColor="gray-800"
      />
      <TeamSection />
      <AddressMap />
      {/* <SectionHeadingGenerator
        heading="Gallery"
        shadowCount="2xl"
        color="white"
        darkColor="gray-950"
      />
      <GalleryHome /> */}
      <FAQSection faqs={generalFaqs} />
      <div className="contact-below grid grid-cols-1 gap-3 place-items-center mt-10">
        <img
          src={LottieGraphic}
          alt="faq animation"
          loading="lazy"
          decoding="async"
          width={500}
        />
      </div>
      <Footer />
    </div>
  );
};

export default BottomSection;
