"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, discountPercent, clearCart } = useAppStore();

  const [pincode, setPincode] = useState("500034");
  const [pincodeVerified, setPincodeVerified] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "razorpay" | "cod">("upi");
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    city: "",
    street: "",
  });

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    router.push("/order-success");
  };

  const whatsappText = encodeURIComponent(
    `Namaste Amma Avakaya! Order for ${form.fullName || "Customer"} (${pincode}):\n` +
      cart.map((c) => `• ${c.nameEn} (${c.weight}) x ${c.quantity}`).join("\n") +
      `\nTotal: ₹${total}`
  );

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#FDF8EE]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314] mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-[#D49B27]/35 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#3B2314]">Delivery Address</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-[#FDF8EE] border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-[#FDF8EE] border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
                />
              </div>

              <div className="flex gap-2">
                <input
                  required
                  type="text"
                  placeholder="Pincode"
                  value={pincode}
                  onChange={(e) => {
                    setPincode(e.target.value);
                    setPincodeVerified(false);
                  }}
                  className="flex-1 px-4 py-3 rounded-xl bg-[#FDF8EE] border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
                />
                <button
                  type="button"
                  onClick={() => setPincodeVerified(true)}
                  className="px-5 py-3 rounded-xl bg-[#3B2314] text-[#FDF8EE] text-sm font-bold hover:bg-[#5E3A24] cursor-pointer"
                >
                  Check
                </button>
              </div>
              {pincodeVerified && (
                <p className="text-xs font-semibold text-[#2E5A27] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Express delivery available to your pincode in 2–4 days!
                </p>
              )}

              <input
                required
                type="text"
                placeholder="City / Town"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FDF8EE] border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
              />
              <input
                required
                type="text"
                placeholder="House No, Street & Landmark"
                value={form.street}
                onChange={(e) => setForm({ ...form, street: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FDF8EE] border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
              />
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#D49B27]/35 shadow-sm space-y-3">
              <h2 className="text-lg font-bold text-[#3B2314] mb-2">Payment Method</h2>
              {[
                { id: "upi", label: "UPI / GPay / PhonePe" },
                { id: "razorpay", label: "Razorpay (Cards / Netbanking)" },
                { id: "cod", label: "Cash on Delivery (COD)" },
              ].map((method) => (
                <label
                  key={method.id}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-colors ${
                    paymentMethod === method.id
                      ? "border-[#B3261E] bg-[#F4E9D5]/50"
                      : "border-[#D49B27]/25"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === method.id}
                    onChange={() =>
                      setPaymentMethod(method.id as "upi" | "razorpay" | "cod")
                    }
                    className="accent-[#B3261E]"
                  />
                  <span className="text-sm font-bold text-[#3B2314]">
                    {method.label}
                  </span>
                </label>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-[#B3261E] hover:bg-[#8A1B14] text-[#FDF8EE] font-extrabold text-base shadow-md transition-colors cursor-pointer"
            >
              Place Order — ₹{total}
            </button>
          </form>

          <div className="lg:col-span-5">
            <div className="p-6 rounded-3xl bg-[#F4E9D5]/70 border-2 border-[#D49B27]/40 space-y-4 sticky top-28">
              <h2 className="text-lg font-bold text-[#3B2314]">Your Bharani Bag</h2>
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.weight}`}
                    className="flex justify-between text-sm text-[#3B2314]"
                  >
                    <span>
                      {item.nameEn} ({item.weight}) × {item.quantity}
                    </span>
                    <span className="font-bold">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#D49B27]/40 pt-3 flex justify-between text-lg font-extrabold text-[#B3261E]">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <a
                href={`https://wa.me/919876543210?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#2E5A27] hover:bg-[#23471D] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>

              <p className="text-xs text-[#5E3A24] flex items-center justify-center gap-1.5 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#2E5A27]" />
                100% Secure Leak-Proof Packaging
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
