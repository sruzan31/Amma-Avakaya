"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: (i % 6) * 16 - 40,
  delay: (i % 5) * 0.14,
  color: i % 2 === 0 ? "#B3261E" : "#F2A900",
}));

export default function OrderSuccessPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#FDF8EE] flex items-center justify-center relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {CONFETTI.map((c) => (
          <motion.div
            key={c.id}
            initial={{ y: -30, x: `${50 + c.x}vw`, opacity: 1 }}
            animate={{ y: "105vh", opacity: [1, 1, 0], rotate: 360 }}
            transition={{
              duration: 3.4,
              delay: c.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-3 h-3 rounded-full"
            style={{ backgroundColor: c.color }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-lg mx-4 p-8 sm:p-10 rounded-3xl bg-white border-2 border-[#D49B27] shadow-xl text-center relative z-10"
      >
        <div className="w-16 h-16 rounded-full bg-[#2E5A27]/15 text-[#2E5A27] flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#B3261E]">
          Thank You! Order Confirmed!
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5E3A24] leading-relaxed">
          Your jars are being hand-packed in our kitchen and will reach your doorstep soon.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block px-7 py-3.5 rounded-full bg-[#B3261E] hover:bg-[#8A1B14] text-[#FDF8EE] font-bold text-sm shadow-sm transition-colors"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
