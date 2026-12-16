import { Suspense } from "react";
import ShopFilters from "@/components/ShopFilters";
import { getCategories } from "@/services/productService";

// Server layout: categories API se laata hai aur filter sidebar ko deta hai.
// page.js ka content {children} me aata hai.
export default async function ShopLayout({ children }) {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        {/* useSearchParams wale component ko Suspense me rakhna zaroori hai */}
        <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-gray-200" />}>
          <ShopFilters categories={categories} />
        </Suspense>

        <section>{children}</section>
      </div>
    </div>
  );
}
