import React from "react";
// Change the import to this:
import MarqueeComponent from "react-fast-marquee";

// Force unwrap the component if your bundler wrapped it in an object
const Marquee = (MarqueeComponent as any).default || MarqueeComponent;

interface TickerTapeProps {
  items: string[];
  speed?: number; // Optional: default speed is 50
  pauseOnHover?: boolean; // Optional: default is true
}

const TickerTape: React.FC<TickerTapeProps> = ({
  items,
  speed = 40,
  pauseOnHover = true,
}) => {
  return (
    // Wrapper div controls the background color and padding using Tailwind
    <div className="w-full bg-amber-400 text-white py-3 overflow-hidden">
      <Marquee
        speed={speed}
        pauseOnHover={pauseOnHover}
        gradient={false} // Set to true if you want faded edges
      >
        {items.map((text, index) => (
          <span
            key={index}
            className="inline-block px-8 text-sm font-medium tracking-wide"
          >
            {text}
            {/* Optional: Add a bullet point or separator between items */}
            <span className="mx-8 text-white">•</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default TickerTape;
