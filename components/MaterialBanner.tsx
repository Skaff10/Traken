// components/MaterialBanner.tsx
"use client";

import Link from "next/link";

const MaterialBanner = () => {
  return (
    <div className=" relative w-full max-w-[1400px] rounded-2xl overflow-hidden aspect-square md:aspect-16/5">
      {/* Video */}
      <video
        src="/videos/vid3.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Label */}
      <div className="absolute inset-0 flex flex-col gap-10 items-center justify-center">
        <h2 className="text-light text-2xl md:text-4xl font-bold tracking-tight">
          Built For Your Adventure
        </h2>
        <Link href="/product" className="bg-light text-dark text-sm font-medium px-6 py-2.5 rounded-full hover:bg-[#e1e1e1] hover:scale-105 active:scale-95 transition-all duration-300">
          Shop Now
        </Link>
      </div>
    </div>
  );
};

export default MaterialBanner;
