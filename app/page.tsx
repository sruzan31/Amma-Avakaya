import { HeroSection } from "@/components/sections/HeroSection";
import { FarmToJarStory } from "@/components/sections/FarmToJarStory";
import { ProductRangeSection } from "@/components/sections/ProductRangeSection";
import { SeasonalBanner } from "@/components/sections/SeasonalBanner";
import { GiftBoxesSection } from "@/components/sections/GiftBoxesSection";
import { RecipesSection } from "@/components/sections/RecipesSection";
import { TestimonialsAndNRI } from "@/components/sections/TestimonialsAndNRI";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FarmToJarStory />
      <ProductRangeSection limit={8} />
      <SeasonalBanner />
      <GiftBoxesSection />
      <RecipesSection />
      <TestimonialsAndNRI />
    </>
  );
}
