"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitText } from "@/components/ui/SplitText";
import { MugguBorder } from "@/components/ui/MugguBorder";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const jarWrapRef = useRef<HTMLDivElement>(null);

  // Smooth GSAP ScrollTrigger close-up zoom as user scrolls toward story section
  useEffect(() => {
    const section = sectionRef.current;
    const jarWrap = jarWrapRef.current;
    if (!section || !jarWrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.to(jarWrap, {
        scale: 1.12,
        y: 36,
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
      className="relative min-h-[88vh] pt-24 pb-6 flex flex-col justify-between bg-gradient-to-br from-[#FFF9EF] via-[#F3E8D4] to-[#F7DFB9] bg-kalamkari-subtle"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 py-6">
        {/* Left Copy */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2E5A27]/10 border border-[#2E5A27]/30 text-[#2E5A27] text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E7A51C]" />
            <span>100% Cold-Pressed Oil • No Preservatives</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-[#B92720] leading-[1.12] tracking-tight">
            <SplitText text="The Taste of Amma's Kitchen" />
          </h1>

          <p className="mt-3.5 text-base sm:text-lg text-[#4A2B1B]/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Handmade Andhra and Telangana pickles, made with cold-pressed oil and no preservatives.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <Link href="/products">
              <MagneticButton className="px-7 py-3.5 rounded-full bg-[#B92720] hover:bg-[#8A1B14] text-[#FFF9EF] font-bold text-sm sm:text-base shadow-md transition-colors cursor-pointer">
                Shop Now
              </MagneticButton>
            </Link>

            <Link href="/story">
              <MagneticButton className="px-7 py-3.5 rounded-full bg-[#FFF9EF] hover:bg-[#F3E8D4] text-[#4A2B1B] border-2 border-[#E7A51C] font-bold text-sm sm:text-base transition-colors cursor-pointer">
                Read Our Story
              </MagneticButton>
            </Link>
          </div>
        </div>

        {/* Right Photorealistic Studio Pickle Jar */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div
            ref={jarWrapRef}
            className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px] aspect-square mx-auto"
          >
            {/* Subtle warm studio glow behind jar */}
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-radial from-[#E7A51C]/25 via-[#B92720]/10 to-transparent blur-2xl pointer-events-none"
            />

            {/* Gentle GPU-composited floating jar */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-2 border-[#E7A51C]/35 bg-[#FFF9EF]"
            >
              <Image
                src="/images/hero/hero-jar.webp"
                alt="Amma Avakaya Classic Mango Pickle in a transparent glass jar with golden sesame oil and red chilli masala"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 480px"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Subtle floating golden oil droplet & mustard seed accents */}
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, -10, 0], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-2 right-8 w-3.5 h-3.5 rounded-full bg-[#E7A51C] shadow-sm pointer-events-none"
            />
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 8, 0], opacity: [0.6, 0.95, 0.6] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute bottom-8 -left-2 w-2.5 h-2.5 rounded-full bg-[#4A2B1B] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Scroll Hint & Muggu Border */}
      <div className="max-w-7xl mx-auto w-full px-4 flex flex-col items-center gap-2.5 mt-4">
        <a
          href="#farm-to-jar"
          className="text-xs font-semibold text-[#4A2B1B]/80 hover:text-[#B92720] transition-colors"
        >
          Scroll to see our journey
        </a>
        <MugguBorder />
      </div>
    </section>
  );
}
