import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface OfficialBanner {
  id: string;
  src: string;
  alt: string;
}

const banners: OfficialBanner[] = [
  {
    id: "banner-1",
    src: "/images/help-property-banner.webp",
    alt: "Legacy Law Expert official announcement",
  },
  {
    id: "banner-2",
    src: "/images/help-courtcase-banner.webp",
    alt: "Legacy Law Expert legal awareness banner",
  },
  {
    id: "banner-3",
    src: "/images/help-family-banner.webp",
    alt: "Legacy Law Expert legal services banner",
  },
  {
    id: "banner-4",
    src: "/images/help-contract-banner.webp",
    alt: "Legacy Law Expert legal services banner",
  },
  {
    id: "banner-5",
    src: "/images/help-legalnotice-banner.webp",
    alt: "Legacy Law Expert legal services banner",
  },
];

export default function HelpBannerCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      slidesToScroll: 1,
    },
    [
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;

    const updateCarousel = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    setScrollSnaps(emblaApi.scrollSnapList());
    updateCarousel();

    emblaApi.on("select", updateCarousel);
    emblaApi.on("reInit", updateCarousel);

    return () => {
      emblaApi.off("select", updateCarousel);
      emblaApi.off("reInit", updateCarousel);
    };
  }, [emblaApi]);

  if (banners.length === 0) return null;

  return (
    <section className="bg-white px-8 md:px-12 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-[800px]">
        {/* Section heading */}
        <div className="mb-6 text-center">
          <p className="md:mb-2 md:text-sm text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A15B]">
            Legacy Law Expert
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Official Updates & Announcements
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-gray-600 sm:text-base">
            Stay informed with our latest announcements, legal awareness
            initiatives, and official updates.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            className="overflow-hidden rounded-2xl border border-[#C7A15B]/30 bg-gray-50 shadow-lg"
            ref={emblaRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Official banners"
          >
            <div className="flex touch-pan-y">
              {banners.map((banner) => (
                <div
                  key={banner.id}
                  className="min-w-0 flex-[0_0_100%]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={banner.alt}
                >
                  <img
                    src={banner.src}
                    alt={banner.alt}
                    className="block h-auto max-h-[450px] w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Previous button */}
          {banners.length > 1 && (
            <>
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous banner"
                className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C7A15B]/40 bg-white/95 text-xl text-gray-800 shadow-md transition hover:bg-[#C7A15B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A15B] sm:left-4"
              >
                <span aria-hidden="true">‹</span>
              </button>

              {/* Next button */}
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next banner"
                className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C7A15B]/40 bg-white/95 text-xl text-gray-800 shadow-md transition hover:bg-[#C7A15B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A15B] sm:right-4"
              >
                <span aria-hidden="true">›</span>
              </button>
            </>
          )}
        </div>

        {/* Slide indicators */}
        {scrollSnaps.length > 1 && (
          <div className="mt-5 flex items-center justify-center gap-2">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => scrollTo(index)}
                aria-label={`Go to banner ${index + 1}`}
                aria-current={selectedIndex === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A15B] ${
                  selectedIndex === index
                    ? "w-8 bg-[#C7A15B]"
                    : "w-2.5 bg-gray-300 hover:bg-[#C7A15B]/60"
                }`}
              />
            ))}
          </div>
        )}

        <p className="mt-3 text-center text-xs text-gray-500">
          {selectedIndex + 1} / {scrollSnaps.length || banners.length}
        </p>
      </div>
    </section>
  );
}
