import MainContent from "../components/MainContent";
import StickyCart from "../components/StickyCart";
import BottomSection from "../components/BottomSection";
import { useLocation } from "react-router";
import { useEffect } from "react";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      document.getElementById(location.state.scrollTo)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [location]);

  return (
    <div className="container-wrapper h-full w-full">
      <div className="container-main h-full w-full font-body bg-gray-100 dark:bg-black/80 dark:text-white">
        <MainContent />
        <StickyCart />
        <BottomSection />
      </div>
    </div>
  );
};

export default Home;
