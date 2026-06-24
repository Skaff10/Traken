// components/BrandBanners.tsx
import Image from "next/image";

const banners = [
  {
    image: "/images/extras/herolast1.jpg",
    eyebrow: "We're Committed to 14 Years of Quality Goods",
    heading: "Sustainability",
    cta: "Learn More",
    href: "/about",
  },
  {
    image: "/images/extras/herolast2.jpg",
    eyebrow: "14 Years of Quality Goods ",
    heading: "We Are T R A K E N",
    cta: "Learn More",
    href: "/sustainability",
  },
];

const BrandBanners = () => {
  return (
    <section className="w-full px-4 py-6">
      <div className="flex flex-col sm:flex-row gap-3 max-w-[1400px] mx-auto">
        {banners.map((banner) => (
          <div
            key={banner.heading}
            className="relative flex-1 min-h-[330px] sm:min-h-[450px] rounded-2xl overflow-hidden"
          >
            {/* Background image */}
            <Image
              src={banner.image}
              alt={banner.heading}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30" />

            {/* Text content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6 gap-3">
              <p className="text-sm font-medium tracking-wide drop-shadow">
                {banner.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight drop-shadow-md">
                {banner.heading}
              </h2>
              <a
                href={banner.href}
                className="mt-2 px-6 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-white/90 transition-colors"
              >
                {banner.cta}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrandBanners;
