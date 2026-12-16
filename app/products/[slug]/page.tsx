"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShoppingBag, Check, Rotate3d, Star, ArrowLeft } from "lucide-react";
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
  const [added, setAdded] = useState(false);

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const productReviews = reviewsData.filter((r) => r.productSlug === product.slug);
  const displayReviews =
    productReviews.length > 0 ? productReviews : reviewsData.slice(0, 2);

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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameEn,
    description: product.descriptionEn,
    brand: { "@type": "Brand", name: "Amma Avakaya" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.prices["500g"],
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#FDF8EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5E3A24] hover:text-[#B3261E] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pickles and Podis</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 3D Rotatable Jar */}
          <div className="lg:col-span-6 h-[380px] sm:h-[480px] rounded-3xl bg-gradient-to-br from-[#F4E9D5] to-[#FDF8EE] border-2 border-[#D49B27]/40 relative overflow-hidden">
            <ProductJarCanvas
              color={product.color}
              accentColor={product.accentColor}
              labelTitle={product.nameEn}
              labelSubtitle={`${weight} • Cold-Pressed`}
              interactive
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#3B2314]/80 text-[#FDF8EE] text-xs font-semibold flex items-center gap-2 pointer-events-none">
              <Rotate3d className="w-4 h-4 text-[#F2A900]" />
              <span>Drag to rotate 3D jar • Scroll to zoom</span>
            </div>
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#F4E9D5] text-xs font-bold text-[#B3261E] uppercase tracking-wider mb-3">
                {product.isVeg ? "Vegetarian" : "Non-Vegetarian"} •{" "}
                {product.spiceLevel.toUpperCase()}
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314]">
                {product.nameEn}
              </h1>
              <p className="mt-4 text-base text-[#5E3A24] leading-relaxed">
                {product.descriptionEn}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#D49B27]/35 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-extrabold text-[#B3261E]">
                  ₹{product.prices[weight]}
                </span>
                <span className="text-xs font-semibold text-[#2E5A27]">
                  In Stock • Fresh Batch
                </span>
              </div>

              <div className="flex gap-2">
                {WEIGHTS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeight(w)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                      weight === w
                        ? "bg-[#3B2314] text-[#FDF8EE] border-[#3B2314]"
                        : "bg-[#FDF8EE] text-[#3B2314] border-[#D49B27]/40 hover:border-[#B3261E]"
                    }`}
                  >
                    {w} — ₹{product.prices[w]}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`w-full py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer ${
                  added
                    ? "bg-[#2E5A27] text-white"
                    : "bg-[#B3261E] hover:bg-[#8A1B14] text-[#FDF8EE]"
                }`}
              >
                {added ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                <span>{added ? "Added!" : "Add to Cart"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F4E9D5]/60 border border-[#D49B27]/25">
                <h2 className="font-bold text-sm text-[#3B2314] mb-2">
                  Ingredients
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {product.ingredientsEn.map((ing) => (
                    <span
                      key={ing}
                      className="px-2.5 py-1 rounded-full bg-white text-xs text-[#5E3A24] border border-[#D49B27]/30"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4E9D5]/60 border border-[#D49B27]/25 space-y-2">
                <div>
                  <h2 className="font-bold text-sm text-[#3B2314]">Shelf Life</h2>
                  <p className="text-xs text-[#5E3A24]">{product.shelfLifeEn}</p>
                </div>
                <div>
                  <h2 className="font-bold text-sm text-[#3B2314]">How to Store</h2>
                  <p className="text-xs text-[#5E3A24]">{product.storageEn}</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#D49B27]/30">
              <h2 className="font-bold text-sm text-[#3B2314] mb-2">Best Pairings</h2>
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
          <h2 className="text-2xl font-serif font-bold text-[#3B2314] mb-6">
            Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-white border border-[#D49B27]/30 shadow-xs"
              >
                <div className="flex gap-1 text-[#F2A900] mb-2">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F2A900]" />
                  ))}
                </div>
                <p className="text-sm text-[#3B2314]">&ldquo;{rev.textEn}&rdquo;</p>
                <p className="mt-3 text-xs font-bold text-[#B3261E]">
                  {rev.name} • <span className="text-[#5E3A24] font-normal">{rev.location}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-serif font-bold text-[#3B2314] mb-6">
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
