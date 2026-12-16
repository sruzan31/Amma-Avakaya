"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Check, Flame } from "lucide-react";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useAppStore, WeightOption } from "@/lib/store";

export interface Product {
  id: string;
  slug: string;
  nameEn: string;
  nameTe?: string;
  category: string;
  isVeg: boolean;
  spiceLevel: "mild" | "medium" | "hot";
  prices: Record<WeightOption, number>;
  descriptionEn: string;
  ingredientsEn: string[];
  shelfLifeEn: string;
  storageEn: string;
  pairingsEn: string[];
  color: string;
  accentColor: string;
  featured: boolean;
}

const WEIGHTS: WeightOption[] = ["250g", "500g", "1kg"];

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useAppStore();
  const [weight, setWeight] = useState<WeightOption>("500g");
  const [added, setAdded] = useState(false);

  const spiceCount =
    product.spiceLevel === "hot" ? 3 : product.spiceLevel === "medium" ? 2 : 1;

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(
      {
        id: product.id,
        slug: product.slug,
        nameEn: product.nameEn,
        weight,
        price: product.prices[weight],
        color: product.color,
        category: product.category,
      },
      { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="group relative rounded-3xl bg-white border border-[#D49B27]/30 shadow-sm overflow-hidden flex flex-col"
    >
      {/* Top Veg / Non-veg & Spice Badges */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between pointer-events-none">
        <span
          className={`w-5 h-5 rounded-sm border-2 flex items-center justify-center bg-white ${
            product.isVeg ? "border-[#2E5A27]" : "border-[#B3261E]"
          }`}
          title={product.isVeg ? "Vegetarian" : "Non-Vegetarian"}
        >
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              product.isVeg ? "bg-[#2E5A27]" : "bg-[#B3261E]"
            }`}
          />
        </span>

        <span
          className="px-2 py-0.5 rounded-full bg-[#FDF8EE] border border-[#D49B27]/40 text-xs flex items-center gap-0.5"
          title={`Spice level: ${product.spiceLevel}`}
        >
          {Array.from({ length: spiceCount }).map((_, i) => (
            <Flame key={i} className="w-3 h-3 text-[#B3261E] fill-[#B3261E]" />
          ))}
        </span>
      </div>

      {/* Lightweight Illustrated Jar Preview (GPU transform only on hover) */}
      <Link
        href={`/products/${product.slug}`}
        className="block h-52 w-full bg-gradient-to-b from-[#F4E9D5]/75 to-[#FDF8EE]/40 flex items-center justify-center cursor-pointer overflow-hidden"
        aria-label={product.nameEn}
      >
        <div className="transition-transform duration-300 group-hover:scale-105">
          <SceneFallback
            color={product.color}
            label={product.nameEn}
            sublabel={`${weight} • Handmade`}
          />
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <Link
          href={`/products/${product.slug}`}
          className="block group-hover:text-[#B3261E] transition-colors"
        >
          <h3 className="text-lg font-serif font-bold text-[#3B2314] leading-snug">
            {product.nameEn}
          </h3>
        </Link>

        <p className="mt-2 text-xs text-[#5E3A24] line-clamp-2 flex-1">
          {product.descriptionEn}
        </p>

        {/* Weight Selector */}
        <div className="mt-4 flex items-center gap-1.5" role="group" aria-label="Weight">
          {WEIGHTS.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWeight(w)}
              className={`flex-1 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                weight === w
                  ? "bg-[#3B2314] text-[#FDF8EE] border-[#3B2314]"
                  : "bg-[#FDF8EE] text-[#3B2314] border-[#D49B27]/40 hover:border-[#B3261E]"
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        {/* Price + Add to Cart */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xl font-extrabold text-[#B3261E]">
            ₹{product.prices[weight]}
          </span>

          <button
            type="button"
            onClick={handleAdd}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
              added
                ? "bg-[#2E5A27] text-white"
                : "bg-[#B3261E] hover:bg-[#8A1B14] text-[#FDF8EE]"
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
