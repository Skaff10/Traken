import Image from "next/image";
import Link from "next/link";
import Carousel from "@/components/Carousel";

import CategoryBanner from "@/components/CategoryBanner";
import MaterialBanner from "@/components/MaterialBanner";
import BrandBanners from "@/components/BrandBanners";

const Page = () => {
  const carouselData = [
    {
      id: 2,
      src: "/images/whitenbg/iphone-14-pro.jpg",
      alt: "iPhone 14 Pro Case",
      title: "iPhone 14 Pro Case",
      subtitle: "Premium Protection, Zero Bulk",
    },
    {
      id: 3,
      src: "/images/whitenbg/iphone.jpg",
      alt: "iPhone Case",
      title: "iPhone Case",
      subtitle: "Clean. Minimal. Protective.",
    },
    {
      id: 4,
      src: "/images/whitenbg/iphone14promax.jpg",
      alt: "iPhone 14 Pro Max Case",
      title: "iPhone 14 Pro Max Case",
      subtitle: "Full Coverage for Your Flagship",
    },
    {
      id: 5,
      src: "/images/whitenbg/laptop2.avif",
      alt: "Laptop Sleeve",
      title: "Laptop Sleeve",
      subtitle: "Carry Your Work in Style",
    },
    {
      id: 6,
      src: "/images/whitenbg/laptop3.jpg",
      alt: "Laptop Case",
      title: "Laptop Case",
      subtitle: "Rugged Protection for Every Journey",
    },
  ];
  return (
    <div className="w-full bg-light min-h-screen flex flex-col ">
      {/* Hero Section */}
      <div className="relative h-screen w-full flex flex-col items-center justify-center">
        {/* Background image */}
        <Image
          src="/images/hero.png"
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">
            Tech Worth Carrying
          </h1>
          <p className="mt-4 text-lg max-w-sm md:max-w-7xl md:text-xl text-center">
            Shop the latest laptops, smartphones, and accessories built for the
            way you work and live.
          </p>
          <Link href="/phone" className="mt-10 px-8 py-3.5 bg-white text-dark hover:bg-light transition-all duration-300 transform hover:scale-105 active:scale-95 text-base font-bold rounded-full shadow-md cursor-pointer text-center">
            Explore Products
          </Link>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="py-20 w-full   flex flex-col items-center">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark  text-center font-sans">
          Gear You'll Love
        </h2>
        <Carousel items={carouselData} />
      </div>

      {/* Trust Banner Section */}
      <div className="w-full flex justify-center px-4 md:px-6 pb-12">
        <div className="relative w-full max-w-[1400px] h-[380px] md:h-[480px] lg:h-[520px] rounded-3xl overflow-hidden flex items-center justify-center shadow-lg">
          {/* Background image */}
          <Image
            src="/images/trust.jpg"
            alt="Trusted by Heroes"
            fill
            sizes="(max-w-1280px) 100vw, 1280px"
            className="object-cover"
            priority
          />
          {/* Overlay to ensure high text contrast and legibility */}
          <div className="absolute inset-0 bg-black/15" />

          {/* Overlay Content */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 text-white max-w-2xl">
            {/* Rating Stars */}
            <div className="flex gap-1 mb-3 text-amber-400 text-xl  md:text-4xl">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>
            {/* Review text */}
            <span className="text-sm md:text-base font-bold tracking-widest uppercase mb-2">
              1700+ 5-Star Reviews
            </span>
            {/* Headline */}
            <h2 className="text-3xl md:text-5xl  font-bold tracking-tight mb-8 leading-tight">
              Trusted by Heroes Like YOU
            </h2>
            {/* Action Button */}
            <Link href="/product" className="px-8 py-3.5 bg-white text-dark hover:bg-light transition-all duration-300 transform hover:scale-105 active:scale-95 text-base font-bold rounded-full shadow-md cursor-pointer text-center">
              Shop Best Seller
            </Link>
          </div>
        </div>
      </div>
      <div className="pb-10 w-full  flex flex-col items-center ">
        <div className="max-w-[1430px] w-full  md:p-0 ">
          <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark  text-center font-sans">
            Shop By Category
          </h2>
          <CategoryBanner />
          <section className="w-full px-4 py-8">
            <div className="flex flex-col gap-4">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Text Card — appears second on mobile, first on desktop */}
                <div className="shadow-xl order-2 md:order-1 bg-white rounded-b-2xl md:rounded-b-none md:rounded-l-2xl flex flex-col items-center justify-center text-center p-10 min-h-[320px]">
                  <p className="text-sm font-semibold text-black mb-1">
                    Designed to Stand Out
                  </p>
                  <h2 className="text-4xl font-black text-black leading-tight mb-5">
                    Stellar Orange
                    <br />
                    Collection
                  </h2>
                  <Link href="/product" className="bg-black text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-neutral-800 transition-colors">
                    Shop Now
                  </Link>
                </div>

                {/* Image — appears first on mobile, second on desktop */}
                <div className="order-1 md:order-2 rounded-t-2xl md:rounded-t-none md:rounded-r-2xl overflow-hidden min-h-[320px]">
                  <img
                    src="/topright.webp"
                    alt="Stellar Orange Collection"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image — first in both layouts, no reordering needed */}
                <div className="rounded-t-2xl md:rounded-t-none md:rounded-l-2xl overflow-hidden min-h-[320px]">
                  <img
                    src="/bottomleft.webp"
                    alt="AirTag Accessories"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Text Card — second in both layouts */}
                <div className="bg-white shadow-xl rounded-b-2xl md:rounded-b-none md:rounded-r-2xl flex flex-col items-center justify-center text-center p-10 min-h-[320px]">
                  <p className="text-sm font-semibold text-black mb-1">
                    Do More with AirTag
                  </p>
                  <h2 className="text-4xl font-black text-black leading-tight mb-5">
                    AirTag
                    <br />
                    Accessories
                  </h2>
                  <Link href="/product" className="bg-black text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-neutral-800 transition-colors">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          </section>
          <div className="flex flex-col items-center w-full mt-4">
            <p className="px-5 text-center text-lg md:text-xl mb-4 max-w-5xl ">
              "We create products to keep the modern nomad charged, protected,
              and organized on the go. Purposeful design and the requisite
              materials are at the core of everything we do."
            </p>
            <p className="font-bold text-center text-xl">
              - Claire, TRAKEN Co-founder
            </p>
          </div>
          <section className="px-4 mt-6">
            <MaterialBanner />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2">
              {/* Image — first in both layouts, no reordering needed */}
              <div className="rounded-t-2xl md:rounded-t-none md:rounded-l-2xl overflow-hidden min-h-[320px]">
                <img
                  src="/images/phones/iphone-15.jpg"
                  alt="AirTag Accessories"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Card — second in both layouts */}
              <div className="shadow-lg bg-white rounded-b-2xl md:rounded-r-2xl flex flex-col items-center justify-center text-center p-10 min-h-[320px]">
                <p className="text-sm font-semibold text-black mb-1"></p>
                <h2 className="text-4xl font-black text-black leading-tight mb-5">
                  Quality. Character. Tradition.
                </h2>
                <Link href="/product" className="bg-black text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-neutral-800 transition-colors">
                  Shop Now
                </Link>
              </div>
            </div>
          </section>
          <section>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-8 mb-4  leading-tight text-center">Explore More</h2>
            <BrandBanners />
          </section>
        </div>
      </div>
    </div>
  );
};

export default Page;
