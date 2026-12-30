import CivilIcon from "../assets/images/practice_area/court.webp";
import CriminalIcon from "../assets/images/practice_area/handcuff.webp";
import BusinessIcon from "../assets/images/practice_area/cooperation.webp";
import familyIcon from "../assets/images/practice_area/family.webp";
import PropertyIcon from "../assets/images/practice_area/house.webp";
import ConsumerIcon from "../assets/images/practice_area/customer.webp";
import LabourIcon from "../assets/images/practice_area/labour.webp";
import DocumentIcon from "../assets/images/practice_area/correct.webp";
import LegalAreaCard from "./LegalAreaCard";
import { FaAnglesRight } from "react-icons/fa6";
import { Link } from "react-router";

type Props = {
  id: string;
  law: string;
  icon: string;
  desc: string;
  link: string;
};
const PracticeAreas = () => {
  const cards: Props[] = [
    {
      id: "01",
      law: "Civil Matters",
      link: "/civil-litigation",
      icon: CivilIcon,
      desc: "Resolve civil disputes with professional legal representation for property matters, recovery claims, injunctions, agreements, and other civil litigation.",
    },
    {
      id: "02",
      law: "Criminal Matters",
      link: "/criminal-defence",
      icon: CriminalIcon,
      desc: "Receive dedicated legal representation for criminal matters, bail applications, legal defense, complaints, and court proceedings.",
    },
    {
      id: "03",
      law: "Business & Corporate Law",
      link: "/corporate-business-law",
      icon: BusinessIcon,
      desc: "Legal support for business agreements, contracts, company compliance, commercial disputes, and corporate documentation.",
    },
    {
      id: "04",
      law: "Family Matters",
      link: "/civil-litigation",
      icon: familyIcon,
      desc: "Compassionate legal assistance for divorce, child custody, maintenance, domestic disputes, adoption, and other family matters.",
    },
    {
      id: "05",
      law: "Property & Real Estate Law",
      link: "/civil-litigation",
      icon: PropertyIcon,
      desc: "Legal guidance for property verification, land disputes, title verification, partition matters, and real estate documentation.",
    },
    {
      id: "06",
      law: "Consumer Protection Law",
      link: "/civil-litigation",
      icon: ConsumerIcon,
      desc: "Protect your consumer rights against defective products, unfair trade practices, and service-related disputes.",
    },
    {
      id: "07",
      law: "Labour & Employment Law",
      link: "/corporate-business-law",
      icon: LabourIcon,
      desc: "Legal assistance for employment disputes, workplace rights, service agreements, and employer compliance matters.",
    },
    {
      id: "08",
      law: "Documentation & Agreements",
      link: "/all-legal-areas",
      icon: DocumentIcon,
      desc: "Professional drafting of agreements, contracts, affidavits, legal notices, wills, deeds, and other legal documents.",
    },
  ];
  return (
    <div className="md:px-10 flex flex-col px-8 py-10 pt-4 w-full bg-gray-100 dark:bg-gray-950">
      <Link
        to="/all-legal-areas"
        className="w-full lg:mt-5 md:mt-3 mt-2 md:text-lg text-base"
      >
        <span className="flex items-center justify-end gap-2 group">
          View All{" "}
          <FaAnglesRight className="duration-500 transition-opacity opacity-0 group-hover:opacity-100" />
        </span>
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 place-items-center gap-y-5 mt-5">
        {cards.map((card) => (
          <LegalAreaCard
            key={card.id}
            id={card.id}
            law={card.law}
            icon={card.icon}
            desc={card.desc}
            link={card.link}
          />
        ))}
      </div>
    </div>
  );
};

export default PracticeAreas;
