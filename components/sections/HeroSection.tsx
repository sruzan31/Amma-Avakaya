"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitText } from "@/components/ui/SplitText";
import { MugguBorder } from "@/components/ui/MugguBorder";

gsap.registerPlugin(ScrollTrigger);

const JAR_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEyIiBoZWlnaHQ9IjEyIiBmaWxsPSIjRjNFOEQ0Ii8+PC9zdmc+";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const entranceRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  // Pause continuous jar animation when hero is off-screen
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const entrance = entranceRef.current;
    const parallaxEl = parallaxRef.current;
    const scrollWrap = scrollWrapRef.current;
    if (!section || !entrance || !parallaxEl || !scrollWrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // 1. GSAP Load Entrance + ScrollTrigger Zoom
    const ctx = gsap.context(() => {
      gsap.fromTo(
        entrance,
        { y: 36, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }
      );

      gsap.to(scrollWrap, {
        scale: 1.09,
        y: -24,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    // 2. Subtle 2D pointer parallax (max ±8px, zero flat 3D rotation, zero React state)
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-8, Math.min(8, nx * 8));
      targetY = Math.max(-8, Math.min(8, ny * 8));
    };

    const onMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.07;
      curY += (targetY - curY) * 0.07;
      parallaxEl.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    section.addEventListener("mousemove", onMouseMove, { passive: true });
    section.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      section.removeEventListener("mousemove", onMouseMove);
      section.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] pt-24 pb-6 flex flex-col justify-between bg-gradient-to-br from-[#FFF9EF] via-[#F3E8D4] to-[#F7DFB9] bg-kalamkari-subtle"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4 py-4">
        {/* Left Copy */}
        <div className="lg:col-span-6 text-center lg:text-left z-10">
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

        {/* Right Oversized Transparent Mango Avakaya Jar (45-55% desktop width) */}
        <div className="lg:col-span-6 flex items-center justify-center relative z-10">
          <div
            ref={scrollWrapRef}
            className="relative w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[600px] xl:max-w-[660px] h-[380px] sm:h-[460px] lg:h-[600px] xl:h-[660px] flex items-center justify-center"
          >
            {/* Soft Warm Radial Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full bg-radial from-[#E7A51C]/25 via-[#FFF9EF]/40 to-transparent blur-3xl pointer-events-none"
            />

            {/* Entrance + Pointer Parallax + Subtle Float/Sway */}
            <div ref={entranceRef} className="relative w-full h-full flex items-center justify-center">
              <div ref={parallaxRef} className="relative w-full h-full flex items-center justify-center">
                <div
                  className={`relative w-full h-full hero-jar-float ${
                    !inView ? "hero-jar-paused" : ""
                  }`}
                >
                  <Image
                    src="/images/hero/hero-avakaya-jar.webp"
                    alt="Amma Avakaya — Large transparent glass jar of Andhra Mango Avakaya pickle with maroon lid and golden oil"
                    fill
                    priority
                    placeholder="blur"
                    blurDataURL={JAR_BLUR_DATA_URL}
                    sizes="(max-width: 768px) 90vw, (max-width: 1280px) 560px, 660px"
                    className="object-contain select-none"
                  />
                </div>
              </div>
            </div>

            {/* Soft Realistic Ground Shadow */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[54%] h-7 rounded-full bg-[#4A2B1B]/25 blur-md pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Scroll Hint & Muggu Border */}
      <div className="max-w-7xl mx-auto w-full px-4 flex flex-col items-center gap-2.5 mt-4 relative z-0">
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
