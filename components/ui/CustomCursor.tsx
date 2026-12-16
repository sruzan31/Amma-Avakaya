"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

/**
 * Normal system cursor with a subtle small ring follower on desktop.
 */
export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 450, damping: 35 });
  const cursorY = useSpring(-100, { stiffness: 450, damping: 35 });

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const move = (e: MouseEvent) => {
      setVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button']");
      setExpanded(Boolean(interactive));
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none hidden md:block"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{ scale: expanded ? 1.45 : 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="w-6 h-6 rounded-full border border-[#B3261E]/65 bg-[#F2A900]/10"
      />
    </motion.div>
  );
}
