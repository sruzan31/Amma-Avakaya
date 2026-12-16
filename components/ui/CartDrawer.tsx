"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import { useAppStore } from "@/lib/store";

const FREE_SHIPPING_THRESHOLD = 999;

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    couponCode,
    discountPercent,
    applyCoupon,
  } = useAppStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discountAmount);
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyCoupon(couponInput);
    setCouponMsg(ok ? "Coupon applied!" : "Invalid code (try AMMA10)");
  };

  const whatsappText = encodeURIComponent(
    `Namaste Amma Avakaya! I would like to order:\n` +
      cart
        .map(
          (c) =>
            `• ${c.nameEn} (${c.weight}) x ${c.quantity} = ₹${c.price * c.quantity}`
        )
        .join("\n") +
      `\nTotal: ₹${total}${couponCode ? ` (Coupon: ${couponCode})` : ""}`
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[70] bg-[#3B2314]/50"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            aria-label="Your Bharani Bag"
            className="fixed top-0 right-0 bottom-0 z-[75] w-full max-w-md bg-[#FDF8EE] shadow-2xl flex flex-col border-l-4 border-[#D49B27]"
          >
            <div className="p-5 border-b border-[#D49B27]/30 flex items-center justify-between bg-[#F4E9D5]/60">
              <h2 className="text-xl font-serif font-bold text-[#3B2314]">
                Your Bharani Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="p-2 rounded-full hover:bg-[#D49B27]/20 text-[#3B2314] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3 bg-[#F4E9D5]/40 border-b border-[#D49B27]/20">
              <p className="text-xs font-semibold text-[#3B2314] mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B3261E]" />
                {remainingForFree > 0
                  ? `Add ₹${remainingForFree} more for FREE shipping!`
                  : "You unlocked FREE shipping!"}
              </p>
              <div className="w-full h-2 rounded-full bg-[#E6D5B8] overflow-hidden">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[#F2A900] to-[#2E5A27] transition-all duration-300"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-[#5E3A24] font-medium">
                    Your bag is empty. Pick a jar of Amma&apos;s handmade pickle!
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.weight}`}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#D49B27]/25 shadow-xs"
                  >
                    <div
                      className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#E7A51C]/30 bg-[#FFF9EF]"
                    >
                      <Image
                        src={item.image || `/images/products/${item.slug}.webp`}
                        alt={item.nameEn}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-[#3B2314] truncate">
                        {item.nameEn}
                      </h3>
                      <p className="text-xs text-[#5E3A24] mt-0.5">
                        {item.weight} • ₹{item.price}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.weight, -1)}
                          aria-label="Decrease quantity"
                          className="w-6 h-6 rounded-full bg-[#F4E9D5] flex items-center justify-center text-[#3B2314] hover:bg-[#D49B27]/40 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.weight, 1)}
                          aria-label="Increase quantity"
                          className="w-6 h-6 rounded-full bg-[#F4E9D5] flex items-center justify-center text-[#3B2314] hover:bg-[#D49B27]/40 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm text-[#B3261E]">
                        ₹{item.price * item.quantity}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.weight)}
                        aria-label="Remove item"
                        className="mt-2 text-[#5E3A24]/60 hover:text-[#B3261E] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-[#D49B27]/30 bg-[#F4E9D5]/70 space-y-3.5">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code (try AMMA10)"
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#3B2314] text-[#FDF8EE] text-xs font-semibold hover:bg-[#5E3A24] cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {couponMsg && (
                  <p className="text-xs font-medium text-[#2E5A27]">{couponMsg}</p>
                )}

                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-[#5E3A24]">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#2E5A27] font-semibold">
                      <span>Discount ({couponCode})</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-[#3B2314] pt-1 border-t border-[#D49B27]/30">
                    <span>Total</span>
                    <span className="text-[#B3261E]">₹{total}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#B3261E] hover:bg-[#8A1B14] text-[#FDF8EE] font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`https://wa.me/919876543210?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-[#2E5A27] hover:bg-[#23471D] text-[#FDF8EE] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
