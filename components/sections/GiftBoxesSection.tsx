"use client";

import React, { useState } from "react";
import { Gift, PackageOpen } from "lucide-react";
import { GiftBox3DScene } from "@/components/3d/GiftBox3DScene";
import { SplitText } from "@/components/ui/SplitText";
import { useAppStore } from "@/lib/store";

const HAMPERS = [
  {
    id: "ugadi-hamper",
    nameEn: "Ugadi & Sankranti Royal Hamper",
    itemsEn: "Mango Avakaya + Gongura Pickle + Kandi Podi + Pootharekulu",
    price: 1450,
    color: "#B3261E",
  },
  {
    id: "wedding-hamper",
    nameEn: "Kalamkari Wedding Return Gift Box",
    itemsEn: "3 Mini Ceramic Bharanis + Brass Spoon + Festive Card",
    price: 1290,
    color: "#D49B27",
  },
];

export function GiftBoxesSection() {
  const { addToCart, setCartOpen } = useAppStore();
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section id="gifts" className="py-20 bg-[#FDF8EE] border-b border-[#D49B27]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="h-[360px] sm:h-[440px] rounded-3xl bg-gradient-to-br from-[#F4E9D5] to-[#FDF8EE] border-2 border-[#D49B27]/40 relative overflow-hidden">
            <GiftBox3DScene isOpen={isOpen} />
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-[#3B2314] hover:bg-[#B3261E] text-[#FDF8EE] text-xs sm:text-sm font-bold shadow-md flex items-center gap-2 transition-colors cursor-pointer"
            >
              <PackageOpen className="w-4 h-4 text-[#F2A900]" />
              <span>{isOpen ? "Close Box" : "Unbox in 3D"}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B3261E]">
              Festivals &amp; Weddings
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314]">
              <SplitText text="Bespoke Telugu Gift Boxes" />
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5E3A24] leading-relaxed">
              Kalamkari-wrapped festive hampers curated for Sankranti, Ugadi, Diwali, and wedding return gifts.
            </p>
          </div>

          <div className="space-y-4">
            {HAMPERS.map((h) => (
              <div
                key={h.id}
                className="p-5 rounded-2xl bg-white border border-[#D49B27]/35 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#3B2314] flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[#B3261E]" />
                    <span>{h.nameEn}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E3A24] mt-1">
                    {h.itemsEn}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xl font-extrabold text-[#B3261E]">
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
                      });
                      setCartOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#B3261E] hover:bg-[#8A1B14] text-[#FDF8EE] text-xs font-bold transition-colors cursor-pointer"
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
