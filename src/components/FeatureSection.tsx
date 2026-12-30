import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import FeatureImage from "../assets/images/lawyer-cover.webp";
import { FaScaleBalanced } from "react-icons/fa6";
import { ShieldCheck, MapPin } from "lucide-react";
import { MdWhatsapp } from "react-icons/md";
import ContactForm from "./ContactForm";

interface AchievementsProps {
  id: number;
  title: string;
  count: number;
}

const badges = [
  { label: "Legal Excellence", icon: FaScaleBalanced },
  { label: "Client Focused", icon: ShieldCheck },
  { label: "Across India", icon: MapPin },
];
const achievements: AchievementsProps[] = [
  {
    id: 1,
    title: "Combined Legal Expertise",
    count: 9.5,
  },
  {
    id: 2,
    title: "Cases Successfully Handled",
    count: 126,
  },
  {
    id: 3,
    title: "Clients Positive Feedback",
    count: 340,
  },
  {
    id: 4,
    title: "Clients Served Across India",
    count: 384,
  },
];

const FeatureSection = () => {
  return (
    <>
      <div className="md:px-10 px-8 py-10 pb-20 flex flex-col-reverse md:flex-row md:gap-12 gap-0 justify-between items-start w-full relative bg-white dark:bg-black">
        <div className=" md:w-2/3 w-full flex flex-col gap-5 justify-between pt-3">
          <p className="text-justify indent-10 first-letter:text-xl first-letter:font-bold md:first-letter:text-3xl md:text-2xl/loose text-base/relaxed text-gray-600 dark:text-gray-200 md:tracking-normal tracking-wide font-head">
            Every client who walks through our doors brings a unique challenge,
            a personal story, and the hope of finding the right legal guidance.
            That responsibility has shaped the journey of{" "}
            <span className="font-bold">Legacy Law Expert</span> from the very
            beginning. Today, we proudly represent clients across Odisha and
            other states of India, handling a wide range of legal matters with
            professionalism, transparency, and genuine dedication. Our greatest
            achievement is not just the cases we handle, but it's the trust we
            continue to earn from each client.
          </p>

          {/* badge section */}
          <div className="flex flex-wrap items-center lg:gap-7 gap-3">
            {badges.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full
            border border-[#C7A15B]/70 lg:px-8 py-2 px-4
            md:text-sm text-xs font-medium text-gray-700
            transition-colors duration-300
            hover:bg-[#C7A15B]/10
            dark:text-gray-200
            dark:hover:bg-[#C7A15B]/15
            bg-amber-400/20 flex-row-reverse"
              >
                <Icon
                  className="shrink-0 text-[#C7A15B]"
                  size={16}
                  aria-hidden="true"
                />
                {label}
              </span>
            ))}
          </div>

          {/* stat counting section */}
          <div className="achievements grid grid-cols-2 md:grid-cols-4 md:place-items-center gap-2 gap-y-3 lg:mt-5 mt-4">
            {achievements.map((achievement) => (
              <div
                className="achievement space-y-2 px-2 md:px-0"
                key={achievement.id}
              >
                <h3 className="lg:text-3xl md:text-2xl sm:text-xl text-lg font-extrabold font[--font-head] text-stat-gradient">
                  {achievement.count}+
                </h3>
                <p className="md:text-sm text-xs font-extralight">
                  {achievement.title}
                </p>
              </div>
            ))}
          </div>

          <span className="relative text-xl italic text-gray-500 border px-10 py-5 border-gray-100 rounded-md bg-gray-500/10 mt-5 shadow-2xl">
            <FaQuoteLeft className="absolute top-2 left-5 text-(--primary)" />
            <p className="text-base italic text-gray-500 dark:dark:text-gray-200 md:text-xl/relaxed md:tracking-widest text-center md:indent-10 indent-5 w-[95%]">
              Every legal matter tells a story. Our role is to help you write
              its strongest next chapter.
              <br />
              <strong className="text-sm md:text-base">
                - Legacy Law Expert
              </strong>
            </p>
            <FaQuoteRight className="absolute bottom-2 right-5 text-(--primary)" />
          </span>
        </div>

        <div className="md:w-1/3 w-full overflow-hidden rounded-md">
          <img src={FeatureImage} alt="Feature Image" className="w-cover" />
        </div>
      </div>

      <div
        className="md:py-20 relative bg-linear-to-b from-white from-0% via-amber-100 via-10% to-(--secondary)/70 to-100% dark:from-black dark:from-0% dark:via-slate-950 dark:via-20% dark:to-(--secondary)/80 dark:to-100%"
        data-aos="fade-up"
        data-aos-delay="250"
        id="contact"
      >
        <h2 className="my-4 text-center font-head text-2xl font-bold md:text-4xl">
          Get in Touch
        </h2>

        <p className="mb-4 text-center text-base text-gray-500 md:text-xl md:tracking-wider">
          Have questions about your legal matter? <br />
          Contact us through the form and we’ll provide the clarity and
          direction you need.
        </p>

        <div className="whatsaap-btn grid place-items-center">
          <a
            href="https://wa.me/917899469002?text=Welcome%20to%20Legacy%20Law%20Experts.%20We'll%20happy%20to%20help%20you!"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-12 inline-flex items-center gap-2 rounded-full bg-green-500 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-green-700"
            data-aos="fade-left"
            data-aos-delay="175"
          >
            <MdWhatsapp className="md:text-2xl text-lg" />
            <strong>Chat on WhatsApp</strong>
            <span className="relative z-10 ml-2" aria-hidden="true">
              →
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 place-items-center gap-10 md:gap-0">
          <div
            className="flex flex-col items-center md:pl-12 px-8 col-span-1"
            data-aos="fade-right"
            data-aos-delay="150"
          >
            <img
              src="/images/home_illustration2.png"
              alt="Our vision illustration image"
              className="h-auto w-full max-w-md object-contain"
            />
          </div>

          <div className="flex flex-col md:pl-16 mx-8 items-center col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
};

export default FeatureSection;
