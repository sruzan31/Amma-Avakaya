"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import productsData from "@/data/products.json";
import { ProductCard, Product } from "@/components/ui/ProductCard";
import { SplitText } from "@/components/ui/SplitText";
import { MugguBorder } from "@/components/ui/MugguBorder";

const CATEGORIES = [
  {
    id: "all",
    label: "All",
    title: "Taste the Tradition of Andhra.",
    description:
      "Explore our collection of handcrafted pickles, traditional podis, homemade sweets and authentic regional favourites.",
    image: "/images/categories/all.webp",
  },
  {
    id: "veg",
    label: "Veg Pickles",
    title: "Traditional Vegetarian Pickles.",
    description:
      "Discover mango, gongura, lemon, amla and other vegetarian pickles prepared with traditional spices and authentic flavours.",
    image: "/images/categories/veg.webp",
  },
  {
    id: "non-veg",
    label: "Non-Veg Pickles",
    title: "Bold Flavours, Traditional Recipes.",
    description:
      "Explore the available non-vegetarian pickle varieties prepared using traditional Andhra-inspired recipes.",
    image: "/images/categories/non-veg.webp",
  },
  {
    id: "podulu",
    label: "Podis (Powders)",
    title: "The Flavours of a Traditional Andhra Kitchen.",
    description:
      "Explore roasted lentil powders, curry leaf podi and other traditional spice blends.",
    image: "/images/categories/podulu.webp",
  },
  {
    id: "sweets",
    label: "Sweets & Snacks",
    title: "A Little Taste of Tradition.",
    description:
      "Discover traditional Andhra sweets and snacks prepared for celebrations, sharing and everyday enjoyment.",
    image: "/images/categories/sweets.webp",
  },
] as const;

const SPICE_LEVELS = [
  { id: "all", label: "All Spice" },
  { id: "mild", label: "Mild" },
  { id: "medium", label: "Medium" },
  { id: "hot", label: "Hot & Fiery" },
] as const;

export default function ProductsPage() {
  const [category, setCategory] = useState<string>("all");
  const [spice, setSpice] = useState<string>("all");
  const [vegOnly, setVegOnly] = useState(false);

  const products = productsData as Product[];
  const activeCat = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];

  const filtered = useMemo(() => {
    return products
      .filter((p) => (category === "all" ? true : p.category === category))
      .filter((p) => (spice === "all" ? true : p.spiceLevel === spice))
      .filter((p) => (vegOnly ? p.isVeg : true));
  }, [products, category, spice, vegOnly]);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#FFF9EF] bg-kalamkari-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B92720]">
            Amma Avakaya Collection
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-serif font-extrabold text-[#4A2B1B]">
            <SplitText text="Pickles, Podis & Traditional Sweets" />
          </h1>
        </div>

        <MugguBorder className="mb-8" />

        {/* Dynamic Category Introduction Banner */}
        <div className="mb-8 rounded-3xl bg-white border border-[#E7A51C]/35 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCat.id}
              initial={{ opacity: 0.4, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-12 items-center"
            >
              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10">
                <span className="inline-block px-3 py-1 rounded-full bg-[#F3E8D4] text-xs font-bold text-[#B92720] uppercase tracking-wider mb-3">
                  {activeCat.label}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#4A2B1B]">
                  {activeCat.title}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#4A2B1B]/80 leading-relaxed max-w-xl">
                  {activeCat.description}
                </p>
              </div>
              <div className="md:col-span-5 relative h-52 sm:h-60 md:h-64 bg-[#F3E8D4]">
                <Image
                  src={activeCat.image}
                  alt={activeCat.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Category & Spice Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 p-4 rounded-2xl bg-white border border-[#E7A51C]/30 shadow-xs">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  category === cat.id
                    ? "bg-[#B92720] text-[#FFF9EF]"
                    : "bg-[#F3E8D4]/70 text-[#4A2B1B] hover:bg-[#E7A51C]/30"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                vegOnly
                  ? "bg-[#2E5A27] text-white border-[#2E5A27]"
                  : "bg-white text-[#2E5A27] border-[#2E5A27]/40"
              }`}
            >
              Veg Only
            </button>
            {SPICE_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSpice(lvl.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  spice === lvl.id
                    ? "bg-[#4A2B1B] text-[#FFF9EF]"
                    : "bg-[#F3E8D4]/60 text-[#4A2B1B] hover:bg-[#E7A51C]/30"
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
