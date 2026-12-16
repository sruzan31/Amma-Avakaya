import { GiftBoxesSection } from "@/components/sections/GiftBoxesSection";
import { SeasonalBanner } from "@/components/sections/SeasonalBanner";

export default function GiftsPage() {
  return (
    <div className="pt-20">
      <GiftBoxesSection />
      <SeasonalBanner />
    </div>
  );
}
