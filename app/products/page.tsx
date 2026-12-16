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
    image: "/images/hero/hero-avakaya-jar.webp",
  },
  {
    id: "veg",
    label: "Veg Pickles",
    title: "Traditional Vegetarian Pickles.",
    description:
      "Discover mango, gongura, lemon, amla and other vegetarian pickles prepared with traditional spices and authentic flavours.",
    image: "/images/products/mango-avakaya.webp",
  },
  {
    id: "non-veg",
    label: "Non-Veg Pickles",
    title: "Bold Flavours, Traditional Recipes.",
    description:
      "Explore the available non-vegetarian pickle varieties prepared using traditional Andhra-inspired recipes.",
    image: "/images/products/mutton-pickle.webp",
  },
  {
    id: "podulu",
    label: "Podis (Powders)",
    title: "The Flavours of a Traditional Andhra Kitchen.",
    description:
      "Explore roasted lentil powders, curry leaf podi and other traditional spice blends.",
    image: "/images/products/kandi-podi.webp",
  },
  {
    id: "sweets",
    label: "Sweets & Snacks",
    title: "A Little Taste of Tradition.",
    description:
      "Discover traditional Andhra sweets and snacks prepared for celebrations, sharing and everyday enjoyment.",
    image: "/images/products/pootharekulu.webp",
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
    <div className="pt-28 pb-20 min-h-screen bg-[#FDF8EE] bg-kalamkari-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B3261E]">
            Amma Avakaya Collection
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-serif font-extrabold text-[#3B2314]">
            <SplitText text="Pickles, Podis & Traditional Sweets" />
          </h1>
        </div>

        <MugguBorder className="mb-8" />

        {/* Dynamic Category Introduction Banner (uncropped jar with object-contain) */}
        <div className="mb-8 rounded-3xl bg-white border border-[#F2A900]/35 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCat.id}
              initial={{ opacity: 0.4, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-12 items-center gap-4"
            >
              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10">
                <span className="inline-block px-3 py-1 rounded-full bg-[#F4E9D5] text-xs font-bold text-[#B3261E] uppercase tracking-wider mb-3">
                  {activeCat.label} • Showing {filtered.length} of {products.length}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#3B2314]">
                  {activeCat.title}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#3B2314]/80 leading-relaxed max-w-xl">
                  {activeCat.description}
                </p>
              </div>
              <div className="md:col-span-5 relative h-56 sm:h-64 bg-[#FDF8EE] flex items-center justify-center p-4">
                <Image
                  src={activeCat.image}
                  alt={activeCat.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-contain p-3"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Category & Spice Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 p-4 rounded-2xl bg-white border border-[#F2A900]/30 shadow-xs">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                aria-pressed={category === cat.id}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  category === cat.id
                    ? "bg-[#B3261E] text-[#FDF8EE]"
                    : "bg-[#F4E9D5]/70 text-[#3B2314] hover:bg-[#F2A900]/30"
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
              aria-pressed={vegOnly}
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
                aria-pressed={spice === lvl.id}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  spice === lvl.id
                    ? "bg-[#3B2314] text-[#FDF8EE]"
                    : "bg-[#F4E9D5]/60 text-[#3B2314] hover:bg-[#F2A900]/30"
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#F2A900]/30">
            <p className="text-base font-semibold text-[#3B2314]">
              No products match that combination. Try selecting &ldquo;All Spice&rdquo; or another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
