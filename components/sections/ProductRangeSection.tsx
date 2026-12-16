"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import productsData from "@/data/products.json";
import { ProductCard, Product } from "@/components/ui/ProductCard";
import { SplitText } from "@/components/ui/SplitText";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "veg", label: "Veg Pickles" },
  { id: "non-veg", label: "Non-Veg Pickles" },
  { id: "podulu", label: "Podis (Powders)" },
  { id: "sweets", label: "Sweets & Snacks" },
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

  const filtered = useMemo(() => {
    return products
      .filter((p) => (category === "all" ? true : p.category === category))
      .filter((p) => (spice === "all" ? true : p.spiceLevel === spice))
      .slice(0, limit);
  }, [products, category, spice, limit]);

  return (
    <section id="products" className="py-20 bg-[#F4E9D5]/45 bg-kalamkari-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B3261E]">
              Our Heirloom Range
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314]">
              <SplitText text="Pickles, Podis & Traditional Sweets" />
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5E3A24] max-w-2xl">
              Explore our small-batch Mango Avakaya, Gongura Pickle, Kandi Podi, Pootharekulu, and Chekkalu. Click any jar to inspect in 3D.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B2314] hover:bg-[#B3261E] text-[#FDF8EE] text-sm font-bold transition-colors shrink-0 self-start md:self-auto"
          >
            <span>View All Products ({products.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category & Spice Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  category === cat.id
                    ? "bg-[#B3261E] text-[#FDF8EE]"
                    : "bg-white text-[#3B2314] border border-[#D49B27]/40 hover:bg-[#F2A900]/20"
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
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  spice === lvl.id
                    ? "bg-[#2E5A27] text-[#FDF8EE]"
                    : "bg-white text-[#5E3A24] border border-[#D49B27]/30 hover:border-[#2E5A27]"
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
    </section>
  );
}
