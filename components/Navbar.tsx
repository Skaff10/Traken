"use client";
import { CiShoppingCart } from "react-icons/ci";
import { IoSearchOutline } from "react-icons/io5";
import { LuUser } from "react-icons/lu";
import { RxHamburgerMenu } from "react-icons/rx";
import { TfiClose } from "react-icons/tfi";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isSearch, setIsSearch] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col pointer-events-none">
      <motion.header
        initial={false}
        animate={{ height: isMobile ? "720px" : "80px" }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="bg-white text-black flex flex-col pt-3 md:pt-0 mx-3 md:mx-22 px-10 mt-13 mb-2 rounded-4xl overflow-hidden pointer-events-auto shadow-md"
      >
        {/* Top row */}
        <div className="flex justify-between items-center py-4 md:py-6">
          {/* Logo */}
          <div className="font-bold text-xl">T R A K E N</div>

          {/* Navigation Links */}
          <div className="hidden md:flex md:gap-10 ">
            <ul className="flex gap-10 text-xl">
              <li className="cursor-pointer"><Link href="/">Best Sellers</Link></li>
              <li className="cursor-pointer"><Link href="/phone">Phone</Link></li>
              <li className="cursor-pointer"><Link href="/laptop">Laptop</Link></li>
              <li className="cursor-pointer"><Link href="/accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Icons */}
          <div className="gap-4 hidden md:flex">
            <LuUser className="size-7 cursor-pointer" />
            <IoSearchOutline
              className="size-7 cursor-pointer"
              onClick={() => setIsSearch(true)}
            />
            <CiShoppingCart className="size-7 cursor-pointer" />
          </div>

          {/* Hamburger / Close */}
          <div className="md:hidden" onClick={() => setIsMobile(!isMobile)}>
            {isMobile ? (
              <TfiClose className="size-6 cursor-pointer" />
            ) : (
              <RxHamburgerMenu className="size-7 cursor-pointer" />
            )}
          </div>
        </div>

        {/* Mobile Menu Content */}
        <AnimatePresence>
          {isMobile && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col gap-6 px-4 pt-8"
            >
              <ul className="flex flex-col gap-5 text-xl font-medium">
                <li className="cursor-pointer hover:opacity-75 transition-opacity">Best Sellers</li>
                <li className="cursor-pointer hover:opacity-75 transition-opacity">Phone</li>
                <li className="cursor-pointer hover:opacity-75 transition-opacity">Laptop</li>
                <li className="cursor-pointer hover:opacity-75 transition-opacity">Accessories</li>
              </ul>
              <div className="flex gap-6 mt-4 pt-6 border-t border-gray-100">
                <LuUser className="size-7 cursor-pointer hover:opacity-75 transition-opacity" />
                <IoSearchOutline
                  className="size-7 cursor-pointer hover:opacity-75 transition-opacity"
                  onClick={() => {
                    setIsSearch(true);
                    setIsMobile(false);
                  }}
                />
                <CiShoppingCart className="size-7 cursor-pointer hover:opacity-75 transition-opacity" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Search Bar */}
      <AnimatePresence>
        {isSearch && !isMobile && (
          <motion.section
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white w-full max-w-lg md:self-end gap-4 items-center text-black flex md:mx-23 px-5 md:py-3 border-amber-50 border rounded-4xl mx-3 mt-2 pointer-events-auto shadow-md"
          >
            <IoSearchOutline className="size-7" />
            <input
              type="text"
              placeholder="Search...."
              className="w-full text-black outline-0"
            />
            <TfiClose
              className="size-5 cursor-pointer"
              onClick={() => setIsSearch(false)}
            />
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
