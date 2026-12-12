import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export default function ShopLoading() {
  return (
    <>
      <div className="mb-6 h-8 w-48 animate-pulse rounded bg-gray-200" />
      <ProductGridSkeleton />
    </>
  );
}
