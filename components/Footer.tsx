"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { LuCheck, LuArrowRight } from "react-icons/lu";

// Custom Leaf Badge for Climate Neutral Certified
const ClimateNeutralBadge = () => (
  <motion.div
    whileHover={{ scale: 1.03, borderColor: "rgba(142, 195, 202, 0.4)" }}
    className="flex items-center gap-2 border border-white/10 bg-white/5 backdrop-blur-xs rounded-full py-1.5 px-3.5 transition-colors cursor-pointer select-none"
  >
    <svg
      className="w-4 h-4 text-primary animate-pulse"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v18M12 3a9 9 0 019 9v0c0 4.97-4.03 9-9 9m0-18a9 9 0 00-9 9v0c0 4.97 4.03 9 9 9"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9c2-1 4-1 6 0M12 13c-2-1-4-1-6 0M12 17c1.5-.5 3-.5 4.5 0"
      />
    </svg>
    <span className="text-[10px] uppercase tracking-wider font-semibold text-white/90">
      Climate Neutral Certified
    </span>
  </motion.div>
);

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("United States");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");

    // Simulate premium backend subscription call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      // Reset back to idle after a visual confirmation delay
      setTimeout(() => setStatus("idle"), 4000);
    }, 1200);
  };

  const footerLinks = [
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "#" },
        { label: "Shipping", href: "#" },
        { label: "Returns", href: "#" },
        { label: "Report Fraud", href: "#" },
        { label: "Contact Us", href: "#" },
      ],
    },
    {
      title: "About",
      links: [
        { label: "About Us", href: "#" },
        { label: "Sustainability", href: "#" },
        { label: "Horween Leather", href: "#" },
        { label: "Leather Comparison", href: "#" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      title: "Sales",
      links: [
        { label: "Press & Affiliates", href: "#" },
        { label: "Where We're Sold", href: "#" },
        { label: "Wholesale", href: "#" },
        { label: "Discounted Gear", href: "#" },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Become an Ambassador", href: "#" },
        { label: "The Nomadic Blog", href: "#" },
        { label: "Wallpapers", href: "#" },
        { label: "Limited Edition", href: "#" },
      ],
    },
  ];

  return (
    <footer
      style={{ backgroundImage: "url('/images/Footer-bg.png')" }}
      className="relative w-full bg-cover bg-center text-white overflow-hidden"
    >
      {/* Dark premium overlay to guarantee rich contrast and blend background image */}
      <div className="absolute inset-0 bg-linear-to-b from-black/35 via-black/50 to-black/35 z-0" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-22 pt-20 pb-12 flex flex-col">
        {/* Main Grid: Links Left, Newsletter Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Left Column (Links groups) */}
          <div className="col-span-1 lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerLinks.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <h4 className="font-semibold text-sm tracking-wider uppercase text-white/50">
                  {group.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[15px] text-light/75 hover:text-primary transition-colors duration-200 block relative group w-fit"
                      >
                        {link.label}
                        <span className="absolute bottom-0 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Column (Newsletter Form) */}
          <div className="col-span-1 lg:col-span-4 flex flex-col gap-5 bg-white/5 backdrop-blur-xs p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl">
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold text-lg tracking-wide text-white">
                Newsletter
              </h4>
              <p className="text-sm text-light/70 leading-relaxed">
                Explore with us! Sign up to receive exclusive access to product
                drops, company news, and more.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="relative flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading" || status === "success"}
                  required
                  className="w-full bg-white/5 hover:bg-white/8 focus:bg-white/10 border border-white/10 rounded-full px-5 py-3.5 text-sm text-white placeholder-white/40 focus:outline-hidden focus:border-primary/80 transition-all duration-300 disabled:opacity-50"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "loading" || status === "success"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary hover:bg-primary/95 text-dark font-medium rounded-full py-3.5 text-sm transition-colors duration-300 cursor-pointer flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
              >
                {status === "loading" ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-4 w-4 text-dark"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Signing Up...
                  </span>
                ) : status === "success" ? (
                  <span className="flex items-center gap-1.5 text-emerald-950 font-bold">
                    <LuCheck className="size-4" /> Subscribed!
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    Submit <LuArrowRight className="size-4" />
                  </span>
                )}
              </motion.button>
            </form>

            <AnimatePresence>
              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-xs text-primary font-medium text-center mt-1"
                >
                  Thank you! You have successfully subscribed to our newsletter.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Logo & Social row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 pb-8 border-b border-white/5">
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 w-full md:w-auto">
            {/* Logo */}
            <div className="font-bold text-xl tracking-wider select-none text-white">
              T R A K E N
            </div>

            {/* Divider (hidden on stack) */}
            <div className="hidden sm:block h-4 w-px bg-white/10" />

            {/* Social Links */}
            <div className="flex items-center gap-4 text-sm text-light/80">
            
              <a
                href="#"
                className="hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
              >
                <FaInstagram className="size-3.5" />
                <span>Instagram</span>
              </a>
              <span className="text-white/15">|</span>
              <a
                href="#"
                className="hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
              >
                <FaFacebookF className="size-3.5" />
                <span>Facebook</span>
              </a>
              <span className="text-white/15">|</span>
              <a
                href="#"
                className="hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
              >
                <FaXTwitter className="size-3.5" />
                <span>Twitter</span>
              </a>
            </div>
          </div>

          {/* Badge */}
          <ClimateNeutralBadge />
        </div>

        {/* Bottom Copyright & Meta links */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 pt-8 text-xs text-light/50">
          <div>&reg; 2026 TRAKEN Inc. All rights reserved.</div>

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 select-none relative">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                className="flex items-center gap-1.5 hover:text-white transition-colors duration-200 cursor-pointer"
              >
                <span>🇺🇸</span>
                <span className="text-[10px]">▾</span>
              </button>

              <AnimatePresence>
                {showLanguageDropdown && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowLanguageDropdown(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute bottom-6 left-0 z-50 min-w-32 bg-dark border border-white/10 rounded-xl p-1.5 shadow-2xl flex flex-col gap-1 text-left"
                    >
                      {[
                        { flag: "🇺🇸", name: "United States" },
                        { flag: "🇬🇧", name: "United Kingdom" },
                        { flag: "🇨🇦", name: "Canada" },
                        { flag: "🇩🇪", name: "Germany" },
                        { flag: "🇯🇵", name: "Japan" },
                      ].map((lang) => (
                        <button
                          key={lang.name}
                          onClick={() => {
                            setSelectedLanguage(lang.name);
                            setShowLanguageDropdown(false);
                          }}
                          className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left w-full hover:bg-white/5 transition-colors cursor-pointer ${
                            selectedLanguage === lang.name
                              ? "text-primary bg-white/5"
                              : "text-white/80"
                          }`}
                        >
                          <span>{lang.flag}</span>
                          <span className="text-[11px] font-medium">
                            {lang.name}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <span className="text-white/10">|</span>

            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Manage Cookies
            </a>
            <span className="text-white/10">|</span>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Privacy
            </a>
            <span className="text-white/10">|</span>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Terms
            </a>
            <span className="text-white/10">|</span>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Payment
            </a>
            <span className="text-white/10">|</span>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
