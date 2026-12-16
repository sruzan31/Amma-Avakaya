"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SplitText } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    step: "01",
    title: "Orchard-Fresh Raw Mangoes",
    desc: "Crisp, tart Jalalu and Pedda Rasalu mangoes hand-picked at dawn from Nuzvid and Ulavapadu orchards.",
    image: "/images/story/stage-01.webp",
  },
  {
    step: "02",
    title: "Hand-Cutting & Sun Drying",
    desc: "Cut into uniform bone-in pieces with a traditional katti-peeta and wiped bone-dry on fresh cotton cloth.",
    image: "/images/story/stage-02.webp",
  },
  {
    step: "03",
    title: "Stone-Grinding the Spices",
    desc: "Guntur Sannam red chillies, mustard seeds, fenugreek, turmeric, and garlic pounded in a stone mortar.",
    image: "/images/story/stage-03.webp",
  },
  {
    step: "04",
    title: "Cold-Pressed Gingelly Oil",
    desc: "Hand-mixed with pure wooden-ghani sesame and groundnut oil until every mango piece glistens.",
    image: "/images/story/stage-04.webp",
  },
  {
    step: "05",
    title: "Curing in Ceramic Bharanis",
    desc: "Aged in traditional glazed ceramic jars under warm sunlight for three days so spices infuse deeply.",
    image: "/images/story/stage-05.webp",
  },
  {
    step: "06",
    title: "Ready-to-Serve Mango Avakaya",
    desc: "Zero preservatives, airtight spill-proof glass jars ready for your dining table.",
    image: "/images/story/stage-06.webp",
  },
];

const BADGES = [
  "No Preservatives",
  "Cold-Pressed Oils",
  "Hand-Picked Ingredients",
];

export function FarmToJarStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".story-stage-card");
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveStage(index),
          onEnterBack: () => setActiveStage(index),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const current = STAGES[activeStage] || STAGES[0];

  return (
    <section
      id="farm-to-jar"
      ref={containerRef}
      className="relative py-20 bg-[#FDF8EE] border-b border-[#F2A900]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#2E5A27]">
            Our Traditional Preparation Process
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314]">
            <SplitText text="From Farm to Jar" />
          </h2>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {BADGES.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F4E9D5] border border-[#F2A900]/50 text-xs font-bold text-[#3B2314]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A27]" />
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 6 Narrative Stage Buttons on Left */}
          <div className="lg:col-span-6 space-y-4 order-2 lg:order-1">
            {STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  aria-pressed={isActive}
                  className={`story-stage-card w-full text-left p-5 sm:p-6 rounded-3xl border-2 transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white border-[#B3261E] shadow-md"
                      : "bg-[#F4E9D5]/55 border-[#F2A900]/25 opacity-85 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center font-serif font-extrabold text-base shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#B3261E] text-[#FDF8EE]"
                          : "bg-[#F2A900]/25 text-[#3B2314]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-[#3B2314]">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#3B2314]/80 leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Documentary Stage Image on Right */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 aspect-[4/3] w-full rounded-3xl bg-[#F4E9D5] border-2 border-[#F2A900]/40 overflow-hidden relative shadow-lg order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={shouldReduceMotion ? false : { opacity: 0.45, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0.45 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative w-full h-full"
              >
                <Image
                  src={current.image}
                  alt={`${current.title} — ${current.desc}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B2314]/80 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap justify-between items-center gap-2 pointer-events-none z-10">
              <span className="px-3.5 py-1.5 rounded-full bg-[#3B2314]/90 text-[#FDF8EE] text-xs font-bold">
                Stage {current.step} / 06
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#F2A900] text-[#3B2314] text-xs font-bold shadow-sm">
                {current.title}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
