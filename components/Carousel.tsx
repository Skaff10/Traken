"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface CarouselItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

interface CarouselProps {
  items: CarouselItem[];
}

import Link from "next/link";

const CarouselCard = ({
  src,
  alt,
  title,
  subtitle,
}: Omit<CarouselItem, "id">) => {
  return (
    <Link href="/product" className="flex flex-col max-w-7xl w-[280px] lg:w-[500px] shrink-0 select-none cursor-pointer">
      {/* Image Card */}
      <div className="relative w-full aspect-square rounded-3xl flex items-center justify-center bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.08)] border border-[#e8e8e8]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="280px"
          className="object-contain p-6 pointer-events-none"
        />
      </div>

      {/* Text */}
      <div className="mt-4 w-full px-1 text-center">
        <h2 className="text-[20px] font-bold text-dark leading-snug">
          {title}
        </h2>
        <p className="text-[14px] text-dark/65 mt-0.5">{subtitle}</p>
      </div>
    </Link>
  );
};

const Carousel = ({ items }: CarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(true);

  const updateScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftBtn(scrollLeft > 5);
      setShowRightBtn(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", updateScrollButtons);
      // Run initial check after standard render delay to let styles apply
      const timer = setTimeout(updateScrollButtons, 100);
      window.addEventListener("resize", updateScrollButtons);

      return () => {
        el.removeEventListener("scroll", updateScrollButtons);
        window.removeEventListener("resize", updateScrollButtons);
        clearTimeout(timer);
      };
    }
  }, [items]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const cardWidth = 280;
      const gap = 40; // gap-10 is 40px
      const scrollStep = cardWidth + gap;

      // Calculate how many items fit in the viewport, default to 1 if small
      const itemsInView = Math.floor(clientWidth / scrollStep) || 1;
      const scrollAmount =
        direction === "left"
          ? -scrollStep * itemsInView
          : scrollStep * itemsInView;

      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full  md:max-w-8xl px-18 md:px-12 group">
      {/* Left button */}
      {showLeftBtn && (
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-1 md:left-2 top-[140px] md:top-[250px] -translate-y-1/2 z-20 flex items-center justify-center w-12 h-12 rounded-full bg-dark hover:bg-dark/80 border border-dark/20 text-white backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Previous items"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-10 pb-6 w-full scrollbar-none scroll-smooth snap-x snap-mandatory"
      >
        {items.map((item) => (
          <div key={item.id} className="snap-start">
            <CarouselCard
              src={item.src}
              alt={item.alt}
              title={item.title}
              subtitle={item.subtitle}
            />
          </div>
        ))}
      </div>

      {/* Right button */}
      {showRightBtn && (
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-1 md:right-2 top-[140px] md:top-[250px] -translate-y-1/2 z-20 flex items-center justify-center w-12 h-12 rounded-full bg-dark hover:bg-dark/80 border border-dark/20 text-white backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Next items"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default Carousel;
