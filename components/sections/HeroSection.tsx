"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { HeroJarScene } from "@/components/3d/HeroJarScene";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitText } from "@/components/ui/SplitText";
import { MugguBorder } from "@/components/ui/MugguBorder";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  // Smooth GSAP ScrollTrigger scrub as user scrolls from hero toward story/products
  useEffect(() => {
    const section = sectionRef.current;
    const canvasWrap = canvasWrapRef.current;
    if (!section || !canvasWrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.to(canvasWrap, {
        y: 80,
        scale: 0.94,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] pt-28 pb-8 flex flex-col justify-between overflow-x-clip bg-gradient-to-br from-[#FDF8EE] via-[#F4E9D5] to-[#F7DFB9] bg-kalamkari-subtle"
    >
      {/* Full-bleed 3D Canvas covering the entire hero so jar, lid & spoon are never clipped */}
      <div
        ref={canvasWrapRef}
        className="absolute inset-0 z-0 overflow-visible pointer-events-auto"
      >
        <HeroJarScene />
      </div>

      {/* Foreground Hero Content (tight vertical rhythm) */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex-1 flex items-center relative z-10 pointer-events-none">
        <div className="max-w-xl text-center lg:text-left mx-auto lg:mx-0 pointer-events-auto pb-44 sm:pb-52 lg:pb-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2E5A27]/10 border border-[#2E5A27]/30 text-[#2E5A27] text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F2A900]" />
            <span>100% Cold-Pressed Oil • No Preservatives</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-[#B3261E] leading-[1.12] tracking-tight">
            <SplitText text="The Taste of Amma's Kitchen" />
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[#5E3A24] leading-relaxed">
            Handmade Andhra and Telangana pickles, made with cold-pressed oil and no preservatives.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <Link href="/products">
              <MagneticButton className="px-7 py-3.5 rounded-full bg-[#B3261E] hover:bg-[#8A1B14] text-[#FDF8EE] font-bold text-sm sm:text-base shadow-md transition-colors cursor-pointer">
                Shop Now
              </MagneticButton>
            </Link>

            <Link href="/story">
              <MagneticButton className="px-7 py-3.5 rounded-full bg-[#FDF8EE] hover:bg-[#F4E9D5] text-[#3B2314] border-2 border-[#D49B27] font-bold text-sm sm:text-base transition-colors cursor-pointer">
                Read Our Story
              </MagneticButton>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Hint & Muggu Border */}
      <div className="max-w-7xl mx-auto w-full px-4 flex flex-col items-center gap-2.5 z-10 mt-2">
        <a
          href="#farm-to-jar"
          className="text-xs font-semibold text-[#5E3A24] hover:text-[#B3261E] transition-colors"
        >
          Scroll to see our journey
        </a>
        <MugguBorder />
      </div>
    </section>
  );
}
