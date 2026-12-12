import Link from "next/link";
import { Suspense } from "react";
import { getProducts } from "@/services/productService";
import ProductCard from "@/components/ProductCard";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export const metadata = { title: "Shop — Kurti Cove" };

const collectionLabels = {
  bestseller: "Best Sellers",
  newarrival: "New Arrivals",
  onsale: "Sale",
};

// Async server component: yahan API se products aate hain
async function ProductGrid({ filters }) {
  const products = await getProducts(filters); // error aaye to app/shop/error.js dikhega

  if (products.length === 0) {
    return (
      <div className="rounded-xl bg-white p-10 text-center">
        <p className="font-semibold">No products found</p>
        <p className="mt-1 text-sm text-gray-600">Try another filter or clear all filters.</p>
        <Link href="/shop" className="mt-4 inline-block rounded-full bg-brand px-6 py-2 text-sm text-white">Clear filters</Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-4 text-sm text-gray-600">{products.length} products</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}

export default async function ShopPage({ searchParams }) {
  // URL ?category=cotton&collection=bestseller&minPrice=500 yahan milta hai
  const filters = await searchParams;
  const { category, collection } = filters;

  const title = collectionLabels[collection] || (category ? category.replace(/-/g, " ") : "All Kurtis");

  return (
    <>
      <h1 className="mb-6 font-serif text-3xl font-bold capitalize text-brand">{title}</h1>
      {/* key badalne par filter change hote hi skeleton dobara dikhta hai */}
      <Suspense key={JSON.stringify(filters)} fallback={<ProductGridSkeleton />}>
        <ProductGrid filters={filters} />
      </Suspense>
    </>
  );
}
