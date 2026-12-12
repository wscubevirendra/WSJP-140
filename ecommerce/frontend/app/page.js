import { Suspense } from "react";
import HeroSlider from "@/components/HeroSlider";
import Marquee from "@/components/Marquee";
import CategoryGrid from "@/components/CategoryGrid";
import CategoryGridSkeleton from "@/components/CategoryGridSkeleton";
import FestiveLooks from "@/components/FestiveLooks";
import Reviews from "@/components/Reviews";
import Stores from "@/components/Stores";

// Page har 60 second me API se fresh data leta hai
export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <Marquee />
      <Suspense fallback={<CategoryGridSkeleton />}>
        <CategoryGrid />
      </Suspense>
      <FestiveLooks />
      <Reviews />
      <Stores />
    </>
  );
}
