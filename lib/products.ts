export type ProductColor = {
  name: string;
  hex: string;
  image: string;
  border?: boolean;
};

export type Product = {
  id: string;
  name: string;
  category: "phone" | "laptop" | "accessory";
  brand: string;
  price: number;
  description: string;
  image: string; // primary listing image
  colors?: ProductColor[];
  storage?: string[];
  overview?: string[];
  moreInfo?: string[];
  dimensions?: string[];
  faq?: { q: string; a: string }[];
};

const products: Product[] = [
  // ──────────────── iPhones ────────────────
  {
    id: "iphone-13",
    name: "iPhone 13",
    category: "phone",
    brand: "Apple",
    price: 699,
    description:
      "Supercharged by A15 Bionic, the world's fastest smartphone chip. Stunning 6.1-inch Super Retina XDR display with True Tone. Advanced dual-camera system with Photographic Styles.",
    image: "/images/Iphone/ip13.jpg",
    colors: [
      { name: "Midnight", hex: "#1c1c1e", image: "/images/Iphone/ip13.jpg" },
      { name: "Starlight", hex: "#f5f0e8", image: "/images/Iphone/ip13.jpg", border: true },
      { name: "Blue", hex: "#4a84ba", image: "/images/Iphone/ip13.jpg" },
    ],
    storage: ["128 GB", "256 GB", "512 GB"],
    overview: [
      "A15 Bionic chip with 4-core GPU",
      "12MP dual-camera system with Cinematic Mode",
      "6.1-inch Super Retina XDR display",
      "Up to 19 hours video playback",
      "Ceramic Shield front cover",
    ],
    moreInfo: [
      "Cinematic mode lets you shoot video with a shallow depth of field and automatically shifts focus",
      "A15 Bionic is faster than any CPU in any smartphone",
      "5G capable for ultrafast downloads and high-quality streaming",
    ],
    dimensions: [
      "Height: 146.7 mm (5.78 in)",
      "Width: 71.5 mm (2.82 in)",
      "Depth: 7.65 mm (0.30 in)",
      "Weight: 174 g (6.14 oz)",
      "Display: 6.1-inch OLED",
      "Resolution: 2532 x 1170 pixels at 460 ppi",
    ],
    faq: [
      {
        q: "Does iPhone 13 support 5G?",
        a: "Yes, iPhone 13 supports Sub-6 GHz 5G on all carriers and mmWave 5G in the US.",
      },
      {
        q: "Is iPhone 13 water resistant?",
        a: "Yes, iPhone 13 is rated IP68 — splash, water and dust resistant up to 6 metres for 30 minutes.",
      },
    ],
  },
  
  {
    id: "iphone-16",
    name: "iPhone 16",
    category: "phone",
    brand: "Apple",
    price: 1099,
    description:
      "Built for Apple Intelligence. The new Camera Control. A18 chip. And a new chapter for iPhone with powerful AI features.",
    image: "/images/Iphone/ip16.jpg",
    colors: [
      { name: "Black", hex: "#2b2b2b", image: "/images/Iphone/ip16.jpg" },
      { name: "White", hex: "#f5f5f0", image: "/images/Iphone/ip16.jpg", border: true },
      { name: "Ultramarine", hex: "#4169a8", image: "/images/Iphone/ip16.jpg" },
    ],
    storage: ["128 GB", "256 GB", "512 GB"],
    overview: [
      "A18 chip for next-level performance",
      "Built for Apple Intelligence",
      "Camera Control for quick photo access",
      "48MP Fusion camera",
      "6.1-inch Super Retina XDR display",
    ],
    moreInfo: [
      "Apple Intelligence is the personal intelligence system that helps you write, express yourself, and get things done effortlessly",
      "Camera Control lets you quickly access camera tools to take the perfect photo or video",
    ],
    dimensions: [
      "Height: 147.6 mm (5.81 in)",
      "Width: 71.6 mm (2.82 in)",
      "Depth: 7.80 mm (0.31 in)",
      "Weight: 170 g (6.00 oz)",
      "Display: 6.1-inch OLED",
      "Resolution: 2556 x 1179 pixels at 460 ppi",
    ],
    faq: [
      {
        q: "What is Apple Intelligence?",
        a: "Apple Intelligence is the personal intelligence system built into iPhone 16. It uses powerful on-device AI models to help you write, express yourself, and get things done.",
      },
    ],
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    category: "phone",
    brand: "Apple",
    price: 1399,
    description:
      "iPhone 16 Pro in titanium. A18 Pro chip. 4K 120 fps Dolby Vision. The thinnest borders on iPhone. A huge leap in graphics.",
    image: "/images/Iphone/ip16pro.jpg",
    colors: [
      { name: "Black Titanium", hex: "#2b2a2e", image: "/images/Iphone/ip16pro.jpg" },
      { name: "Desert Titanium", hex: "#d2967b", image: "/images/Iphone/ip16pro.jpg" },
      { name: "White Titanium", hex: "#f0ece4", image: "/images/Iphone/ip16pro.jpg", border: true },
    ],
    storage: ["256 GB", "512 GB", "1 TB"],
    overview: [
      "A18 Pro chip with 6-core GPU",
      "48MP Fusion camera with 5x Telephoto",
      "Grade 5 Titanium design",
      "6.3-inch Super Retina XDR display",
      "4K 120 fps Dolby Vision video",
    ],
    moreInfo: [
      "4K 120 fps Dolby Vision is the highest resolution and frame rate combo ever on iPhone",
      "Hardware-accelerated ray tracing for immersive gaming",
      "ProMotion with Always-On display adapts refresh rate from 1 to 120Hz",
    ],
    dimensions: [
      "Height: 149.6 mm (5.89 in)",
      "Width: 71.5 mm (2.81 in)",
      "Depth: 8.25 mm (0.32 in)",
      "Weight: 199 g (7.03 oz)",
      "Display: 6.3-inch OLED",
      "Resolution: 2622 x 1206 pixels at 460 ppi",
    ],
    faq: [
      {
        q: "Does iPhone 16 Pro have Action Button?",
        a: "Yes, the customisable Action Button gives quick access to your favourite features.",
      },
    ],
  },
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    category: "phone",
    brand: "Apple",
    price: 1999,
    description:
      "The most powerful iPhone ever. Titanium design, A19 Pro chip, and a pro camera system that redefines what's possible in your pocket — built to go wherever your day takes you.",
    image: "/images/iphone/ip17.jpg",
    colors: [
      { name: "Silver Titanium", hex: "#C0C0C0", image: "/images/Card/a1.png" },
      { name: "Desert Titanium", hex: "#E87830", image: "/images/Card/a2.png" },
      {
        name: "White Titanium",
        hex: "#F0F0F0",
        image: "/images/Card/a3.png",
        border: true,
      },
    ],
    storage: ["256 GB", "512 GB", "1 TB"],
    overview: [
      "A19 Pro chip with 6-core GPU",
      "48MP Fusion camera with 5x Telephoto",
      "Grade 5 Titanium design",
      "6.9-inch Super Retina XDR display",
      "ProMotion with Always-On display",
      "Up to 33 hours video playback",
    ],
    moreInfo: [
      "Apple Intelligence — the personal intelligence system that helps you write, express yourself, and get things done effortlessly",
      "Camera Control lets you quickly access camera tools to take the perfect photo or video",
      "48MP Fusion camera with a 5x optical zoom Telephoto camera for incredible detail from far away",
      "4K 120 fps Dolby Vision — the highest resolution and frame rate combo ever on iPhone",
      "A19 Pro chip delivers a huge leap in graphics performance",
      "Titanium has one of the best strength-to-weight ratios of any metal",
    ],
    dimensions: [
      "Height: 163.0 mm (6.42 in)",
      "Width: 77.6 mm (3.06 in)",
      "Depth: 8.25 mm (0.32 in)",
      "Weight: 227 g (8.00 oz)",
      "Display: 6.9-inch OLED",
      "Resolution: 2868 x 1320 pixels at 460 ppi",
    ],
    faq: [
      {
        q: "What colors does the iPhone 17 Pro Max come in?",
        a: "Silver Titanium, Desert Titanium, and White Titanium.",
      },
      {
        q: "Is the iPhone 17 Pro Max water resistant?",
        a: "Yes, rated IP68 — up to 6 metres for 30 minutes.",
      },
      {
        q: "What kind of charging does it support?",
        a: "USB-C wired, MagSafe up to 25W, and Qi2 wireless charging.",
      },
    ],
  },

  // ──────────────── Samsung ────────────────
  {
    id: "galaxy-s23",
    name: "Galaxy S23",
    category: "phone",
    brand: "Samsung",
    price: 799,
    description:
      "Get more of every moment with Galaxy S23. Snapdragon 8 Gen 2, 50MP main camera, and compact 6.1-inch display for all-day, every-day power.",
    image: "/images/samsung/s23.jpg",
    colors: [
      { name: "Phantom Black", hex: "#1a1a1a", image: "/images/samsung/s23.jpg" },
      { name: "Cream", hex: "#f5edd6", image: "/images/samsung/s23.jpg", border: true },
      { name: "Lavender", hex: "#bfb0ce", image: "/images/samsung/s23.jpg" },
    ],
    storage: ["128 GB", "256 GB"],
    overview: [
      "Snapdragon 8 Gen 2 chipset",
      "50MP main camera with OIS",
      "6.1-inch FHD+ Dynamic AMOLED 2X, 120Hz",
      "3900 mAh battery with 25W fast charging",
      "Compact, lightweight design",
    ],
    faq: [
      {
        q: "Does Galaxy S23 support satellite connectivity?",
        a: "No, Galaxy S23 does not support satellite connectivity.",
      },
      {
        q: "Is Galaxy S23 water resistant?",
        a: "Yes, Galaxy S23 has an IP68 rating — up to 1.5 metres for 30 minutes.",
      },
    ],
  },
  {
    id: "galaxy-s24",
    name: "Galaxy S24",
    category: "phone",
    brand: "Samsung",
    price: 899,
    description:
      "Introducing Galaxy AI. The Galaxy S24 with Snapdragon 8 Gen 3 and on-device AI features that redefine what your phone can do.",
    image: "/images/samsung/s24.jpg",
    colors: [
      { name: "Onyx Black", hex: "#1a1a1a", image: "/images/samsung/s24.jpg" },
      { name: "Marble Gray", hex: "#8f8f8f", image: "/images/samsung/s24.jpg" },
      { name: "Cobalt Violet", hex: "#8a6fbf", image: "/images/samsung/s24.jpg" },
    ],
    storage: ["128 GB", "256 GB"],
    overview: [
      "Snapdragon 8 Gen 3 for Galaxy",
      "Galaxy AI features built-in",
      "50MP main camera with improved Night Mode",
      "6.2-inch FHD+ Dynamic AMOLED 2X",
      "4000 mAh battery",
    ],
    faq: [
      {
        q: "What is Galaxy AI?",
        a: "Galaxy AI is a suite of on-device artificial intelligence features including Live Translate, Chat Assist, and Circle to Search.",
      },
    ],
  },
  {
    id: "galaxy-z-flip4",
    name: "Galaxy Z Flip 4",
    category: "phone",
    brand: "Samsung",
    price: 999,
    description:
      "Compact, foldable and powerful. Galaxy Z Flip 4 flips the script with an enhanced FlexCam, improved battery life, and Snapdragon 8+ Gen 1.",
    image: "/images/samsung/zflip4.jpg",
    colors: [
      { name: "Graphite", hex: "#3c3c3c", image: "/images/samsung/zflip4.jpg" },
      { name: "Pink Gold", hex: "#e8a090", image: "/images/samsung/zflip4.jpg" },
      { name: "Bora Purple", hex: "#8b77bd", image: "/images/samsung/zflip4.jpg" },
    ],
    storage: ["128 GB", "256 GB"],
    overview: [
      "Foldable 6.7-inch FHD+ Dynamic AMOLED 2X",
      "Snapdragon 8+ Gen 1",
      "FlexCam hands-free shooting",
      "3700 mAh battery",
      "IPX8 water resistant",
    ],
    faq: [
      {
        q: "How durable is the hinge on Galaxy Z Flip 4?",
        a: "The Galaxy Z Flip 4 hinge is rated for 200,000 folds, equivalent to over 100 folds per day for 5 years.",
      },
    ],
  },
  {
    id: "galaxy-z-fold3",
    name: "Galaxy Z Fold 3",
    category: "phone",
    brand: "Samsung",
    price: 1199,
    description:
      "Galaxy Z Fold 3 unfolds a world of possibilities with S Pen support, an under-display camera, and a stunning 7.6-inch Infinity Flex display.",
    image: "/images/samsung/zfold3.jpg",
    colors: [
      { name: "Phantom Black", hex: "#1a1a1a", image: "/images/samsung/zfold3.jpg" },
      { name: "Phantom Green", hex: "#4a6b5a", image: "/images/samsung/zfold3.jpg" },
      { name: "Phantom Silver", hex: "#c0c0c0", image: "/images/samsung/zfold3.jpg" },
    ],
    storage: ["256 GB", "512 GB"],
    overview: [
      "7.6-inch Infinity Flex AMOLED display",
      "Under-display camera technology",
      "S Pen support (sold separately)",
      "IPX8 water resistant",
      "Pro-grade camera system",
    ],
    faq: [
      {
        q: "Does Galaxy Z Fold 3 support 5G?",
        a: "Yes, Galaxy Z Fold 3 supports Sub-6 GHz and mmWave 5G networks.",
      },
    ],
  },

  // ──────────────── Google Pixel ────────────────
  {
    id: "pixel-10-pro",
    name: "Pixel 10 Pro",
    category: "phone",
    brand: "Google",
    price: 1199,
    description:
      "The sharpest Pixel yet. Google Tensor G5, the most advanced Pixel camera ever, and exclusive AI features powered by Google.",
    image: "/images/pixel/pix10pro.jpg",
    colors: [
      { name: "Obsidian", hex: "#1c1c1c", image: "/images/pixel/pix10pro.jpg" },
      { name: "Porcelain", hex: "#f0ede6", image: "/images/pixel/pix10pro.jpg", border: true },
      { name: "Hazel", hex: "#7e9080", image: "/images/pixel/pix10pro.jpg" },
    ],
    storage: ["128 GB", "256 GB", "512 GB"],
    overview: [
      "Google Tensor G5 chip",
      "50MP main camera with Super Res Zoom",
      "6.3-inch OLED display at 120Hz",
      "AI-powered photo editing",
      "7 years of OS updates",
    ],
    faq: [
      {
        q: "What makes Pixel cameras special?",
        a: "Pixel cameras use Google's computational photography and AI to produce stunning photos in any lighting condition.",
      },
    ],
  },
  {
    id: "pixel-6",
    name: "Pixel 6",
    category: "phone",
    brand: "Google",
    price: 499,
    description:
      "The first phone with Google Tensor. Real-time translation, smart features, and the most secure Pixel ever.",
    image: "/images/pixel/px6.jpg",
    colors: [
      { name: "Stormy Black", hex: "#2c2c2c", image: "/images/pixel/px6.jpg" },
      { name: "Sorta Seafoam", hex: "#9abfb0", image: "/images/pixel/px6.jpg" },
      { name: "Kinda Coral", hex: "#ef8f7a", image: "/images/pixel/px6.jpg" },
    ],
    storage: ["128 GB", "256 GB"],
    overview: [
      "Google Tensor G1 chip",
      "50MP main camera",
      "6.4-inch AMOLED display",
      "Magic Eraser to remove unwanted objects",
      "All-day battery",
    ],
    faq: [
      {
        q: "How long does the battery last?",
        a: "Pixel 6 has a 4614 mAh battery and an adaptive battery that learns from your usage — typically lasting all day.",
      },
    ],
  },
  {
    id: "pixel-9",
    name: "Pixel 9",
    category: "phone",
    brand: "Google",
    price: 799,
    description:
      "Pixel 9 with the new Gemini Nano AI, an upgraded Tensor G4, and the best camera system Google has ever made in this form factor.",
    image: "/images/pixel/px9.jpg",
    colors: [
      { name: "Obsidian", hex: "#1c1c1c", image: "/images/pixel/px9.jpg" },
      { name: "Porcelain", hex: "#f0ede6", image: "/images/pixel/px9.jpg", border: true },
      { name: "Wintergreen", hex: "#7ab0a0", image: "/images/pixel/px9.jpg" },
    ],
    storage: ["128 GB", "256 GB"],
    overview: [
      "Google Tensor G4 chip",
      "Gemini Nano on-device AI",
      "50MP main + 48MP telephoto cameras",
      "6.3-inch OLED at 120Hz",
      "All-day battery with fast wireless charging",
    ],
    faq: [
      {
        q: "What is Gemini Nano?",
        a: "Gemini Nano is Google's most efficient AI model that runs directly on the device, enabling powerful AI features without needing the cloud.",
      },
    ],
  },
  {
    id: "pixel-10",
    name: "Pixel 10",
    category: "phone",
    brand: "Google",
    price: 899,
    description:
      "Next-generation Google Tensor G5 chip. AI-first photography. The cleanest Android experience, guaranteed updates for 7 years.",
    image: "/images/pixel/px10.jpg",
    colors: [
      { name: "Obsidian", hex: "#1c1c1c", image: "/images/pixel/px10.jpg" },
      { name: "Porcelain", hex: "#f0ede6", image: "/images/pixel/px10.jpg", border: true },
      { name: "Peony", hex: "#e86888", image: "/images/pixel/px10.jpg" },
    ],
    storage: ["128 GB", "256 GB", "512 GB"],
    overview: [
      "Google Tensor G5 chip",
      "Gemini AI features on-device",
      "50MP main + 48MP ultrawide cameras",
      "6.3-inch OLED at 120Hz",
      "Advanced Photo Unblur and Night Sight",
    ],
    faq: [
      {
        q: "How long will Pixel 10 receive software updates?",
        a: "Pixel 10 is guaranteed to receive 7 years of Android OS and security updates.",
      },
    ],
  },

  // ──────────────── Laptops ────────────────
  {
    id: "laptop-pro-1",
    name: "MacBook Pro 14\"",
    category: "laptop",
    brand: "Apple",
    price: 1999,
    description:
      "MacBook Pro 14-inch with M3 Pro chip. Designed for demanding workflows, the Liquid Retina XDR display, and up to 18 hours of battery life.",
    image: "/images/laptops/laptop-1.jpg",
    colors: [
      { name: "Space Black", hex: "#2b2b2b", image: "/images/laptops/laptop-1.jpg" },
      { name: "Silver", hex: "#d1d1d1", image: "/images/laptops/laptop-1.jpg", border: true },
    ],
    storage: ["512 GB", "1 TB", "2 TB"],
    overview: [
      "M3 Pro chip with 12-core CPU",
      "14.2-inch Liquid Retina XDR display",
      "Up to 18 hours battery life",
      "Up to 36GB unified memory",
      "Thunderbolt 4 ports",
    ],
    faq: [
      {
        q: "Can I connect an external monitor?",
        a: "Yes, MacBook Pro 14 supports up to two external displays via Thunderbolt.",
      },
    ],
  },
  {
    id: "laptop-pro-3",
    name: "Slim Laptop 15\"",
    category: "laptop",
    brand: "Traken",
    price: 1299,
    description:
      "Ultra-thin, ultra-light performance laptop. Perfect for creators and professionals on the move with a brilliant 15-inch OLED display.",
    image: "/images/laptops/laptop-3.jpg",
    colors: [
      { name: "Slate Gray", hex: "#7a7a7a", image: "/images/laptops/laptop-3.jpg" },
      { name: "Arctic White", hex: "#f5f5f0", image: "/images/laptops/laptop-3.jpg", border: true },
    ],
    storage: ["512 GB", "1 TB"],
    overview: [
      "Intel Core Ultra 7 processor",
      "15-inch OLED 2.8K 120Hz display",
      "Up to 20 hours battery life",
      "32GB LPDDR5 RAM",
      "Thunderbolt 4 & USB-C",
    ],
    faq: [
      {
        q: "Does this laptop support fingerprint login?",
        a: "Yes, it includes a built-in fingerprint reader in the power button.",
      },
    ],
  },
  {
    id: "laptop-pro-4",
    name: "Pro Gaming Laptop",
    category: "laptop",
    brand: "Traken",
    price: 1799,
    description:
      "Engineered for elite gaming. Blazing RTX GPU, ultra-fast QHD 165Hz display, and advanced thermal cooling for sustained peak performance.",
    image: "/images/laptops/laptop-4.jpg",
    colors: [
      { name: "Stealth Black", hex: "#1a1a1a", image: "/images/laptops/laptop-4.jpg" },
    ],
    storage: ["512 GB", "1 TB", "2 TB"],
    overview: [
      "Intel Core i9-14900HX processor",
      "NVIDIA GeForce RTX 4080 Laptop GPU",
      "16-inch QHD+ 165Hz IPS display",
      "32GB DDR5 RAM",
      "Advanced quad-fan cooling system",
    ],
    faq: [
      {
        q: "What games can this run at max settings?",
        a: "The RTX 4080 handles virtually all modern titles at max settings in 1440p with high frame rates.",
      },
    ],
  },
  {
    id: "laptop-pro-5",
    name: "Creator Pro Laptop",
    category: "laptop",
    brand: "Traken",
    price: 1499,
    description:
      "The ultimate laptop for video editors, 3D artists, and photographers. Colour-accurate OLED display calibrated to DCI-P3.",
    image: "/images/laptops/laptop-5.jpg",
    colors: [
      { name: "Titanium", hex: "#9ba0a8", image: "/images/laptops/laptop-5.jpg" },
      { name: "Midnight Blue", hex: "#2a3a5c", image: "/images/laptops/laptop-5.jpg" },
    ],
    storage: ["512 GB", "1 TB", "2 TB"],
    overview: [
      "AMD Ryzen 9 7945HX processor",
      "NVIDIA GeForce RTX 4070 Laptop GPU",
      "16-inch OLED 4K 120Hz display",
      "64GB DDR5 RAM",
      "SD card reader & Thunderbolt 4",
    ],
    faq: [
      {
        q: "Is the display factory calibrated?",
        a: "Yes, every Creator Pro display ships with a factory calibration certificate covering 100% DCI-P3 colour space.",
      },
    ],
  },
  {
    id: "laptop-pro-6",
    name: "Business Ultrabook",
    category: "laptop",
    brand: "Traken",
    price: 1099,
    description:
      "Built for professionals who demand reliability and style. All-day battery, enterprise-grade security, and MIL-STD-810H durability rating.",
    image: "/images/laptops/laptop-6.jpg",
    colors: [
      { name: "Graphite", hex: "#4a4a4a", image: "/images/laptops/laptop-6.jpg" },
      { name: "Silver", hex: "#d1d1d1", image: "/images/laptops/laptop-6.jpg", border: true },
    ],
    storage: ["256 GB", "512 GB", "1 TB"],
    overview: [
      "Intel Core Ultra 5 processor",
      "14-inch FHD+ IPS anti-glare display",
      "Up to 24 hours battery life",
      "16GB LPDDR5 RAM",
      "MIL-STD-810H durability certified",
    ],
    faq: [
      {
        q: "Can the RAM be upgraded?",
        a: "RAM is soldered to the motherboard and cannot be upgraded after purchase.",
      },
    ],
  },
  {
    id: "laptop-pro-7",
    name: "Surface Studio Laptop",
    category: "laptop",
    brand: "Microsoft",
    price: 2299,
    description:
      "Microsoft Surface Studio Laptop. A stunning 13.8-inch PixelSense Flow display, Copilot+ PC features, and unmatched Windows portability.",
    image: "/images/laptops/laptop-7.jpg",
    colors: [
      { name: "Platinum", hex: "#d0cfc8", image: "/images/laptops/laptop-7.jpg", border: true },
      { name: "Sapphire", hex: "#3a5e87", image: "/images/laptops/laptop-7.jpg" },
    ],
    storage: ["512 GB", "1 TB"],
    overview: [
      "Snapdragon X Elite processor",
      "13.8-inch PixelSense Flow 120Hz display",
      "Copilot+ PC AI features",
      "Up to 22 hours battery",
      "Windows Hello facial recognition",
    ],
    faq: [
      {
        q: "Does Surface Studio Laptop support Surface Pen?",
        a: "Yes, Surface Studio Laptop supports Surface Slim Pen 2 with haptic feedback.",
      },
    ],
  },

  // ──────────────── Accessories ────────────────
  {
    id: "acc-cable",
    name: "Braided USB-C Cable 240W",
    category: "accessory",
    brand: "Traken",
    price: 29,
    description:
      "Premium braided USB-C cable supporting 240W charging. Universal compatibility with USB4 / Thunderbolt 4 data speeds.",
    image: "/images/extras/Cable_240_Gray_c618a0f6-4252-488c-8a6c-2e9163afeeb3 (1).jpg",
    overview: [
      "240W power delivery",
      "USB4 / Thunderbolt 4 compatible",
      "Ultra-durable braided nylon",
      "Available in 1m and 2m lengths",
    ],
    faq: [
      {
        q: "Is this cable compatible with MagSafe?",
        a: "This is a USB-C cable. MagSafe chargers require the separate MagSafe connector. However, this cable will charge any USB-C MacBook at full speed.",
      },
    ],
  },
  {
    id: "acc-airtag-bifold",
    name: "AirTag Bifold Wallet",
    category: "accessory",
    brand: "Traken",
    price: 59,
    description:
      "Slim leather bifold wallet with a hidden AirTag pocket. Full-grain leather, card slots, and a secure cash compartment.",
    image: "/images/whitenbg/bifold.jpg",
    overview: [
      "Full-grain leather construction",
      "Built-in AirTag pocket (AirTag sold separately)",
      "6 card slots + cash compartment",
      "RFID blocking technology",
    ],
    faq: [
      {
        q: "Is AirTag included?",
        a: "No, the AirTag is sold separately by Apple. The wallet is designed to perfectly fit one AirTag.",
      },
    ],
  },
  {
    id: "acc-watch-strap",
    name: "Titanium Sport Watch Band",
    category: "accessory",
    brand: "Traken",
    price: 89,
    description:
      "Brushed titanium sport band for Apple Watch. Lightweight, hypoallergenic, and precision-machined for a premium look and feel.",
    image: "/images/whitenbg/watch.jpg",
    overview: [
      "Grade 5 titanium construction",
      "Hypoallergenic and skin-safe",
      "Compatible with all Apple Watch sizes",
      "Brushed matte finish",
    ],
    faq: [
      {
        q: "Which Apple Watch sizes does this fit?",
        a: "This band fits Apple Watch 38mm/40mm/41mm and 42mm/44mm/45mm/49mm — choose your size at checkout.",
      },
    ],
  },
  {
    id: "acc-iphone-case-strip1",
    name: "iPhone Leather Case",
    category: "accessory",
    brand: "Traken",
    price: 49,
    description:
      "Handcrafted from premium full-grain leather. MagSafe compatible, slim profile, and a soft microfibre lining to protect your display.",
    image: "/images/whitenbg/strip1.jpg",
    overview: [
      "Full-grain leather exterior",
      "MagSafe compatible",
      "Soft microfibre interior lining",
      "Raised edges to protect lens and screen",
    ],
    faq: [
      {
        q: "Does this case support wireless charging?",
        a: "Yes, this case is fully MagSafe and Qi compatible — no need to remove the case to charge.",
      },
    ],
  },
  {
    id: "acc-iphone-case-strip2",
    name: "iPhone Carbon Case",
    category: "accessory",
    brand: "Traken",
    price: 45,
    description:
      "Real carbon fibre weave bonded to a polycarbonate shell. Ultra-light, ultra-tough protection with a racing-inspired aesthetic.",
    image: "/images/whitenbg/strip2.jpg",
    overview: [
      "Real carbon fibre weave",
      "Polycarbonate inner shell",
      "Weighs just 18g",
      "MagSafe compatible",
      "Military drop-test certified",
    ],
    faq: [
      {
        q: "Is this case wireless charging compatible?",
        a: "Yes, the carbon fibre does not block Qi or MagSafe wireless charging.",
      },
    ],
  },
  {
    id: "acc-apple-watch",
    name: "Apple Watch Series 9",
    category: "accessory",
    brand: "Apple",
    price: 399,
    description:
      "Apple Watch Series 9 with the new S9 chip. Double tap gesture, brighter Always-On display, and the most advanced health sensor suite on Apple Watch.",
    image: "/images/extras/applewatch (1).jpg",
    overview: [
      "S9 SiP chip with Double Tap gesture",
      "45mm Always-On Retina LTPO OLED",
      "Blood oxygen, ECG, and temperature sensors",
      "Up to 18 hours battery (36 in Low Power Mode)",
      "Carbon neutral for all Aluminium models",
    ],
    faq: [
      {
        q: "Does Apple Watch Series 9 need iPhone?",
        a: "Apple Watch requires an iPhone 10 XS or later running iOS 17 or later to set up and use.",
      },
    ],
  },
];

export default products;

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(
  category: "phone" | "laptop" | "accessory"
): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductsByBrand(brand: string): Product[] {
  return products.filter(
    (p) => p.brand.toLowerCase() === brand.toLowerCase()
  );
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
}
