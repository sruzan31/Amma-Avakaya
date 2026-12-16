"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Utensils } from "lucide-react";
import recipesData from "@/data/recipes.json";
import { SplitText } from "@/components/ui/SplitText";

interface Recipe {
  id: string;
  titleEn: string;
  prepTime: string;
  pickleUsed: string;
  color: string;
  stepsEn: string[];
}

export function RecipesSection() {
  const recipes = recipesData as Recipe[];
  const [activeId, setActiveId] = useState<string>(recipes[0].id);

  return (
    <section id="recipes" className="py-20 bg-[#F4E9D5]/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#2E5A27]">
            Recipes &amp; How to Eat
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-extrabold text-[#3B2314]">
            <SplitText text="Steaming Rice + Ghee + Avakaya" />
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5E3A24]">
            Simple, soulful ways to enjoy our pickles and podis the traditional Andhra and Telangana way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recipes.map((recipe) => {
            const isActive = activeId === recipe.id;

            return (
              <motion.div
                key={recipe.id}
                whileHover={{ y: -4 }}
                onClick={() => setActiveId(recipe.id)}
                className={`rounded-3xl p-6 border-2 transition-colors cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "bg-white border-[#B3261E] shadow-md"
                    : "bg-white/80 border-[#D49B27]/30 hover:border-[#D49B27]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="w-10 h-10 rounded-2xl flex items-center justify-center text-white"
                      style={{ backgroundColor: recipe.color }}
                    >
                      <Utensils className="w-5 h-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5E3A24] bg-[#F4E9D5] px-2.5 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5 text-[#B3261E]" />
                      {recipe.prepTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#3B2314]">
                    {recipe.titleEn}
                  </h3>
                  <p className="text-xs font-semibold text-[#2E5A27] mt-1">
                    {recipe.pickleUsed}
                  </p>

                  <ol className="mt-4 space-y-2 text-xs text-[#5E3A24] list-decimal list-inside">
                    {recipe.stepsEn.map((step, i) => (
                      <li key={i} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
