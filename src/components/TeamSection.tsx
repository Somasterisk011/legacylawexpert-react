import TeamCard from "./TeamCard";
import Image01 from "../assets/images/team01.webp";
import Image02 from "../assets/images/team02.webp";
import Image03 from "../assets/images/team03.webp";
import Image04 from "../assets/images/team04.webp";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";

const TeamSection = () => {
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [
      Autoplay({
        delay: 3000,
        stopOnMouseEnter: true,
        stopOnInteraction: false,
      }),
    ],
  );
  const teamMembers = [
    {
      title: "Sarada Prasanna Mohapatra",
      image: Image01,
      designation: "Advocate",
      description:
        "Experienced in handling civil, criminal, property, and family law matters with professionalism, integrity, and client-focused legal representation. Also provides practical legal solutions for businesses, including contracts, compliance, commercial disputes, and corporate documentation.",
    },
    {
      title: "Suchismita Mohapatra",
      image: Image02,
      designation: "Advocate",
      description:
        "Dedicated to representing clients in court with thorough legal preparation, strategic advocacy, and a commitment to protecting their rights. Provides legal representation for property disputes, land ownership issues, title verification, partition matters, property documentation, and other real estate legal matters.",
    },
    {
      title: "Sriram Bhol",
      image: Image03,
      designation: "Advocate",
      description:
        "Assists clients with legal documentation, agreements, legal notices, and advisory support through clear guidance and reliable legal assistance. Provides legal representation for criminal defense, bail applications, FIR-related matters, and court proceedings, ensuring client's legal rights are protected.",
    },
    {
      title: "Aruna Batu",
      image: Image04,
      designation: "Advocate",
      description:
        "Helping clients safeguard their property rights through reliable legal guidance and effective dispute resolution. Offering compassionate legal support for family disputes while protecting your rights and best interests. Standing for justice by protecting individual rights through ethical advocacy and dedicated legal representation.",
    },
  ];
  return (
    <div className=" px-10 py-10 bg-gray-300 dark:bg-gray-800">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className=" flex">
          {teamMembers.map((member) => (
            <div key={member.title} className="flex-[0_0_100%] px-4 ">
              <TeamCard
                title={member.title}
                image={member.image}
                designation={member.designation}
                description={member.description}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
