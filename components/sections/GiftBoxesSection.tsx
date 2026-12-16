"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, PackageOpen, Sparkles } from "lucide-react";
import { SplitText } from "@/components/ui/SplitText";
import { useAppStore } from "@/lib/store";

const HAMPERS = [
  {
    id: "ugadi-hamper",
    nameEn: "Ugadi & Sankranti Royal Hamper",
    itemsEn: "Mango Avakaya + Gongura Pickle + Kandi Podi + Pootharekulu",
    price: 1450,
    color: "#B92720",
    image: "/images/gift-boxes/festive-hamper.webp",
  },
  {
    id: "wedding-hamper",
    nameEn: "Kalamkari Wedding Return Gift Box",
    itemsEn: "3 Glass Jars (Avakaya, Tomato & Kandi Podi) + Festive Ribbon Box",
    price: 1290,
    color: "#E7A51C",
    image: "/images/gift-boxes/closed-box.webp",
  },
];

const INSIDE_JARS = [
  {
    name: "Mango Avakaya",
    weight: "250g",
    image: "/images/products/mango-avakaya.webp",
  },
  {
    name: "Gongura Pachadi",
    weight: "250g",
    image: "/images/products/gongura.webp",
  },
  {
    name: "Guntur Kandi Podi",
    weight: "250g",
    image: "/images/products/kandi-podi.webp",
  },
];

export function GiftBoxesSection() {
  const { addToCart, setCartOpen } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="gifts" className="py-20 bg-[#FFF9EF] border-b border-[#E7A51C]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Interactive Gift Hamper Stage */}
        <div className="lg:col-span-6">
          <div className="h-[380px] sm:h-[460px] rounded-3xl bg-gradient-to-br from-[#F3E8D4] to-[#FFF9EF] border-2 border-[#E7A51C]/45 relative overflow-hidden shadow-lg">
            <AnimatePresence mode="wait">
              {!isOpen ? (
                <motion.div
                  key="closed-hamper"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, y: -18, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="relative w-full h-full"
                >
                  <Image
                    src="/images/gift-boxes/closed-box.webp"
                    alt="Amma Avakaya closed rigid festive gift box with golden ribbon"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A2B1B]/75 via-transparent to-[#B92720]/15" />
                  <div className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[#B92720] text-[#FFF9EF] text-xs font-bold border border-[#E7A51C]/60 flex items-center gap-1.5 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-[#E7A51C]" />
                    <span>Rigid Festive Box • Gold Ribbon</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="open-hamper"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="relative w-full h-full p-5 sm:p-7 flex flex-col justify-between bg-gradient-to-b from-[#8A1B14] to-[#4A2B1B]"
                >
                  {/* Decorative Cream Tissue Lining */}
                  <div className="rounded-2xl bg-[#FFF9EF] border-2 border-[#E7A51C]/60 p-4 sm:p-5 flex-1 flex flex-col justify-center shadow-inner">
                    <p className="text-center text-xs font-bold uppercase tracking-widest text-[#B92720] mb-4">
                      Inside Your Amma Avakaya Gift Hamper
                    </p>
                    <div className="grid grid-cols-3 gap-3 sm:gap-4">
                      {INSIDE_JARS.map((jar, idx) => (
                        <motion.div
                          key={jar.name}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + idx * 0.08 }}
                          className="flex flex-col items-center text-center"
                        >
                          <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#F3E8D4] border border-[#E7A51C]/40 shadow-sm">
                            <Image
                              src={jar.image}
                              alt={jar.name}
                              fill
                              sizes="150px"
                              className="object-cover"
                            />
                          </div>
                          <span className="mt-2 text-[11px] sm:text-xs font-bold text-[#4A2B1B] leading-tight">
                            {jar.name}
                          </span>
                          <span className="text-[10px] text-[#4A2B1B]/70">
                            {jar.weight} Glass Jar
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-5 py-2.5 rounded-full bg-[#4A2B1B] hover:bg-[#B92720] text-[#FFF9EF] text-xs sm:text-sm font-bold shadow-md flex items-center gap-2 transition-colors cursor-pointer"
            >
              <PackageOpen className="w-4 h-4 text-[#E7A51C]" />
              <span>{isOpen ? "Close Gift Box" : "Open Gift Box"}</span>
            </button>
          </div>
        </div>

        {/* Right Hamper Info */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B92720]">
              Festivals &amp; Weddings
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#4A2B1B]">
              <SplitText text="Bespoke Telugu Gift Boxes" />
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A2B1B]/80 leading-relaxed">
              Deep red and cream rigid hampers tied with golden ribbon, curated for Sankranti, Ugadi, Diwali, and wedding return gifts.
            </p>
          </div>

          <div className="space-y-4">
            {HAMPERS.map((h) => (
              <div
                key={h.id}
                className="p-5 rounded-2xl bg-white border border-[#E7A51C]/35 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#4A2B1B] flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[#B92720]" />
                    <span>{h.nameEn}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A2B1B]/75 mt-1">
                    {h.itemsEn}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xl font-extrabold text-[#B92720]">
                    ₹{h.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({
                        id: h.id,
                        slug: "mango-avakaya",
                        nameEn: h.nameEn,
                        weight: "1kg",
                        price: h.price,
                        color: h.color,
                        category: "gifts",
                        image: h.image,
                      });
                      setCartOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#B92720] hover:bg-[#8A1B14] text-[#FFF9EF] text-xs font-bold transition-colors cursor-pointer"
                  >
                    Add Hamper to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
