"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

function generateOrderId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "";
  for (let i = 0; i < 8; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return `#TRK-${id}`;
}

const steps = [
  { icon: "📦", label: "Order Placed", detail: "We've received your order", done: true },
  { icon: "⚙️", label: "Processing", detail: "Preparing your items", done: true },
  { icon: "🚚", label: "Shipping Soon", detail: "Estimated 2-5 business days", done: false },
  { icon: "🏠", label: "Delivery", detail: "To your doorstep", done: false },
];

export default function SuccessPage() {
  const [orderId, setOrderId] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    setOrderId(generateOrderId());
    setDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  return (
    <div className="min-h-screen mt-28 md:mt-36 px-4 pb-24 flex flex-col items-center">
      <div className="w-full max-w-2xl flex flex-col items-center gap-8">
        {/* Animated check circle */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 16, stiffness: 200, delay: 0.1 }}
          className="relative"
        >
          {/* Glow rings */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
            className="absolute inset-0 rounded-full bg-green-300"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
            className="absolute inset-0 rounded-full bg-green-200"
          />
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-xl">
            <motion.svg
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="w-14 h-14 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <motion.path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              />
            </motion.svg>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-center flex flex-col gap-2"
        >
          <h1 className="text-3xl md:text-5xl font-black text-dark tracking-tight">
            Order Confirmed!
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-md mx-auto">
            Thank you for shopping with TRAKEN. Your order is on its way to you!
          </p>
        </motion.div>

        {/* Order Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
                Order ID
              </p>
              <p className="text-2xl font-black text-dark font-mono">{orderId}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
                Date
              </p>
              <p className="text-sm font-medium text-dark">{date}</p>
            </div>
          </div>

          {/* Order Progress */}
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
            Order Status
          </p>
          <div className="flex flex-col gap-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className={`flex items-center gap-4 p-3.5 rounded-xl transition-colors ${
                  step.done
                    ? "bg-green-50 border border-green-100"
                    : "bg-gray-50 border border-gray-100"
                }`}
              >
                <span className="text-2xl">{step.icon}</span>
                <div className="flex flex-col flex-1 min-w-0">
                  <p
                    className={`text-sm font-semibold ${
                      step.done ? "text-green-700" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-gray-400">{step.detail}</p>
                </div>
                {step.done && (
                  <span className="text-green-500 text-lg font-bold shrink-0">✓</span>
                )}
                {!step.done && (
                  <span className="w-2 h-2 rounded-full bg-gray-300 shrink-0" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Email confirmation note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="w-full bg-[#e6f5ec] rounded-2xl p-5 flex items-center gap-4"
        >
          <span className="text-3xl">✉️</span>
          <div>
            <p className="text-sm font-semibold text-[#2a7a4b]">
              Confirmation email sent
            </p>
            <p className="text-xs text-[#3a8a5b] mt-0.5">
              Check your inbox for your order receipt and tracking information.
            </p>
          </div>
        </motion.div>

        {/* Trust badges row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="w-full grid grid-cols-3 gap-3"
        >
          {[
            { icon: "🔒", label: "Secure Payment" },
            { icon: "🚚", label: "Fast Delivery" },
            { icon: "↩️", label: "Free Returns" },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center p-4 rounded-2xl bg-white border border-gray-100"
            >
              <span className="text-2xl mb-1.5">{icon}</span>
              <p className="text-xs font-semibold text-dark">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-3 w-full"
        >
          <Link
            href="/"
            className="flex-1 bg-dark text-white text-center py-4 rounded-2xl font-semibold hover:bg-dark/90 transition-colors text-base"
          >
            Continue Shopping
          </Link>
          <Link
            href="/phone"
            className="flex-1 bg-white text-dark border border-gray-200 text-center py-4 rounded-2xl font-semibold hover:bg-gray-50 transition-colors text-base"
          >
            Explore More Products
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
