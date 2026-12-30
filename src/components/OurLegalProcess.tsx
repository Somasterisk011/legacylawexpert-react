import { useState } from "react";

const processSteps = [
  {
    number: "01",
    title: "Initial Consultation",
    shortTitle: "Consultation",
    description:
      "We listen to your concerns, understand your situation, and identify the legal assistance you may need.",
    details: [
      "Understand your legal concerns",
      "Discuss your objectives",
      "Identify immediate priorities",
    ],
  },
  {
    number: "02",
    title: "Case Assessment",
    shortTitle: "Assessment",
    description:
      "We review the available facts and identify relevant legal issues, potential options, and important considerations.",
    details: [
      "Understand the facts and timeline",
      "Identify relevant legal issues",
      "Discuss potential options and risks",
    ],
  },
  {
    number: "03",
    title: "Document Review",
    shortTitle: "Documents",
    description:
      "We examine relevant documents and records to help establish the facts and determine the next steps.",
    details: [
      "Review relevant documents",
      "Identify missing information",
      "Organize supporting evidence",
    ],
  },
  {
    number: "04",
    title: "Legal Strategy",
    shortTitle: "Strategy",
    description:
      "We discuss an appropriate course of action based on your circumstances, applicable law, and available remedies.",
    details: [
      "Discuss the proposed approach",
      "Explain procedural requirements",
      "Clarify responsibilities and next steps",
    ],
  },
  {
    number: "05",
    title: "Legal Action",
    shortTitle: "Representation",
    description:
      "Where instructed and appropriate, we assist with notices, filings, negotiations, or court representation.",
    details: [
      "Prepare necessary legal documents",
      "Assist with applicable filings",
      "Provide updates on proceedings",
    ],
  },
  {
    number: "06",
    title: "Resolution & Guidance",
    shortTitle: "Next Steps",
    description:
      "We explain developments, communicate available outcomes, and guide you on further steps as appropriate.",
    details: [
      "Explain the current outcome or status",
      "Discuss any further legal remedies",
      "Clarify continuing obligations",
    ],
  },
];

export default function OurLegalProcess() {
  const [activeStep, setActiveStep] = useState(0);

  const progress = (activeStep / (processSteps.length - 1)) * 100;
  const selected = processSteps[activeStep];

  return (
    <section className="legal-process shadow-2xl shadow-blue-300 px-8 py-8 sm:px-6 lg:px-8 lg:py-24 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="md:mb-3 md:text-sm text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A15B]">
            A Clear Path Forward
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-black dark:text-white">
            Our Legal Process
          </h2>

          <p className="md:mt-5 mt-1 leading-7 text-gray-600 dark:text-neutral-400 md:text-base text-xs">
            A clear path from your first call to resolution.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="relative hidden md:block">
          {/* Inactive progress track */}
          <div className="absolute left-[8.333%] right-[8.333%] top-7 h-[3px] rounded-full bg-gray-200 dark:bg-gray-600" />

          {/* Animated progress */}
          <div
            className="absolute left-[8.333%] top-7 h-[3px] rounded-full bg-[#C7A15B] transition-[width] duration-700 ease-in-out"
            style={{
              width: `${(progress * 83.334) / 100}%`,
            }}
          />

          <div className="relative grid grid-cols-6 gap-3">
            {processSteps.map((step, index) => {
              const isActive = activeStep === index;
              const isComplete = index < activeStep;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  className={`group flex min-w-0 flex-col items-center rounded-xl px-2 pb-4 pt-0 text-center transition-all duration-300 ${
                    isActive ? "scale-[1.04]" : "hover:-translate-y-1"
                  }`}
                >
                  {/* Timeline node */}
                  <span
                    className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-500 ${
                      isActive
                        ? "scale-110 border-[#C7A15B] bg-[#C7A15B] text-white shadow-lg shadow-[#C7A15B]/25"
                        : isComplete
                          ? "border-[#C7A15B] bg-[#C7A15B] text-white"
                          : "border-gray-300 bg-white dark:bg-neutral-800 dark:text-white text-gray-500 group-hover:border-[#C7A15B]"
                    }`}
                  >
                    {isComplete ? "✓" : step.number}
                  </span>

                  <span
                    className={`mt-5 text-sm font-semibold leading-5 transition-colors ${
                      isActive
                        ? "text-[#B28B45]"
                        : "text-gray-600 dark:text-neutral-400"
                    }`}
                  >
                    {step.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="relative md:hidden">
          <div className="absolute bottom-8 left-[19px] top-5 w-[3px] rounded-full bg-gray-200" />

          <div
            className="absolute left-[19px] top-5 w-[3px] rounded-full bg-[#C7A15B] transition-[height] duration-700 ease-in-out"
            style={{
              height: `${(activeStep / (processSteps.length - 1)) * 100}%`,
              maxHeight: "calc(100% - 40px)",
            }}
          />

          <div className="relative space-y-3">
            {processSteps.map((step, index) => {
              const isActive = activeStep === index;
              const isComplete = index < activeStep;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  className={`relative flex w-full items-start gap-4 rounded-xl p-3 text-left transition-all duration-300 ${
                    isActive
                      ? "scale-[1.01] border border-[#C7A15B]/40  bg-[#C7A15B]/10 shadow-sm"
                      : "border border-transparent"
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                      isActive || isComplete
                        ? "border-[#C7A15B] bg-[#C7A15B] text-white"
                        : "border-gray-300 bg-white text-gray-500"
                    }`}
                  >
                    {isComplete ? "✓" : step.number}
                  </span>

                  <span className="min-w-0 flex-1 pt-1">
                    <span className="block font-semibold">{step.title}</span>

                    {isActive && (
                      <span className="mt-2 block text-sm leading-6 text-gray-600">
                        {step.description}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected step details — desktop */}
        <div
          key={selected.number}
          className="process-details mt-10 hidden overflow-hidden rounded-2xl border border-[#C7A15B]/25 bg-white shadow-sm md:block"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="bg-[#C7A15B]/10 p-8 lg:p-10">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#A9823D]">
                Step {selected.number} of 06
              </p>

              <h3 className="mt-4 text-2xl font-bold text-gray-900 lg:text-3xl">
                {selected.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {selected.description}
              </p>
            </div>

            <div className="p-8 lg:p-10">
              <h4 className="text-lg font-semibold text-gray-900">
                What this stage involves
              </h4>

              <ul className="mt-5 space-y-4">
                {selected.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-3 text-gray-600"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C7A15B]/15 text-xs font-bold text-[#A9823D]">
                      ✓
                    </span>
                    <span className="leading-6">{detail}</span>
                  </li>
                ))}
              </ul>

              {/* Previous / next controls */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((current) => current - 1)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-[#C7A15B] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ← Previous
                </button>

                <span className="text-sm text-gray-500">
                  {activeStep + 1} / {processSteps.length}
                </span>

                <button
                  type="button"
                  disabled={activeStep === processSteps.length - 1}
                  onClick={() => setActiveStep((current) => current + 1)}
                  className="rounded-lg bg-[#C7A15B] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#AE8846] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next Step →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile selected-step details */}
        <div
          key={`mobile-${selected.number}`}
          className="process-details mt-6 rounded-xl border border-[#C7A15B]/25 bg-white p-5 shadow-sm md:hidden"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A9823D]">
            Step {selected.number} of 06
          </p>

          <h3 className="mt-2 text-xl font-bold text-gray-900">
            {selected.title}
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            {selected.description}
          </p>

          <ul className="mt-4 space-y-3">
            {selected.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2 text-sm text-gray-600"
              >
                <span className="text-[#C7A15B]">✓</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((current) => current - 1)}
              className="text-sm font-semibold text-gray-700 disabled:opacity-40"
            >
              ← Previous
            </button>

            <button
              type="button"
              disabled={activeStep === processSteps.length - 1}
              onClick={() => setActiveStep((current) => current + 1)}
              className="rounded-lg bg-[#C7A15B] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-gray-500">
          The process may vary according to the nature of the matter, applicable
          law, and the stage of the proceedings. Outcomes and timelines cannot
          be guaranteed.
        </p>
      </div>
    </section>
  );
}
