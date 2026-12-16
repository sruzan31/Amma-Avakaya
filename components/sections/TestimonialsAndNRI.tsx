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

// Accurate equirectangular-projected coordinates on a 1000x500 world map
// Origin: Hyderabad / Vijayawada (~17°N, 79°E) -> (719, 202)
const ORIGIN = { x: 719, y: 202, label: "HYD / VJA" };

const ROUTES = [
  {
    label: "USA (Dallas / Bay Area)",
    d: "M719 202 Q475 45 230 158",
    cx: 230,
    cy: 158,
  },
  {
    label: "UK (London)",
    d: "M719 202 Q610 85 500 107",
    cx: 500,
    cy: 107,
  },
  {
    label: "UAE (Dubai)",
    d: "M719 202 Q686 175 653 180",
    cx: 653,
    cy: 180,
  },
  {
    label: "Australia (Sydney)",
    d: "M719 202 Q835 235 919 344",
    cx: 919,
    cy: 344,
  },
];

export function TestimonialsAndNRI() {
  const reviews = reviewsData as Review[];
  const marqueeList = [...reviews, ...reviews];

  return (
    <section className="py-20 bg-[#FFF9EF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 text-center">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B92720]">
          Loved Across the Globe
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#4A2B1B]">
          <SplitText text="Stories from Our Dining Tables" />
        </h2>
      </div>

      {/* Auto-scrolling Marquee */}
      <div className="relative w-full overflow-hidden py-4">
        <div className="animate-marquee gap-6 px-3">
          {marqueeList.map((rev, idx) => (
            <div
              key={`${rev.id}-${idx}`}
              className="w-80 sm:w-96 shrink-0 p-6 rounded-3xl bg-white border border-[#E7A51C]/35 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#E7A51C] mb-3">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E7A51C]" />
                  ))}
                </div>
                <p className="text-sm text-[#4A2B1B] leading-relaxed">
                  &ldquo;{rev.textEn}&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#F3E8D4] flex items-center justify-between">
                <span className="font-bold text-sm text-[#B92720]">{rev.name}</span>
                <span className="text-xs text-[#4A2B1B]/75">{rev.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NRI Delivery World Map Section (Preserved Dark Brown & Gold Theme) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="rounded-3xl bg-gradient-to-br from-[#4A2B1B] to-[#3A2013] text-[#FFF9EF] p-6 sm:p-10 shadow-xl border-2 border-[#E7A51C]/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E7A51C]">
                <Plane className="w-4 h-4" />
                NRI EXPRESS
              </span>
              <h3 className="mt-1 text-2xl sm:text-3xl font-serif font-extrabold">
                Worldwide NRI Delivery
              </h3>
              <p className="mt-2 text-sm text-[#FFF9EF]/85 max-w-2xl">
                Leak-proof vacuum-sealed jars shipped from Hyderabad, Vijayawada &amp; Visakhapatnam to USA, UK, Dubai, and Australia.
              </p>
            </div>
          </div>

          <div className="relative w-full h-64 sm:h-80 rounded-2xl bg-[#2B170D] border border-[#E7A51C]/30 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 1000 440" className="w-full h-full">
              {/* Accurate Continental Landmass Silhouettes */}
              <g fill="#5A3623" opacity="0.72">
                {/* North America */}
                <path d="M90 80 L280 70 L325 140 L265 195 L195 205 L145 160 Z" />
                {/* South America */}
                <path d="M275 235 L345 255 L335 365 L285 395 L260 305 Z" />
                {/* Europe */}
                <path d="M465 75 L575 70 L585 135 L475 140 Z" />
                {/* Africa */}
                <path d="M475 155 L590 155 L615 240 L555 345 L495 300 L465 215 Z" />
                {/* Asia */}
                <path d="M590 70 L860 75 L885 185 L775 235 L665 220 L595 160 Z" />
                {/* Australia */}
                <path d="M820 295 L935 295 L945 365 L835 375 Z" />
              </g>

              {/* Origin Marker */}
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r="7" fill="#E7A51C" />
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r="15" fill="#E7A51C" opacity="0.25" />
              <text
                x={ORIGIN.x}
                y={ORIGIN.y + 24}
                textAnchor="middle"
                fill="#E7A51C"
                fontSize="11"
                fontWeight="bold"
              >
                {ORIGIN.label}
              </text>

              {/* Animated Golden Shipping Routes */}
              {ROUTES.map((r, i) => (
                <g key={r.label}>
                  <motion.path
                    d={r.d}
                    fill="none"
                    stroke="#E7A51C"
                    strokeWidth="2.2"
                    strokeDasharray="6 5"
                    initial={{ pathLength: 0, opacity: 0.45 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.2 }}
                  />
                  <circle
                    cx={r.cx}
                    cy={r.cy}
                    r="5.5"
                    fill="#B92720"
                    stroke="#FFF9EF"
                    strokeWidth="2"
                  />
                  <text
                    x={r.cx}
                    y={r.cy - 12}
                    textAnchor="middle"
                    fill="#FFF9EF"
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
