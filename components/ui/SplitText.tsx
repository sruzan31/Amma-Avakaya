"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * SSR-safe SplitText: words are visible by default (opacity: 1) so the headline
 * can never remain invisible. Runs a subtle GSAP transform entrance after fonts load.
 */
export function SplitText({ text, className = "", delay = 0 }: SplitTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    const targets = el.querySelectorAll<HTMLElement>(".split-word");

    const runAnim = () => {
      if (cancelled || targets.length === 0) return;
      gsap.fromTo(
        targets,
        { y: 18 },
        {
          y: 0,
          duration: 0.55,
          stagger: 0.05,
          delay,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runAnim).catch(runAnim);
    } else {
      runAnim();
    }

    return () => {
      cancelled = true;
    };
  }, [delay, text]);

  return (
    <span ref={containerRef} className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-0.5">
          <span className="split-word inline-block opacity-100">{word}</span>
        </span>
      ))}
    </span>
  );
}
