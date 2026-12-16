import { RecipesSection } from "@/components/sections/RecipesSection";
import { ProductRangeSection } from "@/components/sections/ProductRangeSection";

export default function RecipesPage() {
  return (
    <div className="pt-20">
      <RecipesSection />
      <ProductRangeSection limit={4} />
    </div>
  );
}
