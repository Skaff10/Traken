"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import MaterialBanner2 from "@/components/MaterialBanner2";

const COLORS = [
  { name: "Silver Titanium", hex: "#C0C0C0", image: "/images/Card/a1.png" },
  { name: "Desert Titanium", hex: "#E87830", image: "/images/Card/a2.png" },
  {
    name: "White Titanium",
    hex: "#F0F0F0",
    image: "/images/Card/a3.png",
    border: true,
  },
];

const STORAGE = ["256 GB", "512 GB", "1 TB"];

const THUMBNAILS = [
  { src: "/images/Card/a1.png", colorIdx: 0 },
  { src: "/images/Card/a2.png", colorIdx: 1 },
  { src: "/images/Card/a3.png", colorIdx: 2 },
];

const OVERVIEW_ITEMS = [
  "A19 Pro chip with 6-core GPU",
  "48MP Fusion camera with 5x Telephoto",
  "Grade 5 Titanium design",
  "6.9-inch Super Retina XDR display",
  "ProMotion with Always-On display",
  "Up to 33 hours video playback",
];

const MORE_INFO_ITEMS = [
  "Apple Intelligence — the personal intelligence system that helps you write, express yourself, and get things done effortlessly",
  "Camera Control lets you quickly access camera tools to take the perfect photo or video",
  "48MP Fusion camera with a 5x optical zoom Telephoto camera for incredible detail from far away",
  "4K 120 fps Dolby Vision — the highest resolution and frame rate combo ever on iPhone",
  "A19 Pro chip delivers a huge leap in graphics performance, with hardware-accelerated ray tracing",
  "Titanium has one of the best strength-to-weight ratios of any metal, making these the lightest Pro models ever",
  "iPhone 17 Pro Max has the longest battery life ever on iPhone",
  "USB-C connector with USB 3 for up to 20x faster transfers",
  "Customizable Action Button for quick access to your favorite feature",
];

const SIZE_CHART_ITEMS = [
  "Height: 163.0 mm (6.42 in)",
  "Width: 77.6 mm (3.06 in)",
  "Depth: 8.25 mm (0.32 in)",
  "Weight: 227 g (8.00 oz)",
  "Display: 6.9-inch (diagonal) all-screen OLED",
  "Resolution: 2868 x 1320 pixels at 460 ppi",
];

const FAQ_ITEMS = [
  { q: "What colors does the iPhone 17 Pro Max come in?", a: "The iPhone 17 Pro Max is available in Silver Titanium, Desert Titanium, and White Titanium." },
  { q: "Is the iPhone 17 Pro Max water resistant?", a: "Yes, iPhone 17 Pro Max is rated IP68 for water resistance — up to 6 meters for 30 minutes under IEC standard 60529." },
  { q: "What kind of charging does it support?", a: "It supports USB-C wired charging, MagSafe wireless charging up to 25W, and Qi2 wireless charging." },
  { q: "Does the iPhone 17 Pro Max support satellite connectivity?", a: "Yes, it supports Emergency SOS via satellite and Roadside Assistance via satellite when you're off the grid." },
];

export default function ProductPage() {
  const [activeColor, setActiveColor] = useState(0);
  const [activeStorage, setActiveStorage] = useState("256 GB");
  const [email, setEmail] = useState("");
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [moreInfoOpen, setMoreInfoOpen] = useState(false);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const moreInfoRef = useRef<HTMLDivElement>(null);

  const handleColorChange = (idx: number) => {
    setActiveColor(idx);
  };

  return (
    <div className="min-h-screen mt-35 md:mt-40 flex flex-col items-center py-6 md:py-10 px-4">
      {/* Product Section */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-full max-w-[1200px] justify-center items-center md:items-start">
        {/* LEFT: Thumbs + Main Image */}
        <div className="flex flex-col-reverse md:flex-row gap-4 shrink-0 w-full md:w-auto items-center">
          {/* Thumbnails */}
          <div className="flex flex-row md:flex-col gap-4 md:gap-10 justify-center">
            {THUMBNAILS.map((t, i) => (
              <button
                key={i}
                onClick={() => handleColorChange(t.colorIdx)}
                className={`w-[56px] h-[56px] md:w-[72px] md:h-[72px] overflow-hidden transition-opacity duration-200 ${
                  activeColor === t.colorIdx
                    ? "opacity-100"
                    : "opacity-50 hover:opacity-75"
                }`}
              >
                <Image
                  src={t.src}
                  alt={`View ${i + 1}`}
                  width={72}
                  height={72}
                  className="object-contain w-full h-full"
                />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="w-[280px] h-[350px] md:w-[420px] md:h-[520px] flex items-center justify-center">
            <Image
              src={COLORS[activeColor].image}
              alt={COLORS[activeColor].name}
              width={420}
              height={520}
              className="object-contain  w-full h-full transition-opacity duration-300"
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
              iPhone 17 Pro Max
            </h1>
            <span className="text-[18px] md:text-[22px] font-bold shrink-0 ml-4">
             $2000
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-[#555] leading-relaxed">
            The most powerful iPhone ever. Titanium design, A19 Pro chip, and a
            pro camera system that redefines what's possible in your pocket —
            built to go wherever your day takes you.
          </p>

          {/* Storage */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#888] mb-3">
              Storage
            </p>
            <div className="flex gap-2">
              {STORAGE.map((s) => (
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

          {/* Color Swatches */}
          <div>
            <p className="text-[15px] font-semibold mb-3">
              Color:{" "}
              <span className="font-normal text-[#555]">
                {COLORS[activeColor].name}
              </span>
            </p>
            <div className="flex gap-3">
              {COLORS.map((c, i) => (
                <button
                  key={i}
                  onClick={() => handleColorChange(i)}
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

          <hr className="border-[#eee]" />

          <span className="inline-block self-start bg-[#e6f5ec] text-[#2a7a4b] text-xs font-semibold px-3 py-1.5 rounded-full">
            Duties and Taxes Paid
          </span>

          <button className="w-full bg-muted text font-semibold text-base py-4 rounded-xl cursor-pointer">
            Add to Cart
          </button>

          {/* Overview Accordion */}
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
                {OVERVIEW_ITEMS.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
                <li>
                  <a
                    href="#more-info"
                    onClick={(e) => {
                      e.preventDefault();
                      setMoreInfoOpen(true);
                      setTimeout(() => {
                        moreInfoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }, 100);
                    }}
                    className="text-[#111] underline underline-offset-2 font-medium hover:text-[#555] transition-colors"
                  >
                    More Info
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <section className="w-full  flex flex-col items-center mb-6">
        <MaterialBanner2 />
      </section>
      <div className="w-full flex justify-center  pb-3 ">
        <div className="relative rounded-2xl w-full max-w-[1400px] h-[380px] md:h-[480px] lg:h-[820px]  overflow-hidden flex items-center justify-center shadow-lg">
          {/* Background image */}
          <Image
            src="/images/phones/iphone-14-pro.jpg"
            alt="Trusted by Heroes"
            fill
            sizes="(max-w-1280px) 100vw, 1280px"
            className="object-cover scale-100  "
            priority
          />
          {/* Overlay to ensure high text contrast and legibility */}
          <div className="absolute inset-0 bg-black/15" />
        </div>
      </div>

      <div className="w-full flex justify-center  pb-3 ">
        <div className="relative rounded-2xl w-full max-w-[1400px] h-[380px] md:h-[480px] lg:h-[520px]  overflow-hidden flex items-center justify-center shadow-lg">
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
            <h2 className="text-3xl md:text-5xl  font-bold tracking-tight mb-8 leading-tight">
              Stay Locked In
            </h2>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center  pb-3 ">
        <div className="relative rounded-2xl w-full max-w-[1400px] h-[380px] md:h-[480px] lg:h-[520px]  overflow-hidden flex items-center justify-center shadow-lg">
          {/* Background image */}
          <Image
            src="/images/phones/iphone-13promax.jpg"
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
            <h2 className="text-3xl md:text-5xl  font-bold tracking-tight mb-8 leading-tight">
            Affordable Luxury
            </h2>
          </div>
        </div>
      </div>

      {/* Bottom Accordions: More Info, Size Chart, FAQ */}
      <div className="w-full max-w-[1460px] flex flex-col gap-3  py-6 md:py-10">
        {/* More Info */}
        <div ref={moreInfoRef} id="more-info" className="rounded-2xl bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)] overflow-hidden">
          <button
            onClick={() => setMoreInfoOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer bg-transparent border-none"
          >
            <span className="text-lg md:text-[30px] font-bold tracking-tight">More Info</span>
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
              {MORE_INFO_ITEMS.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Size Chart */}
        <div className="rounded-2xl bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)] overflow-hidden">
          <button
            onClick={() => setSizeChartOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer bg-transparent border-none"
          >
            <span className="text-lg md:text-[30px] font-bold tracking-tight">Additonal Info</span>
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
              {SIZE_CHART_ITEMS.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-2xl bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)] overflow-hidden">
          <button
            onClick={() => setFaqOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer bg-transparent border-none"
          >
            <span className="text-lg md:text-[30px] font-bold tracking-tight">FAQ</span>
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
              {FAQ_ITEMS.map((faq, i) => (
                <div key={i}>
                  <p className="text-sm md:text-lg font-semibold text-[#111] mb-1">{faq.q}</p>
                  <p className="text-sm md:text-lg text-[#555] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
