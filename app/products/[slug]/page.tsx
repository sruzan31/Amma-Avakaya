"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check, Rotate3d, Star, ArrowLeft, Plus, Minus, Camera } from "lucide-react";
import productsData from "@/data/products.json";
import reviewsData from "@/data/reviews.json";
import { ProductJarCanvas } from "@/components/3d/ProductJarCanvas";
import { ProductCard, Product } from "@/components/ui/ProductCard";
import { useAppStore, WeightOption } from "@/lib/store";

const WEIGHTS: WeightOption[] = ["250g", "500g", "1kg"];

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { addToCart } = useAppStore();

  const products = productsData as Product[];
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const [weight, setWeight] = useState<WeightOption>("500g");
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<"photo" | "3d">("photo");
  const [added, setAdded] = useState(false);

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const productReviews = reviewsData.filter((r) => r.productSlug === product.slug);
  const displayReviews =
    productReviews.length > 0 ? productReviews : reviewsData.slice(0, 2);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    for (let i = 0; i < quantity; i++) {
      addToCart(
        {
          id: product.id,
          slug: product.slug,
          nameEn: product.nameEn,
          weight,
          price: product.prices[weight],
          color: product.color,
          category: product.category,
          image: product.image,
        },
        i === 0 ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined
      );
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameEn,
    description: product.descriptionEn,
    image: product.image,
    brand: { "@type": "Brand", name: "Amma Avakaya" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.prices["500g"],
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#FFF9EF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A2B1B] hover:text-[#B92720] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pickles and Podis</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Photorealistic Product Gallery + 3D Toggle */}
          <div className="lg:col-span-6 space-y-4">
            <div className="h-[380px] sm:h-[480px] rounded-3xl bg-[#F3E8D4]/60 border-2 border-[#E7A51C]/40 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {viewMode === "photo" ? (
                  <motion.div
                    key={`${product.slug}-${weight}`}
                    initial={{ opacity: 0.4, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={product.image}
                      alt={`${product.nameEn} (${weight})`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain p-4"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="3d-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full"
                  >
                    <ProductJarCanvas
                      color={product.color}
                      accentColor={product.accentColor}
                      labelTitle={product.nameEn}
                      labelSubtitle={`${weight} • Cold-Pressed`}
                      interactive
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* View Mode Switcher */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 p-1 rounded-full bg-[#4A2B1B]/90 text-[#FFF9EF] text-xs font-semibold shadow-md">
                <button
                  type="button"
                  onClick={() => setViewMode("photo")}
                  className={`px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === "photo"
                      ? "bg-[#E7A51C] text-[#4A2B1B]"
                      : "hover:text-[#E7A51C]"
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Studio Photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("3d")}
                  className={`px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === "3d"
                      ? "bg-[#E7A51C] text-[#4A2B1B]"
                      : "hover:text-[#E7A51C]"
                  }`}
                >
                  <Rotate3d className="w-3.5 h-3.5" />
                  <span>Interactive 3D</span>
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode("photo")}
                className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-colors cursor-pointer bg-white ${
                  viewMode === "photo" ? "border-[#B92720]" : "border-[#E7A51C]/35"
                }`}
              >
                <Image
                  src={product.image}
                  alt={product.nameEn}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={`w-20 h-20 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 text-xs font-bold transition-colors cursor-pointer bg-[#F3E8D4]/70 text-[#4A2B1B] ${
                  viewMode === "3d" ? "border-[#B92720]" : "border-[#E7A51C]/35"
                }`}
              >
                <Rotate3d className="w-5 h-5 text-[#B92720]" />
                <span>3D Jar</span>
              </button>
            </div>
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#F3E8D4] text-xs font-bold text-[#B92720] uppercase tracking-wider mb-3">
                {product.isVeg ? "Vegetarian" : "Non-Vegetarian"} •{" "}
                {product.spiceLevel.toUpperCase()}
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#4A2B1B]">
                {product.nameEn}
              </h1>
              <p className="mt-4 text-base text-[#4A2B1B]/85 leading-relaxed">
                {product.descriptionEn}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E7A51C]/35 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-extrabold text-[#B92720]">
                  ₹{product.prices[weight] * quantity}
                </span>
                <span className="text-xs font-semibold text-[#2E5A27]">
                  In Stock • Fresh Batch
                </span>
              </div>

              {/* Weight Selector */}
              <div className="flex gap-2">
                {WEIGHTS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeight(w)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                      weight === w
                        ? "bg-[#4A2B1B] text-[#FFF9EF] border-[#4A2B1B]"
                        : "bg-[#FFF9EF] text-[#4A2B1B] border-[#E7A51C]/40 hover:border-[#B92720]"
                    }`}
                  >
                    {w} — ₹{product.prices[w]}
                  </button>
                ))}
              </div>

              {/* Quantity Selector + Add to Cart */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[#E7A51C]/40 bg-[#FFF9EF]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#4A2B1B] hover:bg-[#F3E8D4] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-bold text-[#4A2B1B]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#4A2B1B] hover:bg-[#F3E8D4] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer ${
                    added
                      ? "bg-[#2E5A27] text-white"
                      : "bg-[#B92720] hover:bg-[#8A1B14] text-[#FFF9EF]"
                  }`}
                >
                  {added ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                  <span>{added ? "Added!" : "Add to Cart"}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F3E8D4]/60 border border-[#E7A51C]/25">
                <h2 className="font-bold text-sm text-[#4A2B1B] mb-2">
                  Ingredients
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {product.ingredientsEn.map((ing) => (
                    <span
                      key={ing}
                      className="px-2.5 py-1 rounded-full bg-white text-xs text-[#4A2B1B] border border-[#E7A51C]/30"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F3E8D4]/60 border border-[#E7A51C]/25 space-y-2">
                <div>
                  <h2 className="font-bold text-sm text-[#4A2B1B]">Shelf Life</h2>
                  <p className="text-xs text-[#4A2B1B]/80">{product.shelfLifeEn}</p>
                </div>
                <div>
                  <h2 className="font-bold text-sm text-[#4A2B1B]">How to Store</h2>
                  <p className="text-xs text-[#4A2B1B]/80">{product.storageEn}</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#E7A51C]/30">
              <h2 className="font-bold text-sm text-[#4A2B1B] mb-2">Best Pairings</h2>
              <div className="flex flex-wrap gap-2">
                {product.pairingsEn.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1 rounded-full bg-[#2E5A27]/10 text-[#2E5A27] text-xs font-bold"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="mt-16">
          <h2 className="text-2xl font-serif font-bold text-[#4A2B1B] mb-6">
            Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-white border border-[#E7A51C]/30 shadow-xs"
              >
                <div className="flex gap-1 text-[#E7A51C] mb-2">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E7A51C]" />
                  ))}
                </div>
                <p className="text-sm text-[#4A2B1B]">&ldquo;{rev.textEn}&rdquo;</p>
                <p className="mt-3 text-xs font-bold text-[#B92720]">
                  {rev.name} • <span className="text-[#4A2B1B]/70 font-normal">{rev.location}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-serif font-bold text-[#4A2B1B] mb-6">
              More Heirloom Flavors
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
