// components/MaterialBanner.tsx
"use client";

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
        <button className="bg-light text-dark text-sm font-medium px-6 py-2.5 rounded-full hover:bg-neutral-800 transition-colors">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default MaterialBanner;
