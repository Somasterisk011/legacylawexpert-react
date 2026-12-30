import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router";

const practiceAreas = [
  { label: "All Practice Areas", path: "/all-legal-areas" },
  { label: "Civil Litigation", path: "/civil-litigation" },
  { label: "Criminal Defense", path: "/criminal-defence" },
  { label: "Corporate & Business Law", path: "/corporate-business-law" },
  { label: "Banking & Finance Law", path: "/banking-finance-law" },
  { label: "Cyber & Technology Law", path: "/cyber-technology-law" },
  { label: "Taxation Law", path: "/taxation-law" },
  { label: "Medical & Healthcare Law", path: "/healthcare-medical-law" },
  { label: "Education Law", path: "/education-law" },
  { label: "Human Rights Law", path: "/human-rights-law" },
];

const servicePracticeAreas = [
  { id: "p1", label: "Medical Negligence & Malpractice" },
  { id: "p2", label: "Hospital & Clinical Disputes" },
  { id: "p3", label: "Medical Billing & Overcharging Issues" },
  { id: "p4", label: "Insurance & Cashless Treatment Disputes" },
  { id: "p5", label: "Medical Records & Report Issues" },
  { id: "p6", label: "Professional Misconduct & Disciplinary Matters" },
  { id: "p7", label: "Pharmacy & Drug-Related Issues" },
];

interface MobilePracticeDropdownsProps {
  selectedPractice?: string;
  selectedService?: string;
  onServiceChange?: (id: string) => void;
}

export default function MobilePracticeDropdowns({
  selectedPractice = "All Practice Areas",
  selectedService = "p1",
  onServiceChange,
}: MobilePracticeDropdownsProps) {
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const currentService =
    servicePracticeAreas.find((item) => item.id === selectedService) ??
    servicePracticeAreas[0];

  return (
    <div className="block md:hidden">
      {/* Main practice areas */}
      <section id="practice-area-section" className="mb-2">
        <label
          htmlFor="practice-area-toggle"
          className="mb-2 ml-2 block text-lg font-bold text-gray-900 dark:text-gray-100"
        >
          Practice Areas
        </label>

        <div className="relative">
          <button
            id="practice-area-toggle"
            type="button"
            aria-expanded={practiceOpen}
            aria-controls="practice-area-menu"
            onClick={() => setPracticeOpen((open) => !open)}
            className="flex w-full items-center justify-between rounded-xl
              border border-[#C7A15B]/60 bg-white px-4 py-3.5
              text-left text-sm font-medium text-gray-800 shadow-sm
              transition hover:border-[#C7A15B]
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#C7A15B]
              dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            <span>{selectedPractice}</span>
            <ChevronDown
              size={20}
              className={`shrink-0 transition-transform duration-300 ${
                practiceOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {practiceOpen && (
            <ul
              id="practice-area-menu"
              className="absolute left-0 right-0 z-30 mt-2
                max-h-64 overflow-y-auto rounded-xl border
                border-gray-200 bg-white p-1 shadow-xl
                dark:border-gray-700 dark:bg-gray-900"
            >
              {practiceAreas.map((area) => (
                <li key={area.path}>
                  <Link
                    to={area.path}
                    onClick={() => setPracticeOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm
        text-gray-700 transition-colors
        hover:bg-[#C7A15B]/10 hover:text-[#9A742D]
        dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Sub-category areas */}
      <section id="service-practice-section" className="mb-5">
        <label
          htmlFor="service-practice-toggle"
          className="mb-2 ml-2 block text-lg font-bold text-gray-900 dark:text-gray-100"
        >
          Sub-category Areas
        </label>

        <div className="relative">
          <button
            id="service-practice-toggle"
            type="button"
            aria-expanded={serviceOpen}
            aria-controls="service-practice-menu"
            onClick={() => setServiceOpen((open) => !open)}
            className="flex w-full items-center justify-between gap-3
              rounded-xl border border-[#C7A15B]/60 bg-white
              px-4 py-3.5 text-left text-sm font-medium
              text-gray-800 shadow-sm transition
              hover:border-[#C7A15B] focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-[#C7A15B]
              dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            <span>{currentService.label}</span>
            <ChevronDown
              size={20}
              className={`shrink-0 transition-transform duration-300 ${
                serviceOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {serviceOpen && (
            <ul
              id="service-practice-menu"
              className="absolute left-0 right-0 z-30 mt-2
                max-h-64 overflow-y-auto rounded-xl border
                border-gray-200 bg-white p-1 shadow-xl
                dark:border-gray-700 dark:bg-gray-900"
            >
              {servicePracticeAreas.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onServiceChange?.(item.id);
                      setServiceOpen(false);

                      // For standalone use, update the URL hash.
                      if (!onServiceChange) {
                        document.getElementById(item.id)?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }
                    }}
                    className={`block w-full rounded-lg px-4 py-3
                      text-left text-sm transition-colors
                      hover:bg-[#C7A15B]/10 hover:text-[#9A742D]
                      dark:text-gray-200 dark:hover:bg-gray-800 ${
                        currentService.id === item.id
                          ? "bg-[#C7A15B]/10 font-semibold text-[#9A742D]"
                          : "text-gray-700"
                      }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
