import type { EmblaCarouselType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import FalseAquisitionImg from "../../assets/images/slider/false_accusition.webp";
import FamilyIssueImg from "../../assets/images/slider/family_issues.webp";
import LandConflictImg from "../../assets/images/slider/land_conflicts.webp";
import DivorceMarraigeImg from "../../assets/images/slider/Devorce-marraige.webp";
import GuidingClientsImg from "../../assets/images/slider/guiding_clients.webp";
import BusinessFraudImg from "../../assets/images/slider/business_frauds.webp";
import InvestigationImg from "../../assets/images/slider/investigation.webp";
import ConsultImg from "../../assets/images/slider/consult.webp";
import FinancialTheftImg from "../../assets/images/slider/financial_thefts.webp";
import DomesticViolenceImg from "../../assets/images/slider/domestic_violence4.webp";
import TrafficChallanImg from "../../assets/images/slider/traffic_challan.webp";
import PersonalAttackImg from "../../assets/images/slider/personal_attack.webp";
import ChildCustodyImg from "../../assets/images/slider/child_custody.webp";
import FalseComplaintImg from "../../assets/images/slider/false_complaint.webp";
import EmolyoeeConflictImg from "../../assets/images/slider/employee_conflict.webp";
import OverworkEmployeesImg from "../../assets/images/slider/over_work_employees.webp";
import TeamBannerImg from "../../assets/images/slider/team_banner.webp";
import TickerTape from "../TickerTape";
import PracticeAreaCards from "./PracticeAreaCards";
import Achievements from "./Achievements";
import SectionHeadingGenerator from "../SectionHeadingGenerator";

// --- TypeScript Interfaces ---
interface SlideData {
  src: string;
  alt: string;
}

const AllLegaAreas = () => {
  // 1. Slider Data
  const slides: SlideData[] = [
    {
      src: FalseAquisitionImg,
      alt: "false acquisition",
    },
    {
      src: FamilyIssueImg,
      alt: "family issues",
    },
    {
      src: LandConflictImg,
      alt: "land conflicts",
    },
    {
      src: DivorceMarraigeImg,
      alt: "divorce marriage",
    },
    {
      src: GuidingClientsImg,
      alt: "guiding client",
    },
    {
      src: BusinessFraudImg,
      alt: "business fraud",
    },
    {
      src: InvestigationImg,
      alt: "criminal investigation",
    },
    {
      src: ConsultImg,
      alt: "client consultation",
    },
    {
      src: FinancialTheftImg,
      alt: "financial data theft",
    },
    {
      src: DomesticViolenceImg,
      alt: "domestic violence",
    },
    {
      src: TrafficChallanImg,
      alt: "traffic challan",
    },
    {
      src: PersonalAttackImg,
      alt: "personal attack",
    },
    {
      src: ChildCustodyImg,
      alt: "child custody",
    },
    {
      src: FalseComplaintImg,
      alt: "false complaint",
    },
    {
      src: EmolyoeeConflictImg,
      alt: "employee conflict",
    },
    {
      src: OverworkEmployeesImg,
      alt: "overwork employees",
    },
    {
      src: TeamBannerImg,
      alt: "firm team group",
    },
  ];

  // 2. Ticker Data
  const tickerItems: string[] = [
    "Facing a property or land dispute? You don’t have to handle it alone. Our experienced consultants are here to guide you every step of the way. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Dealing with a family or personal legal matter? We understand how sensitive such issues can be. Talk to us in confidence and let us support you. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Facing business or contractual challenges? Get professional guidance tailored to your needs and focus on what matters most to you. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Struggling with workplace or employment-related concerns? Let us help you understand the situation clearly and explore the best possible way ahead. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Facing delays or uncertainty in legal procedures? Speak with our consultants and allow us to assist you with practical and thoughtful guidance. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Confused about legal documentation or agreements? Share your concerns with us and relax while we help you find the right solution with clarity and care. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Concerned about property verification or ownership issues? Our team is here to assist you with reliable advice and careful attention to detail. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Need help understanding your legal rights and options? We’re just one call away to help you move forward with confidence and peace of mind. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Looking for dependable legal consultation you can trust? Tell us about your situation and sit worry-free while we work towards a suitable solution. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
    "Have a legal concern but unsure where to begin? Start with a simple conversation — we’re here to listen, guide, and support you. Call us at 7899469002 or Email us at sarada.law.chamber@gmail.com",
  ];

  // --- Embla Setup ---
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  ]);

  // Custom Progress Bar Logic
  const [scrollProgress, setScrollProgress] = useState(0);

  const onScroll = useCallback((api: EmblaCarouselType) => {
    const progress = Math.max(0, Math.min(1, api.scrollProgress()));
    setScrollProgress(progress * 100);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onScroll(emblaApi);
    emblaApi.on("scroll", onScroll);
    emblaApi.on("reInit", onScroll);
  }, [emblaApi, onScroll]);

  return (
    <section className="relative w-full overflow-hidden bg-gray-50 text-gray-900">
      {/* 1. Embla Slider */}
      <div className="relative w-full h-[70vh]">
        {/* Viewport */}
        <div className="overflow-hidden h-full" ref={emblaRef}>
          {/* Container */}
          <div className="flex h-full touch-pan-y">
            {slides.map((slide, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] min-w-0 h-full flex items-center justify-center bg-white"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="block w-full h-full object-cover"
                />
              </div>
            ))}
            ;
          </div>
        </div>

        {/* Progress Bar (Replacing Swiper Pagination) */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-200/50 z-10">
          <div
            className="h-full bg-amber-400 transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* 2. Ticker Tape */}
      <TickerTape items={tickerItems} speed={45} />

      {/* 3. Service Content Section */}
      <SectionHeadingGenerator
        heading="what we are expert at"
        shadowCount="none"
        color="gray-50"
        darkColor="gray-950"
      />
      <PracticeAreaCards />

      <SectionHeadingGenerator
        heading="Our Achievements"
        shadowCount="none"
        color="gray-50"
        darkColor="gray-950"
      />
      <Achievements />
    </section>
  );
};

export default AllLegaAreas;
