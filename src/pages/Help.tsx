import Footer from "../components/Footer";
import HelpBannerCarousel from "../components/HelpBannerCarousel";
import HelpFaqs from "../components/HelpFaqs";
import Navbar from "../components/Navbar";
import OurLegalProcess from "../components/OurLegalProcess";

const Help = () => {
  return (
    <div>
      <Navbar />
      <section>
        <div className="w-full md:h-[50vh] h-[25vh] bg-[url('/images/help-banner.webp')] bg-cover md:bg-cover bg-no-repeat bg-center overflow-hidden"></div>
        <HelpFaqs />
        <HelpBannerCarousel />
        <OurLegalProcess />
      </section>

      <Footer />
    </div>
  );
};

export default Help;
