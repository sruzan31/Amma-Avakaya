"use client";

import React, { useMemo, useState } from "react";
import productsData from "@/data/products.json";
import { ProductCard, Product } from "@/components/ui/ProductCard";
import { SplitText } from "@/components/ui/SplitText";
import { MugguBorder } from "@/components/ui/MugguBorder";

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

export default function ProductsPage() {
  const [category, setCategory] = useState<string>("all");
  const [spice, setSpice] = useState<string>("all");
  const [vegOnly, setVegOnly] = useState(false);

  const products = productsData as Product[];

  const filtered = useMemo(() => {
    return products
      .filter((p) => (category === "all" ? true : p.category === category))
      .filter((p) => (spice === "all" ? true : p.spiceLevel === spice))
      .filter((p) => (vegOnly ? p.isVeg : true));
  }, [products, category, spice, vegOnly]);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#FDF8EE] bg-kalamkari-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B3261E]">
            Our Heirloom Range
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-serif font-extrabold text-[#3B2314]">
            <SplitText text="Pickles, Podis & Traditional Sweets" />
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5E3A24]">
            Browse our full collection of Mango Avakaya, Gongura Pickle, Kandi Podi, Pootharekulu, Chekkalu, and more.
          </p>
        </div>

        <MugguBorder className="mb-8" />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 p-4 rounded-2xl bg-white border border-[#D49B27]/30 shadow-xs">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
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
                    ? "bg-[#3B2314] text-[#FDF8EE]"
                    : "bg-[#F4E9D5]/60 text-[#5E3A24] hover:bg-[#D49B27]/30"
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
