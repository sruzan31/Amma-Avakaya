"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Plane } from "lucide-react";
import reviewsData from "@/data/reviews.json";
import { SplitText } from "@/components/ui/SplitText";

interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  productSlug: string;
  textEn: string;
}

const ROUTES = [
  { label: "USA (Dallas / Bay Area)", d: "M640 165 Q420 50 185 125", cx: 185, cy: 125 },
  { label: "UK (London)", d: "M640 165 Q540 70 465 92", cx: 465, cy: 92 },
  { label: "UAE (Dubai)", d: "M640 165 Q610 140 580 148", cx: 580, cy: 148 },
  { label: "Australia (Sydney)", d: "M640 165 Q760 210 835 270", cx: 835, cy: 270 },
];

export function TestimonialsAndNRI() {
  const reviews = reviewsData as Review[];
  const marqueeList = [...reviews, ...reviews];

  return (
    <section className="py-20 bg-[#FDF8EE] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 text-center">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B3261E]">
          Loved Across the Globe
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314]">
          <SplitText text="Stories from Our Dining Tables" />
        </h2>
      </div>

      {/* Auto-scrolling Marquee */}
      <div className="relative w-full overflow-hidden py-4">
        <div className="animate-marquee gap-6 px-3">
          {marqueeList.map((rev, idx) => (
            <div
              key={`${rev.id}-${idx}`}
              className="w-80 sm:w-96 shrink-0 p-6 rounded-3xl bg-white border border-[#D49B27]/35 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#F2A900] mb-3">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F2A900]" />
                  ))}
                </div>
                <p className="text-sm text-[#3B2314] leading-relaxed">
                  &ldquo;{rev.textEn}&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#F4E9D5] flex items-center justify-between">
                <span className="font-bold text-sm text-[#B3261E]">{rev.name}</span>
                <span className="text-xs text-[#5E3A24]">{rev.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NRI Delivery World Map Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="rounded-3xl bg-gradient-to-br from-[#3B2314] to-[#5E3A24] text-[#FDF8EE] p-6 sm:p-10 shadow-xl border-2 border-[#D49B27]/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F2A900]">
                <Plane className="w-4 h-4" />
                NRI EXPRESS
              </span>
              <h3 className="mt-1 text-2xl sm:text-3xl font-serif font-extrabold">
                Worldwide NRI Delivery
              </h3>
              <p className="mt-2 text-sm text-[#FDF8EE]/85 max-w-2xl">
                Leak-proof vacuum-sealed jars shipped from Hyderabad, Vijayawada &amp; Visakhapatnam to USA, UK, Dubai, and Australia in 5–7 days.
              </p>
            </div>
          </div>

          <div className="relative w-full h-64 sm:h-80 rounded-2xl bg-[#26140B]/70 border border-[#D49B27]/30 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 1000 340" className="w-full h-full">
              <g fill="#4F301D" opacity="0.65">
                <ellipse cx="185" cy="130" rx="115" ry="65" />
                <ellipse cx="265" cy="245" rx="55" ry="60" />
                <ellipse cx="485" cy="105" rx="75" ry="42" />
                <ellipse cx="505" cy="215" rx="68" ry="68" />
                <ellipse cx="675" cy="135" rx="135" ry="68" />
                <ellipse cx="835" cy="268" rx="60" ry="38" />
              </g>

              <circle cx="640" cy="165" r="8" fill="#F2A900" />
              <circle cx="640" cy="165" r="16" fill="#F2A900" opacity="0.25" />
              <text x="640" y="192" textAnchor="middle" fill="#F2A900" fontSize="12" fontWeight="bold">
                HYD / VJA
              </text>

              {ROUTES.map((r, i) => (
                <g key={r.label}>
                  <motion.path
                    d={r.d}
                    fill="none"
                    stroke="#F2A900"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: i * 0.2 }}
                  />
                  <circle cx={r.cx} cy={r.cy} r="5.5" fill="#B3261E" stroke="#FDF8EE" strokeWidth="2" />
                  <text
                    x={r.cx}
                    y={r.cy - 12}
                    textAnchor="middle"
                    fill="#FDF8EE"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    {r.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
