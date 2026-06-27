"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { LuShieldCheck, LuLock, LuArrowLeft } from "react-icons/lu";

type FormErrors = Partial<Record<string, string>>;

function InputField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  maxLength,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  maxLength?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-gray-700">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 ${
          error
            ? "border-red-400 bg-red-50 focus:border-red-500"
            : "border-gray-200 bg-white focus:border-dark"
        }`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();

  const tax = subtotal * 0.1;
  const shipping = subtotal > 0 ? 9.99 : 0;
  const total = subtotal + tax + shipping;

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const set = (field: string) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const formatCard = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  };

  const validate = () => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.includes("@")) e.email = "Enter a valid email address";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (form.zip.replace(/\D/g, "").length < 4) e.zip = "Enter a valid postal code";
    const cardDigits = form.cardNumber.replace(/\s/g, "");
    if (cardDigits.length !== 16) e.cardNumber = "Enter a valid 16-digit card number";
    if (form.expiry.length < 5) e.expiry = "Enter expiry as MM/YY";
    if (form.cvv.replace(/\D/g, "").length < 3) e.cvv = "Enter a valid CVV";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulate payment processing delay
    setTimeout(() => {
      clearCart();
      router.push("/success");
    }, 1600);
  };

  if (items.length === 0 && !loading) {
    return (
      <div className="min-h-screen mt-40 flex flex-col items-center justify-center gap-5 px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-4xl">
          🛒
        </div>
        <h1 className="text-2xl font-bold text-dark">Your cart is empty</h1>
        <p className="text-gray-400 text-sm max-w-xs">
          Add some products before proceeding to checkout.
        </p>
        <Link
          href="/"
          className="mt-2 px-8 py-3.5 bg-dark text-white rounded-full font-semibold hover:bg-dark/90 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-28 md:mt-36 px-4 pb-20">
      <div className="max-w-6xl mx-auto">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-dark transition-colors mb-8"
        >
          <LuArrowLeft className="size-4" />
          Continue Shopping
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:gap-12 items-start">
          {/* ── LEFT: Form ── */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            {/* Contact */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-dark mb-5">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <InputField
                    id="name"
                    label="Full Name"
                    placeholder="Jane Smith"
                    value={form.name}
                    onChange={set("name")}
                    error={errors.name}
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputField
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="jane@example.com"
                    value={form.email}
                    onChange={set("email")}
                    error={errors.email}
                  />
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-dark mb-5">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <InputField
                    id="address"
                    label="Street Address"
                    placeholder="123 Maple Street, Apt 4B"
                    value={form.address}
                    onChange={set("address")}
                    error={errors.address}
                  />
                </div>
                <InputField
                  id="city"
                  label="City"
                  placeholder="New York"
                  value={form.city}
                  onChange={set("city")}
                  error={errors.city}
                />
                <InputField
                  id="zip"
                  label="ZIP / Postal Code"
                  placeholder="10001"
                  value={form.zip}
                  onChange={set("zip")}
                  error={errors.zip}
                  maxLength={10}
                />
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-dark">Payment Details</h2>
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <LuLock className="size-3.5" />
                  <span>256-bit SSL Encrypted</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <InputField
                  id="cardNumber"
                  label="Card Number"
                  placeholder="1234 5678 9012 3456"
                  value={form.cardNumber}
                  onChange={(v) => set("cardNumber")(formatCard(v))}
                  error={errors.cardNumber}
                  maxLength={19}
                />
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    id="expiry"
                    label="Expiry Date"
                    placeholder="MM/YY"
                    value={form.expiry}
                    onChange={(v) => set("expiry")(formatExpiry(v))}
                    error={errors.expiry}
                    maxLength={5}
                  />
                  <InputField
                    id="cvv"
                    label="CVV"
                    placeholder="123"
                    value={form.cvv}
                    onChange={(v) =>
                      set("cvv")(v.replace(/\D/g, "").slice(0, 4))
                    }
                    error={errors.cvv}
                    maxLength={4}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-5 text-xs text-gray-400">
                <LuShieldCheck className="size-4 text-green-500 shrink-0" />
                <span>
                  Your payment details are encrypted and never stored on our
                  servers.
                </span>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-dark text-white py-4.5 rounded-2xl text-base font-semibold hover:bg-dark/90 active:scale-98 transition-all duration-200 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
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
                  Processing Payment…
                </>
              ) : (
                <>
                  <LuLock className="size-4" />
                  Place Order · ${total.toFixed(2)}
                </>
              )}
            </button>
          </form>

          {/* ── RIGHT: Order Summary ── */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 lg:sticky lg:top-32">
            <h2 className="text-lg font-bold text-dark mb-5">Order Summary</h2>

            <div className="flex flex-col gap-4 max-h-[340px] overflow-y-auto pr-1 mb-5">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-start">
                  <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                    <span className="absolute -top-1.5 -right-1.5 bg-dark text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <p className="text-sm font-semibold text-dark truncate">
                      {item.name}
                    </p>
                    {item.color && (
                      <p className="text-xs text-gray-400">
                        {item.color}
                        {item.storage ? ` · ${item.storage}` : ""}
                      </p>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-dark shrink-0">
                    ${(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 flex flex-col gap-2 text-sm">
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
              <div className="flex justify-between font-bold text-base text-dark pt-3 border-t border-gray-100 mt-1">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              {[
                { icon: "🚚", label: "Free Returns", sub: "30-day policy" },
                { icon: "🔒", label: "Secure Payment", sub: "SSL encrypted" },
                { icon: "📦", label: "Fast Shipping", sub: "2-5 business days" },
                { icon: "⭐", label: "1700+ Reviews", sub: "Trusted worldwide" },
              ].map(({ icon, label, sub }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center p-3 rounded-xl bg-gray-50"
                >
                  <span className="text-xl mb-1">{icon}</span>
                  <p className="text-xs font-semibold text-dark">{label}</p>
                  <p className="text-[10px] text-gray-400">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
