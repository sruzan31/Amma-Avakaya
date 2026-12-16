"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import productsData from "@/data/products.json";
import { ProductCard, Product } from "@/components/ui/ProductCard";
import { SplitText } from "@/components/ui/SplitText";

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

export function ProductRangeSection({ limit = 8 }: { limit?: number }) {
  const [category, setCategory] = useState<string>("all");
  const [spice, setSpice] = useState<string>("all");

  const products = productsData as Product[];
  const activeCat = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];

  const matching = useMemo(() => {
    return products
      .filter((p) => (category === "all" ? true : p.category === category))
      .filter((p) => (spice === "all" ? true : p.spiceLevel === spice));
  }, [products, category, spice]);

  // Show full category results whenever a filter is active; apply homepage cap only for unfiltered "All"
  const displayed = useMemo(() => {
    if (category === "all" && spice === "all") {
      return matching.slice(0, limit);
    }
    return matching;
  }, [matching, category, spice, limit]);

  return (
    <section id="products" className="py-20 bg-[#F4E9D5]/45 bg-kalamkari-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B3261E]">
              Our Heirloom Range
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314]">
              <SplitText text="Pickles, Podis & Traditional Sweets" />
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B2314] hover:bg-[#B3261E] text-[#FDF8EE] text-sm font-bold transition-colors shrink-0 self-start md:self-auto"
          >
            <span>View All Products ({products.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Intro Banner (properly framed, uncropped jar with object-contain) */}
        <div className="mb-8 rounded-3xl bg-[#FDF8EE] border border-[#F2A900]/35 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCat.id}
              initial={{ opacity: 0.45 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.45 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-12 items-center gap-4"
            >
              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10">
                <span className="inline-block px-3 py-1 rounded-full bg-[#F4E9D5] text-xs font-bold text-[#B3261E] uppercase tracking-wider mb-3">
                  {activeCat.label} • {matching.length} Products
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#3B2314]">
                  {activeCat.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#3B2314]/80 max-w-xl leading-relaxed">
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
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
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
                    : "bg-white text-[#3B2314] border border-[#F2A900]/40 hover:bg-[#F2A900]/20"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SPICE_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSpice(lvl.id)}
                aria-pressed={spice === lvl.id}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  spice === lvl.id
                    ? "bg-[#2E5A27] text-[#FDF8EE]"
                    : "bg-white text-[#3B2314] border border-[#F2A900]/30 hover:border-[#2E5A27]"
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayed.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
