"use client";

import React, { useEffect, useState } from "react";
import { Flame, ShoppingBag } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function SeasonalBanner() {
  const { addToCart, setCartOpen } = useAppStore();

  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 8,
    mins: 42,
    secs: 18,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handlePreOrder = () => {
    addToCart({
      id: "mango-avakaya",
      slug: "mango-avakaya",
      nameEn: "First-Batch Summer Mango Avakaya",
      weight: "1kg",
      price: 860,
      color: "#B3261E",
      category: "veg",
    });
    setCartOpen(true);
  };

  return (
    <section className="py-14 bg-gradient-to-r from-[#8A1B14] via-[#B3261E] to-[#5C7A29] text-[#FDF8EE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-xl text-center lg:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2A900] text-[#3B2314] text-xs font-extrabold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5" />
            Summer Harvest Special
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-extrabold">
            Avakaya Season is Here!
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#FDF8EE]/90">
            Pre-order the very first summer batch made with freshly harvested Jalalu mangoes and new-crop Guntur chillies.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="grid grid-cols-4 gap-2.5 text-center">
            {[
              { val: timeLeft.days, label: "Days" },
              { val: timeLeft.hours, label: "Hours" },
              { val: timeLeft.mins, label: "Mins" },
              { val: timeLeft.secs, label: "Secs" },
            ].map((item) => (
              <div
                key={item.label}
                className="w-16 sm:w-20 py-3 rounded-2xl bg-[#3B2314]/55 border border-[#F2A900]/40"
              >
                <span className="block text-2xl sm:text-3xl font-extrabold text-[#F2A900]">
                  {String(item.val).padStart(2, "0")}
                </span>
                <span className="text-[11px] uppercase tracking-wide text-[#FDF8EE]/85">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <MagneticButton
            onClick={handlePreOrder}
            className="px-7 py-4 rounded-full bg-[#F2A900] hover:bg-[#D49B27] text-[#3B2314] font-extrabold text-sm sm:text-base shadow-lg flex items-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Pre-Order First Batch</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
