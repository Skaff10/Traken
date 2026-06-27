"use client";

import { CiShoppingCart } from "react-icons/ci";
import { IoSearchOutline } from "react-icons/io5";
import { LuUser, LuX, LuPlus, LuMinus, LuShoppingBag } from "react-icons/lu";
import { RxHamburgerMenu } from "react-icons/rx";
import { TfiClose } from "react-icons/tfi";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { searchProducts } from "@/lib/products";
import type { Product } from "@/lib/products";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isSearch, setIsSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  const { items, totalItems, subtotal, drawerOpen, openDrawer, closeDrawer, removeFromCart, updateQuantity } = useCart();

  // Search logic
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      setSearchResults(searchProducts(searchQuery));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Close search on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearch(false);
        setSearchQuery("");
        setSearchResults([]);
      }
    };
    if (isSearch) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isSearch]);

  const handleSearchSelect = () => {
    setIsSearch(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  const tax = subtotal * 0.1;
  const shipping = subtotal > 0 ? 9.99 : 0;
  const total = subtotal + tax + shipping;

  return (
    <>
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
            <Link href="/" className="font-bold text-xl">T R A K E N</Link>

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
            <div className="gap-4 hidden md:flex items-center">
              <LuUser className="size-7 cursor-pointer" />
              <IoSearchOutline
                className="size-7 cursor-pointer"
                onClick={() => setIsSearch(true)}
              />
              <button
                onClick={openDrawer}
                className="relative cursor-pointer"
                aria-label="Open cart"
              >
                <CiShoppingCart className="size-7" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-dark text-white text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>
            </div>

            {/* Hamburger / Close */}
            <div className="md:hidden flex items-center gap-3">
              <button onClick={openDrawer} className="relative cursor-pointer">
                <CiShoppingCart className="size-7" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-dark text-white text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>
              <div onClick={() => setIsMobile(!isMobile)}>
                {isMobile ? (
                  <TfiClose className="size-6 cursor-pointer" />
                ) : (
                  <RxHamburgerMenu className="size-7 cursor-pointer" />
                )}
              </div>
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
                  <li className="cursor-pointer hover:opacity-75 transition-opacity">
                    <Link href="/" onClick={() => setIsMobile(false)}>Best Sellers</Link>
                  </li>
                  <li className="cursor-pointer hover:opacity-75 transition-opacity">
                    <Link href="/phone" onClick={() => setIsMobile(false)}>Phone</Link>
                  </li>
                  <li className="cursor-pointer hover:opacity-75 transition-opacity">
                    <Link href="/laptop" onClick={() => setIsMobile(false)}>Laptop</Link>
                  </li>
                  <li className="cursor-pointer hover:opacity-75 transition-opacity">
                    <Link href="/accessories" onClick={() => setIsMobile(false)}>Accessories</Link>
                  </li>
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
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>

        {/* Search Bar */}
        <AnimatePresence>
          {isSearch && !isMobile && (
            <div ref={searchRef} className="relative md:self-end md:mx-23 mx-3 mt-2 pointer-events-auto">
              <motion.section
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="bg-white w-full max-w-lg gap-4 items-center text-black flex px-5 py-3 border border-amber-50 rounded-4xl shadow-md"
              >
                <IoSearchOutline className="size-7 shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search phones, laptops, accessories..."
                  className="w-full text-black outline-0 text-base"
                />
                <TfiClose
                  className="size-5 cursor-pointer shrink-0"
                  onClick={() => {
                    setIsSearch(false);
                    setSearchQuery("");
                    setSearchResults([]);
                  }}
                />
              </motion.section>

              {/* Autocomplete dropdown */}
              <AnimatePresence>
                {searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full mt-2 w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                  >
                    {searchResults.slice(0, 6).map((product) => (
                      <Link
                        key={product.id}
                        href={`/product?id=${product.id}`}
                        onClick={handleSearchSelect}
                        className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-12 h-12 relative shrink-0 rounded-xl overflow-hidden bg-gray-100">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-semibold text-gray-900 truncate">
                            {product.name}
                          </span>
                          <span className="text-xs text-gray-400 capitalize">
                            {product.brand} · {product.category}
                          </span>
                        </div>
                        <span className="ml-auto text-sm font-bold text-gray-800 shrink-0">
                          ${product.price.toLocaleString()}
                        </span>
                      </Link>
                    ))}
                    {searchResults.length > 6 && (
                      <div className="px-5 py-2.5 text-xs text-gray-400 border-t border-gray-50 text-center">
                        {searchResults.length - 6} more result{searchResults.length - 6 > 1 ? "s" : ""}…
                      </div>
                    )}
                  </motion.div>
                )}
                {searchQuery.trim().length > 0 && searchResults.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-full mt-2 w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 px-5 py-6 text-center z-50"
                  >
                    <p className="text-sm text-gray-400">No results for &ldquo;<strong className="text-gray-700">{searchQuery}</strong>&rdquo;</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* ─────────────── CART DRAWER ─────────────── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
              onClick={closeDrawer}
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-white z-[70] flex flex-col shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <LuShoppingBag className="size-5 text-dark" />
                  <h2 className="text-lg font-bold text-dark">
                    Your Cart {totalItems > 0 && <span className="text-sm font-normal text-gray-400">({totalItems} {totalItems === 1 ? "item" : "items"})</span>}
                  </h2>
                </div>
                <button
                  onClick={closeDrawer}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  <LuX className="size-4 text-gray-600" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-20">
                    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
                      <LuShoppingBag className="size-9 text-gray-300" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Your cart is empty</p>
                      <p className="text-sm text-gray-400 mt-1">Add some great products to get started</p>
                    </div>
                    <button
                      onClick={closeDrawer}
                      className="mt-2 px-6 py-2.5 bg-dark text-white rounded-full text-sm font-medium hover:bg-dark/90 transition-colors cursor-pointer"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex gap-4 p-3 rounded-2xl bg-gray-50 hover:bg-gray-100/70 transition-colors"
                    >
                      <div className="w-[76px] h-[76px] relative shrink-0 rounded-xl overflow-hidden bg-white border border-gray-100">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain p-1"
                          sizes="76px"
                        />
                      </div>
                      <div className="flex flex-col flex-1 min-w-0 gap-1">
                        <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                        {item.color && (
                          <p className="text-xs text-gray-400">{item.color}{item.storage ? ` · ${item.storage}` : ""}</p>
                        )}
                        <p className="text-sm font-bold text-dark">${(item.price * item.quantity).toLocaleString()}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-gray-400 transition-colors cursor-pointer"
                          >
                            <LuMinus className="size-3" />
                          </button>
                          <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-gray-400 transition-colors cursor-pointer"
                          >
                            <LuPlus className="size-3" />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="ml-auto w-7 h-7 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-red-300 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <LuX className="size-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer — totals & CTA */}
              {items.length > 0 && (
                <div className="px-6 py-5 border-t border-gray-100 flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5 text-sm">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Tax (10%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Shipping</span>
                      <span>${shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-base text-dark pt-2 border-t border-gray-100 mt-1">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="w-full bg-dark text-white text-center py-4 rounded-2xl font-semibold text-base hover:bg-dark/90 transition-colors block"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    onClick={closeDrawer}
                    className="w-full text-sm text-gray-400 hover:text-dark transition-colors py-1 cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
