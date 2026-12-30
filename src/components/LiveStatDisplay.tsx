import { useEffect, useState } from "react";

const cases = [
  { state: "Gujarat", count: 7, color: "bg-green-400" },
  { state: "Bengaluru", count: 12, color: "bg-purple-600" },
  { state: "West Bengal", count: 11, color: "bg-red-400" },
  { state: "Uttar Pradesh", count: 5, color: "bg-blue-500" },
  { state: "Odisha", count: 346, color: "bg-amber-700" },
];

const LiveStatDisplay = () => {
  const ITEM_HEIGHT = 44;

  const [items, setItems] = useState(cases);
  const [translateY, setTranslateY] = useState(0);
  const [paused, setPaused] = useState(false);
  const [transition, setTransition] = useState(true);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      // Smooth slide up
      setTransition(true);
      setTranslateY(-ITEM_HEIGHT);

      setTimeout(() => {
        // Instantly rearrange
        setTransition(false);

        setItems((prev) => {
          const copy = [...prev];
          copy.push(copy.shift()!);
          return copy;
        });

        setTranslateY(0);

        // Re-enable transition
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setTransition(true);
          });
        });
      }, 500);
    }, 2000);

    return () => clearInterval(interval);
  }, [paused]);

  return (
    <div className="">
      <div className=" bg-white dark:bg-black border-white dark:border-gray-900 border-2 rounded-sm w-full max-h-85 overflow-hidden relative">
        <div className="ticker-card shadow-sm rounded-sm px-8 py-4 bg-on-hover text-white ">
          <div className="ticker-header flex items-center justify-between px-4 py-2 font-bold ">
            <span>State</span>
            <span>Active Cases</span>
          </div>

          <div
            className="overflow-hidden rounded-t-2xl bg-white/25 backdrop-blur-sm border -shadow-lg border-r-3 border-t-2 border-white"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <ul
              style={{
                transform: `translateY(${translateY}px)`,
                transition: transition
                  ? "transform .5s cubic-bezier(.22,.61,.36,1)"
                  : "none",
              }}
            >
              {items.map((item) => (
                <li
                  key={item.state}
                  className="h-11 flex text-shadow-2xs items-center justify-between px-4 border-b border-white/40"
                >
                  <span>{item.state}</span>

                  <span
                    className={`${item.color} grid place-content-center h-7 w-10 rounded-full text-white text-xs`}
                  >
                    {item.count}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="py-1 px-8 text-right italic font-extralight bg-gray-100 text-black md:mb-0 absolute bottom-0 right-0 w-full dark:bg-gray-950 dark:text-white ">
          <code>Email: sarada.law.chamber@gmail.com</code>
          <br />
          <code>Phone: +91 7899469002</code>
        </div>
      </div>
    </div>
  );
};

export default LiveStatDisplay;
