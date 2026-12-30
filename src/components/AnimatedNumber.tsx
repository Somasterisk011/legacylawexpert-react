import { useEffect, useRef, useState, memo } from "react";
import { useInView } from "react-intersection-observer";

interface AnimatedNumberProps {
  end: number;
  duration?: number;
}

const AnimatedNumber = memo(({ end, duration = 2000 }: AnimatedNumberProps) => {
  const [count, setCount] = useState(0);
  const frame = useRef<number | null>(null);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  useEffect(() => {
    if (!inView) return;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);

      const value = progress * end;

      setCount(Number(value.toFixed(end % 1 ? 1 : 0)));

      if (progress < 1) {
        frame.current = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    frame.current = requestAnimationFrame(animate);

    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [inView, end, duration]);

  return <span ref={ref}>{count}</span>;
});

export default AnimatedNumber;
