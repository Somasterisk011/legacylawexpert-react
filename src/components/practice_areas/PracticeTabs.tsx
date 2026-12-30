import { useState } from "react";
import type { PracticeTab } from "../../types/practice";
import PracticeContent from "./PracticeContent";

interface PracticeTabsProps {
  tabs: PracticeTab[];
}
export default function PracticeTabs({ tabs }: PracticeTabsProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  const activeContent = tabs.find((tab) => tab.id === activeTab);

  return (
    <section className="w-full py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Sidebar */}
          <aside className="hidden md:block">
            <h3 className="mb-5 text-lg font-bold">Sub-category Areas</h3>

            <div className="flex flex-col gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-4 py-3 text-left transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-[#C7A15B] font-semibold text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-[#C7A15B]/10"
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>
          </aside>

          {/* Content */}
          <main className="md:col-span-3">
            {activeContent && (
              <PracticeContent content={activeContent.content} />
            )}
          </main>
        </div>
      </div>
    </section>
  );
}
