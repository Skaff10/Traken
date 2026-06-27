"use client";

import { useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import MaterialBanner2 from "@/components/MaterialBanner2";
import { getProductById } from "@/lib/products";
import { useCart } from "@/context/CartContext";

function ProductPageInner() {
  const params = useSearchParams();
  const id = params.get("id") ?? "iphone-17-pro-max";
  const product = getProductById(id);

  // Fallback to default product if not found
  const p = product ?? getProductById("iphone-17-pro-max")!;

  const colors = p.colors ?? [];
  const storage = p.storage ?? [];

  const [activeColor, setActiveColor] = useState(0);
  const [activeStorage, setActiveStorage] = useState(storage[0] ?? "");
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [moreInfoOpen, setMoreInfoOpen] = useState(false);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [addedAnim, setAddedAnim] = useState(false);
  const moreInfoRef = useRef<HTMLDivElement>(null);

  const { addToCart } = useCart();

  const currentImage = colors[activeColor]?.image ?? p.image;

  const handleAddToCart = () => {
    addToCart({
      productId: p.id,
      name: p.name,
      price: p.price,
      image: currentImage,
      color: colors[activeColor]?.name,
      storage: activeStorage || undefined,
    });
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1800);
  };

  return (
    <div className="min-h-screen mt-35 md:mt-40 flex flex-col items-center py-6 md:py-10 px-4">
      {/* Product Section */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-full max-w-[1200px] justify-center items-center md:items-start">
        {/* LEFT: Thumbs + Main Image */}
        <div className="flex flex-col-reverse md:flex-row gap-4 shrink-0 w-full md:w-auto items-center">
          {/* Thumbnails */}
          {colors.length > 1 && (
            <div className="flex flex-row md:flex-col gap-4 md:gap-10 justify-center">
              {colors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setActiveColor(i)}
                  className={`w-[56px] h-[56px] md:w-[72px] md:h-[72px] overflow-hidden transition-opacity duration-200 ${
                    activeColor === i
                      ? "opacity-100"
                      : "opacity-50 hover:opacity-75"
                  }`}
                >
                  <Image
                    src={c.image}
                    alt={c.name}
                    width={72}
                    height={72}
                    className="object-contain w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main Image */}
          <div className="w-[280px] h-[350px] md:w-[420px] md:h-[520px] flex items-center justify-center">
            <Image
              src={currentImage}
              alt={p.name}
              width={420}
              height={520}
              className="object-contain w-full h-full transition-opacity duration-300"
              priority
            />
          </div>
        </div>

        {/* RIGHT: Product Info */}
        <div className="bg-white rounded-2xl w-full md:max-w-xl p-5 md:p-8 flex flex-col gap-4 md:gap-5 shadow-sm">
          {/* Reviews */}
          <div className="flex items-center gap-1">
            <span className="text-[#f5a623] text-sm">★★★★★</span>
            <span className="text-sm text-[#555] underline cursor-pointer ml-1">
              2,140 Reviews
            </span>
          </div>

          {/* Title + Price */}
          <div className="flex justify-between items-start">
            <h1 className="text-[22px] md:text-[28px] font-bold tracking-tight leading-tight">
              {p.name}
            </h1>
            <span className="text-[18px] md:text-[22px] font-bold shrink-0 ml-4">
              ${p.price.toLocaleString()}
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-[#555] leading-relaxed">{p.description}</p>

          {/* Storage */}
          {storage.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#888] mb-3">
                Storage
              </p>
              <div className="flex gap-2 flex-wrap">
                {storage.map((s) => (
                  <button
                    key={s}
                    onClick={() => setActiveStorage(s)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border-[1.5px] transition-all duration-150 ${
                      activeStorage === s
                        ? "border-[#111] bg-[#111] text-white"
                        : "border-[#ddd] text-[#111] hover:border-[#999]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Swatches */}
          {colors.length > 0 && (
            <div>
              <p className="text-[15px] font-semibold mb-3">
                Color:{" "}
                <span className="font-normal text-[#555]">
                  {colors[activeColor]?.name}
                </span>
              </p>
              <div className="flex gap-3">
                {colors.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveColor(i)}
                    title={c.name}
                    className={`w-9 h-9 rounded-full transition-all duration-150 ${
                      activeColor === i
                        ? "ring-2 ring-offset-2 ring-[#111]"
                        : "ring-1 ring-offset-0 ring-transparent hover:ring-[#aaa] hover:ring-offset-1"
                    } ${c.border ? "border border-[#ddd]" : ""}`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          <hr className="border-[#eee]" />

          <span className="inline-block self-start bg-[#e6f5ec] text-[#2a7a4b] text-xs font-semibold px-3 py-1.5 rounded-full">
            Duties and Taxes Paid
          </span>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={`w-full font-semibold text-base py-4 rounded-xl cursor-pointer transition-all duration-300 ${
              addedAnim
                ? "bg-[#2a7a4b] text-white scale-[0.98]"
                : "bg-muted text-dark hover:bg-dark hover:text-white"
            }`}
          >
            {addedAnim ? "✓ Added to Cart!" : "Add to Cart"}
          </button>

          {/* Overview Accordion */}
          {p.overview && p.overview.length > 0 && (
            <div className="rounded-2xl border border-[#e5e5e5] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden">
              <button
                onClick={() => setOverviewOpen((prev) => !prev)}
                className="w-full flex items-center gap-3 px-5 py-4 text-left cursor-pointer bg-transparent border-none"
              >
                <span
                  className="text-[13px] text-[#555] transition-transform duration-300"
                  style={{
                    display: "inline-block",
                    transform: overviewOpen ? "rotate(0deg)" : "rotate(-90deg)",
                  }}
                >
                  ▼
                </span>
                <span className="text-[15px] font-bold tracking-tight">
                  Overview
                </span>
              </button>

              <div
                className="transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: overviewOpen ? "320px" : "0px",
                  opacity: overviewOpen ? 1 : 0,
                  overflow: "hidden",
                }}
              >
                <ul className="px-6 pb-5 pt-0 flex flex-col gap-2 list-disc list-inside text-sm text-[#333] leading-relaxed">
                  {p.overview.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                  {p.moreInfo && (
                    <li>
                      <a
                        href="#more-info"
                        onClick={(e) => {
                          e.preventDefault();
                          setMoreInfoOpen(true);
                          setTimeout(() => {
                            moreInfoRef.current?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                          }, 100);
                        }}
                        className="text-[#111] underline underline-offset-2 font-medium hover:text-[#555] transition-colors"
                      >
                        More Info
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Material Banner */}
      <section className="w-full flex flex-col items-center mb-6">
        <MaterialBanner2 />
      </section>

      {/* Lifestyle Images */}
      <div className="w-full flex justify-center pb-3">
        <div className="relative rounded-2xl w-full max-w-[1400px] h-[380px] md:h-[480px] lg:h-[820px] overflow-hidden flex items-center justify-center shadow-lg">
          <Image
            src="/images/phones/iphone-14-pro.jpg"
            alt="Product showcase"
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover scale-100"
            priority
          />
          <div className="absolute inset-0 bg-black/15" />
        </div>
      </div>

      <div className="w-full flex justify-center pb-3">
        <div className="relative rounded-2xl w-full max-w-[1400px] h-[380px] md:h-[480px] lg:h-[520px] overflow-hidden flex items-center justify-center shadow-lg">
          <Image
            src="/images/trust.jpg"
            alt="Trusted by Heroes"
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/15" />
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 text-white max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
              Stay Locked In
            </h2>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center pb-3">
        <div className="relative rounded-2xl w-full max-w-[1400px] h-[380px] md:h-[480px] lg:h-[520px] overflow-hidden flex items-center justify-center shadow-lg">
          <Image
            src="/images/phones/iphone-13promax.jpg"
            alt="Affordable Luxury"
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/15" />
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 text-white max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
              Affordable Luxury
            </h2>
          </div>
        </div>
      </div>

      {/* Bottom Accordions */}
      <div className="w-full max-w-[1460px] flex flex-col gap-3 py-6 md:py-10">
        {/* More Info */}
        {p.moreInfo && p.moreInfo.length > 0 && (
          <div
            ref={moreInfoRef}
            id="more-info"
            className="rounded-2xl bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)] overflow-hidden"
          >
            <button
              onClick={() => setMoreInfoOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer bg-transparent border-none"
            >
              <span className="text-lg md:text-[30px] font-bold tracking-tight">
                More Info
              </span>
              <span
                className="text-xl md:text-[35px] text-[#555] transition-transform duration-300"
                style={{ transform: moreInfoOpen ? "rotate(45deg)" : "rotate(0deg)" }}
              >
                +
              </span>
            </button>
            <div
              className="transition-all duration-300 ease-in-out"
              style={{
                maxHeight: moreInfoOpen ? "600px" : "0px",
                opacity: moreInfoOpen ? 1 : 0,
                overflow: "hidden",
              }}
            >
              <ul className="px-4 md:px-6 pb-6 pt-0 flex flex-col gap-2.5 list-disc list-inside text-sm md:text-lg text-[#333] leading-relaxed">
                {p.moreInfo.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Additional Info / Dimensions */}
        {p.dimensions && p.dimensions.length > 0 && (
          <div className="rounded-2xl bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)] overflow-hidden">
            <button
              onClick={() => setSizeChartOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer bg-transparent border-none"
            >
              <span className="text-lg md:text-[30px] font-bold tracking-tight">
                Additional Info
              </span>
              <span
                className="text-xl md:text-[35px] text-[#555] transition-transform duration-300"
                style={{ transform: sizeChartOpen ? "rotate(45deg)" : "rotate(0deg)" }}
              >
                +
              </span>
            </button>
            <div
              className="transition-all duration-300 ease-in-out"
              style={{
                maxHeight: sizeChartOpen ? "400px" : "0px",
                opacity: sizeChartOpen ? 1 : 0,
                overflow: "hidden",
              }}
            >
              <ul className="px-4 md:px-6 pb-6 pt-0 flex flex-col gap-2.5 list-disc list-inside text-sm md:text-lg text-dark leading-relaxed">
                {p.dimensions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* FAQ */}
        {p.faq && p.faq.length > 0 && (
          <div className="rounded-2xl bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)] overflow-hidden">
            <button
              onClick={() => setFaqOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer bg-transparent border-none"
            >
              <span className="text-lg md:text-[30px] font-bold tracking-tight">
                FAQ
              </span>
              <span
                className="text-xl md:text-[35px] text-[#555] transition-transform duration-300"
                style={{ transform: faqOpen ? "rotate(45deg)" : "rotate(0deg)" }}
              >
                +
              </span>
            </button>
            <div
              className="transition-all duration-300 ease-in-out"
              style={{
                maxHeight: faqOpen ? "600px" : "0px",
                opacity: faqOpen ? 1 : 0,
                overflow: "hidden",
              }}
            >
              <div className="px-6 pb-6 pt-0 flex flex-col gap-4">
                {p.faq.map((faq, i) => (
                  <div key={i}>
                    <p className="text-sm md:text-lg font-semibold text-[#111] mb-1">
                      {faq.q}
                    </p>
                    <p className="text-sm md:text-lg text-[#555] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div className="min-h-screen mt-40 flex items-center justify-center text-gray-400">Loading product…</div>}>
      <ProductPageInner />
    </Suspense>
  );
}
