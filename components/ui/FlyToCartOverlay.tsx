"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";

/**
 * Renders mini flying Bharani jar icons that arc from the clicked
 * "Add to Cart" button straight into the navbar cart badge.
 */
export function FlyToCartOverlay() {
  const { flyEvents, clearFlyEvent } = useAppStore();
  const [target, setTarget] = useState({ x: 1100, y: 32 });

  useEffect(() => {
    const updateTarget = () => {
      const el = document.getElementById("navbar-cart-btn");
      if (el) {
        const rect = el.getBoundingClientRect();
        setTarget({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }
    };
    updateTarget();
    window.addEventListener("resize", updateTarget);
    return () => window.removeEventListener("resize", updateTarget);
  }, [flyEvents.length]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[95]" aria-hidden="true">
      <AnimatePresence>
        {flyEvents.map((ev) => (
          <motion.div
            key={ev.id}
            initial={{ x: ev.x - 16, y: ev.y - 16, scale: 1.15, opacity: 1 }}
            animate={{
              x: target.x - 16,
              y: target.y - 16,
              scale: 0.35,
              opacity: 0.2,
              rotate: 360,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => clearFlyEvent(ev.id)}
            className="fixed top-0 left-0 w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-[#F2A900]"
            style={{ backgroundColor: ev.color }}
          >
            <span className="text-[10px] text-[#FDF8EE] font-bold">🏺</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
