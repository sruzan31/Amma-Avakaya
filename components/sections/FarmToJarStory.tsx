"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";
import { ScrollStoryScene } from "@/components/3d/ScrollStoryScene";
import { SplitText } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    step: "01",
    title: "Orchard-Fresh Raw Mangoes",
    desc: "Crisp, tart Jalalu and Pedda Rasalu mangoes hand-picked at dawn from Nuzvid and Ulavapadu orchards.",
  },
  {
    step: "02",
    title: "Hand-Cutting & Sun Drying",
    desc: "Cut into uniform bone-in pieces with a traditional katti-peeta and wiped bone-dry on fresh cotton cloth.",
  },
  {
    step: "03",
    title: "Stone-Grinding the Spices",
    desc: "Guntur Sannam red chillies, mustard seeds, fenugreek, turmeric, and garlic pounded in a stone mortar.",
  },
  {
    step: "04",
    title: "Cold-Pressed Gingelly Oil",
    desc: "Hand-mixed with pure wooden-ghani sesame and groundnut oil until every mango piece glistens.",
  },
  {
    step: "05",
    title: "Curing in Ceramic Bharanis",
    desc: "Aged in traditional glazed ceramic jars under warm sunlight for three days so spices infuse deeply.",
  },
  {
    step: "06",
    title: "Sealed Fresh for Your Home",
    desc: "Zero preservatives, airtight spill-proof jars ready for local and international delivery.",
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

  return (
    <section
      id="farm-to-jar"
      ref={containerRef}
      className="relative py-20 bg-[#FDF8EE] border-b border-[#D49B27]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#2E5A27]">
            From Farm to Jar
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314]">
            <SplitText text="Every Spoon Holds Ammamma's Love" />
          </h2>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {BADGES.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F4E9D5] border border-[#D49B27]/50 text-xs font-bold text-[#3B2314]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A27]" />
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky 3D Jar Canvas */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 h-[320px] sm:h-[420px] rounded-3xl bg-gradient-to-br from-[#F4E9D5] to-[#FDF8EE] border-2 border-[#D49B27]/40 overflow-hidden relative">
            <ScrollStoryScene activeStage={activeStage} />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-[#3B2314]/85 text-[#FDF8EE] text-xs font-bold">
                0{activeStage + 1} / 06
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F2A900] text-[#3B2314] text-xs font-bold">
                {STAGES[activeStage]?.title}
              </span>
            </div>
          </div>

          {/* 6 Narrative Stages */}
          <div className="lg:col-span-7 space-y-5">
            {STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <div
                  key={stage.step}
                  onClick={() => setActiveStage(idx)}
                  className={`story-stage-card p-6 rounded-3xl border-2 transition-transform duration-300 cursor-pointer ${
                    isActive
                      ? "bg-white border-[#B3261E] shadow-md scale-[1.01]"
                      : "bg-[#F4E9D5]/45 border-[#D49B27]/25 opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-serif font-extrabold text-lg shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#B3261E] text-[#FDF8EE]"
                          : "bg-[#D49B27]/25 text-[#3B2314]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-[#3B2314]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#5E3A24] leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
