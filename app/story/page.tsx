"use client";

import React from "react";
import { motion } from "framer-motion";
import { FarmToJarStory } from "@/components/sections/FarmToJarStory";
import { SplitText } from "@/components/ui/SplitText";
import { MugguBorder } from "@/components/ui/MugguBorder";

const TIMELINE = [
  {
    year: "1978",
    titleEn: "Born by the Godavari in Rajahmundry",
    descEn:
      "Grandmother Satyavati Garu began curing Avakaya in 10 ceramic bharanis in her sun-drenched courtyard.",
  },
  {
    year: "1996",
    titleEn: "Direct Farmer Partnerships",
    descEn:
      "Partnered directly with Nuzvid mango orchards and Guntur chilli farmers for single-origin harvests.",
  },
  {
    year: "2026",
    titleEn: "From Andhra Kitchens to the World",
    descEn:
      "Delivering preservative-free, vacuum-sealed heirloom jars from Hyderabad to families worldwide.",
  },
];

export default function StoryPage() {
  return (
    <div className="pt-28 min-h-screen bg-[#FDF8EE]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center pb-14">
        <span className="text-xs font-bold uppercase tracking-widest text-[#B3261E]">
          EST. 1978 • HERITAGE
        </span>
        <h1 className="mt-2 text-3xl sm:text-5xl font-serif font-extrabold text-[#3B2314]">
          <SplitText text="From Our Village by the Godavari" />
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#5E3A24] max-w-2xl mx-auto leading-relaxed">
          Started in 1978 by our grandmother Satyavati Garu, this heirloom recipe now brings the warmth of Andhra and Telangana kitchens to families worldwide.
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className="p-6 rounded-3xl bg-white border-2 border-[#D49B27]/35 shadow-sm"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#B3261E] text-[#FDF8EE] font-serif font-bold text-sm mb-3">
                {item.year}
              </span>
              <h2 className="text-lg font-serif font-bold text-[#3B2314] mb-2">
                {item.titleEn}
              </h2>
              <p className="text-sm text-[#5E3A24] leading-relaxed">
                {item.descEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <MugguBorder />
      <FarmToJarStory />
    </div>
  );
}
