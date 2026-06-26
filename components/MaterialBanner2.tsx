// components/MaterialBanner.tsx
"use client";

const MaterialBanner2 = () => {
  return (
    <div className=" relative w-full max-w-[1400px] rounded-2xl overflow-hidden aspect-square md:aspect-16/5">
      {/* Video */}
      <video
        src="/videos/vid2.mp4"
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
          The Power of Pro
        </h2>
      </div>
    </div>
  );
};

export default MaterialBanner2;
