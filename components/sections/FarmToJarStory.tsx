"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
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
    title: "Traditional Amma Avakaya Ready",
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
      className="relative py-20 bg-[#FFF9EF] border-b border-[#E7A51C]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#2E5A27]">
            From Farm to Jar
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#4A2B1B]">
            <SplitText text="Every Spoon Holds Ammamma's Love" />
          </h2>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {BADGES.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F3E8D4] border border-[#E7A51C]/50 text-xs font-bold text-[#4A2B1B]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A27]" />
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 6 Narrative Stages on Left */}
          <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
            {STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <div
                  key={stage.step}
                  onClick={() => setActiveStage(idx)}
                  className={`story-stage-card p-6 rounded-3xl border-2 transition-transform duration-300 cursor-pointer ${
                    isActive
                      ? "bg-white border-[#B92720] shadow-md scale-[1.01]"
                      : "bg-[#F3E8D4]/55 border-[#E7A51C]/25 opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-serif font-extrabold text-lg shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#B92720] text-[#FFF9EF]"
                          : "bg-[#E7A51C]/25 text-[#4A2B1B]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-[#4A2B1B]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#4A2B1B]/80 leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Photorealistic Story Stage Image on Right */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 h-[340px] sm:h-[460px] rounded-3xl bg-[#F3E8D4] border-2 border-[#E7A51C]/40 overflow-hidden relative shadow-lg order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0.35, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative w-full h-full"
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A2B1B]/75 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-5 left-5 right-5 flex justify-between items-center pointer-events-none z-10">
              <span className="px-3.5 py-1.5 rounded-full bg-[#4A2B1B]/90 text-[#FFF9EF] text-xs font-bold">
                Stage {current.step} / 06
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#E7A51C] text-[#4A2B1B] text-xs font-bold shadow-sm">
                {current.title}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
