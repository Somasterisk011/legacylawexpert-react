import BusinessIcon from "../../assets/images/practice_area/business-call_w1gr.svg";
import CivilIcon from "../../assets/images/practice_area/judge_hyqv.svg";
import CriminalLawIcon from "../../assets/images/practice_area/police-91.png";
import BankingIcon from "../../assets/images/practice_area/online-banking_l9sn.svg";
import EducationIcon from "../../assets/images/practice_area/book-lover_m9n3.svg";
import HumanRightsIcon from "../../assets/images/practice_area/injured_0ynx.svg";
import HealthIcon from "../../assets/images/practice_area/medicine_hqqg.svg";
import CyberIcon from "../../assets/images/practice_area/distractions_jmxk.svg";
import TaxationIcon from "../../assets/images/practice_area/savings_d97f.svg";

interface PracticeArea {
  link: string;
  icon: string;
  title: string;
  desc: string;
}

const PracticeAreaCards = () => {
  const practiceAreas: PracticeArea[] = [
    {
      link: "corporate-business-law",
      icon: BusinessIcon,
      title: "Corporate & Business Law",
      desc: "Legal support for company formation, contracts, mergers, compliance, and corporate governance to ensure smooth business operations.",
    },
    {
      link: "civil-litigation",
      icon: CivilIcon,
      title: "Civil Litigation",
      desc: "Representation in civil disputes including property, contracts, recovery suits, and injunctions across trial and appellate courts.",
    },
    {
      link: "criminal-defence",
      icon: CriminalLawIcon,
      title: "Criminal Defense",
      desc: "Defense services for criminal cases, bail matters, investigations, and trial proceedings with a strong focus on client rights.",
    },
    {
      link: "banking-finance-law",
      icon: BankingIcon,
      title: "Banking & Finance Law",
      desc: "Legal advisory on banking transactions, loan recovery, debt restructuring, financial regulations, and RBI compliance matters.",
    },
    {
      link: "education-law",
      icon: EducationIcon,
      title: "Education Law",
      desc: "Legal advisory for educational institutions, regulatory compliance, student disputes, admissions, and governance issues.",
    },
    {
      link: "human-rights-law",
      icon: HumanRightsIcon,
      title: "Human Rights Law",
      desc: "Representation in cases involving civil liberties, human rights violations, public interest litigation, and constitutional remedies.",
    },
    {
      link: "healthcare-medical-law",
      icon: HealthIcon,
      title: "Healthcare & Medical Law",
      desc: "Legal support for hospitals, medical professionals, healthcare regulations, malpractice claims, and compliance matters.",
    },
    {
      link: "cyber-technology-law",
      icon: CyberIcon,
      title: "Cyber & Technology Law",
      desc: "Legal services for cybercrime, data protection, IT laws, digital fraud, and technology-related compliance issues.",
    },
    {
      link: "taxation-law",
      icon: TaxationIcon,
      title: "Taxation Law",
      desc: "Advisory and litigation services related to direct and indirect taxes, GST compliance, assessments, appeals, and tax planning.",
    },
  ];

  return (
    <div className="w-full mt-0 ">
      {/* Replaces: .grid-card-container mt-lg-2 row g-2 g-lg-3 p-3 p-lg-5 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-6 md:pt-12 pt-4 max-w-350 mx-auto">
        {practiceAreas.map((area, index) => (
          <a
            key={index}
            href={area.link}
            // `group` enables the hover state to trigger the inner `after:` animation
            className="group outline-none flex justify-center"
          >
            <div
              className="
                relative overflow-hidden flex flex-col justify-center items-center text-center
                bg-[#efece3] md:w-full w-70 max-w-100 md:h-112.5 h-90 md:gap-5 gap-1 md:p-6 p-4
                
                /* Shine Animation Effect mapped from your CSS */
                after:content-[''] after:absolute after:top-0 after:left-[-120%] 
                after:h-full after:w-[60%] after:bg-linear-to-r after:from-white/0 after:to-white/40 
                after:skew-x-[-45deg] after:transition-all after:duration-1200 after:ease-in-out
                group-hover:after:left-[130%]
              "
            >
              <img
                src={area.icon}
                alt={`${area.title} icon`}
                className="w-[30%] mb-6"
              />
              <h5 className="md:text-[16px] text-sm md:tracking-[1.7px] tracking-wide uppercase font-semibold text-gray-900">
                {area.title}
              </h5>
              <p className="md:text-[14px] text-[13px] font-light text-[#777] w-full md:w-[90%] m-0">
                {area.desc}
              </p>

              {/* Uses your CSS variable or falls back to a Tailwind blue if the variable is missing */}
              <span className="md:text-[14px] text-[13px] font-medium text-black hover:underline duration-200">
                LEARN MORE <i className="fa-solid fa-arrow-right-long ml-1"></i>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default PracticeAreaCards;
