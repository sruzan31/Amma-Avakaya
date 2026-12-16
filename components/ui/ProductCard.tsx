"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Check, Flame } from "lucide-react";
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
  image: string;
}

const WEIGHTS: WeightOption[] = ["250g", "500g", "1kg"];

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useAppStore();
  const [weight, setWeight] = useState<WeightOption>("500g");
  const [added, setAdded] = useState(false);

  const spiceCount =
    product.spiceLevel === "hot" ? 3 : product.spiceLevel === "medium" ? 2 : 1;

  const currentPrice = product.prices[weight];

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(
      {
        id: product.id,
        slug: product.slug,
        nameEn: product.nameEn,
        weight,
        price: currentPrice,
        color: product.color,
        category: product.category,
        image: product.image,
      },
      { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative rounded-3xl bg-white border border-[#F2A900]/30 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
    >
      {/* Top Veg / Non-veg & Spice Badges */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between pointer-events-none">
        <span
          className={`w-5 h-5 rounded-sm border-2 flex items-center justify-center bg-white/95 ${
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
          className="px-2 py-0.5 rounded-full bg-[#FDF8EE]/95 border border-[#F2A900]/40 text-xs flex items-center gap-0.5"
          title={`Spice level: ${product.spiceLevel}`}
        >
          {Array.from({ length: spiceCount }).map((_, i) => (
            <Flame key={i} className="w-3 h-3 text-[#B3261E] fill-[#B3261E]" />
          ))}
        </span>
      </div>

      {/* Consistent Uncropped Jar Image Area */}
      <Link
        href={`/products/${product.slug}`}
        className="block relative h-60 w-full bg-[#FDF8EE] overflow-hidden cursor-pointer"
        aria-label={product.nameEn}
      >
        <Image
          src={product.image}
          alt={`${product.nameEn} — handmade traditional jar`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          loading="lazy"
          className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105"
        />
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

        <p className="mt-2 text-xs text-[#3B2314]/80 line-clamp-2 flex-1">
          {product.descriptionEn}
        </p>

        {/* Weight Selector */}
        <div className="mt-4 flex items-center gap-1.5" role="group" aria-label="Weight">
          {WEIGHTS.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWeight(w)}
              aria-pressed={weight === w}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                weight === w
                  ? "bg-[#3B2314] text-[#FDF8EE] border-[#3B2314]"
                  : "bg-[#FDF8EE] text-[#3B2314] border-[#F2A900]/40 hover:border-[#B3261E]"
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        {/* Dynamic Price + Add to Cart */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xl font-extrabold text-[#B3261E]" data-testid="product-price">
            ₹{currentPrice}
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
