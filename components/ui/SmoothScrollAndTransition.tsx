"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Preserves natural browser scrolling (no scroll hijacking) while refreshing
 * GSAP ScrollTrigger and providing a crisp 0.45s route transition.
 */
export function SmoothScrollAndTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} className="relative min-h-screen flex flex-col">
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "top" }}
          className="fixed inset-0 z-[80] pointer-events-none bg-gradient-to-b from-[#B92720] via-[#8A1B14] to-[#2E5A27]"
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
