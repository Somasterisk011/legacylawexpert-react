import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { GoLaw } from "react-icons/go";

interface HeroSlide {
  image: string;
  title: string;
  description: string;
}

const slides: HeroSlide[] = [
  {
    image: "/images/home_banner3.webp",
    title: "Guiding You Through Every Legal Step",
    description: "Support you can rely on, answers you can trust.",
  },
  {
    image: "/images/home_banner2.webp",
    title: "Powerful Legal Support",
    description: "Focused on your rights. Driven by your success.",
  },
  {
    image: "/images/home_banner1.webp",
    title: "Smart Legal Help",
    description: "Clear advice that protects your peace of mind.",
  },
];
const Hero = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 7000, stopOnInteraction: false })],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = (index: number) => {
    emblaApi?.scrollTo(index);
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-neutral-900"
      aria-label="Legal services highlights"
    >
      {/* Carousel viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className="relative min-w-0 flex-[0_0_100%]"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              {/* Background image */}
              <div
                className="relative flex min-h-[520px] items-center bg-cover bg-center bg-no-repeat sm:min-h-[600px] lg:min-h-[700px]"
                style={{ backgroundImage: `url("${slide.image}")` }}
              >
                {/* Dark overlay for text contrast */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Slide content */}
                <div className="container relative mt-50 z-10 px-12 w-full">
                  <div className="max-w-xl text-left text-white">
                    <p className="md:mb-2 mb-1 text-xs font-semibold uppercase md:tracking-[0.2em] text-[#C7A15B] sm:text-sm">
                      Legacy Law Expert
                    </p>

                    <h1 className="md:mb-2 mb-1 text-2xl font-bold font-body leading-tight sm:text-2xl md:text-3xl lg:text-5xl tracking-wide">
                      {slide.title}
                    </h1>

                    <p className="lg:mb-8 mb-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                      {slide.description}
                    </p>

                    <a
                      href="#contact"
                      className="w-full md:w-fit relative isolate inline-flex items-center justify-center
                      overflow-visible rounded-full bg-[#C7A15B] px-6 py-3.5
                      text-xs font-semibold text-white shadow-lg
                      transition-colors duration-300 hover:bg-[#ad8746]
                      focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-[#C7A15B] focus-visible:ring-offset-2
                      sm:px-8 sm:text-sm"
                    >
                      <span className="relative z-10 mr-2 text-lg font-extrabold">
                        <GoLaw />
                      </span>
                      <span className="relative z-10">Book a Consultation</span>

                      <span className="relative z-10 ml-2" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 sm:bottom-8">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={selectedIndex === index ? "true" : undefined}
            className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C7A15B] focus:ring-offset-2 focus:ring-offset-black ${
              selectedIndex === index
                ? "w-8 bg-[#C7A15B]"
                : "w-2.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
