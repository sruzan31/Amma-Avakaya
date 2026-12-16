"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";

/**
 * Animated Preloader: a ceramic Bharani jar fills with red pickle oil
 * as the percentage rises, with English copy ("Preparing Amma's kitchen...").
 */
export function Preloader() {
  const { preloaderDone, setPreloaderDone } = useAppStore();
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (preloaderDone) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const tId = setTimeout(() => setPreloaderDone(true), 0);
      return () => clearTimeout(tId);
    }

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setPreloaderDone(true), 220);
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * 16) + 10);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [preloaderDone, setPreloaderDone]);

  return (
    <AnimatePresence>
      {!preloaderDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FDF8EE]"
          role="status"
          aria-live="polite"
        >
          <div className="relative w-28 h-36 mb-5">
            <svg viewBox="0 0 160 200" className="w-full h-full">
              <defs>
                <clipPath id="jarFillClip">
                  <path d="M40 56 Q16 94 24 150 Q30 184 80 186 Q130 184 136 150 Q144 94 120 56 Z" />
                </clipPath>
              </defs>

              <path
                d="M40 56 Q16 94 24 150 Q30 184 80 186 Q130 184 136 150 Q144 94 120 56 Z"
                fill="#F4E9D5"
                stroke="#3B2314"
                strokeWidth="4"
              />

              <g clipPath="url(#jarFillClip)">
                <rect
                  x="10"
                  y={186 - (percent / 100) * 135}
                  width="140"
                  height="150"
                  fill="#C23115"
                />
                <rect
                  x="10"
                  y={186 - (percent / 100) * 135}
                  width="140"
                  height="8"
                  fill="#F2A900"
                  opacity="0.9"
                />
              </g>

              <rect x="44" y="38" width="72" height="20" rx="6" fill="#5C3419" />
              <ellipse cx="80" cy="36" rx="40" ry="9" fill="#3B2314" />
            </svg>
          </div>

          <p className="text-lg font-serif font-bold text-[#B3261E] tracking-wide">
            {percent < 100 ? "Preparing Amma's kitchen..." : "Ready to Savor!"}
          </p>
          <p className="mt-1 text-2xl font-serif font-bold text-[#3B2314]">
            {percent}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
