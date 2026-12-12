"use client"; // URL ke query params padhne aur badalne ke liye client component

import { useRouter, useSearchParams } from "next/navigation";

const collections = [
  { value: "bestseller", label: "Best Sellers" },
  { value: "newarrival", label: "New Arrivals" },
  { value: "onsale", label: "On Sale" },
];

const priceRanges = [
  { label: "Under ₹800", min: "", max: "800" },
  { label: "₹800 – ₹1200", min: "800", max: "1200" },
  { label: "₹1200 – ₹2000", min: "1200", max: "2000" },
  { label: "Above ₹2000", min: "2000", max: "" },
];

const sortOptions = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

// Har checkbox row ki styling
const rowStyle = "flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-brand/5";
const boxStyle = "h-4 w-4 cursor-pointer accent-brand"; // accent-brand = checkbox ka rang

export default function ShopFilters({ categories }) {
  const router = useRouter();
  const params = useSearchParams();
  console.log(params,"params")

  // Abhi URL me jo filters lage hain category="slug"
  const category = params.get("category") || "";
  const collection = params.get("collection") || "";
  const minPrice = params.get("minPrice") || "";
  const maxPrice = params.get("maxPrice") || "";
  const sort = params.get("sort") || "";



  // Yeh ek hi function sab filters change krta  hai.
  // Example: updateFilters({ category: "cotton" })
  // Value "" ho to woh filter URL se hat jaata hai.
  function updateFilters(changes) {
    const q = new URLSearchParams(params.toString());
    console.log(q)

    for (const key in changes) {
      if (changes[key]) {
        q.set(key, changes[key]);
      } else {
        q.delete(key);
      }
    }

    router.push("/shop?" + q.toString());
  }

  return (
    <aside className="space-y-6 rounded-xl bg-white p-5 shadow-sm">
      {/* Clear all */}
      {(category || collection || minPrice || maxPrice || sort) && (
        <button
          onClick={() => updateFilters({ category: "", collection: "", minPrice: "", maxPrice: "", sort: "" })}
          className="text-sm font-medium text-brand underline"
        >
          Clear all filters
        </button>
      )}

      {/* Category */}
      <div>
        <h2 className="mb-2 font-semibold text-brand">Category</h2>
        {categories.map((c) => (
          <label key={c.slug} className={rowStyle}>
            <input
              type="checkbox"
              className={boxStyle}
              checked={category === c.slug}
              onChange={() => updateFilters({ category: category === c.slug ? "" : c.slug })}
            />
            {c.name}
          </label>
        ))}
      </div>

      {/* Collection */}
      <div>
        <h2 className="mb-2 font-semibold text-brand">Collection</h2>
        {collections.map((c) => (
          <label key={c.value} className={rowStyle}>
            <input
              type="checkbox"
              className={boxStyle}
              checked={collection === c.value}
              onChange={() => updateFilters({ collection: collection === c.value ? "" : c.value })}
            />
            {c.label}
          </label>
        ))}
      </div>

      {/* Price */}
      <div>
        <h2 className="mb-2 font-semibold text-brand">Price</h2>
        {priceRanges.map((r) => {
          const isSelected = minPrice === r.min && maxPrice === r.max;
          return (
            <label key={r.label} className={rowStyle}>
              <input
                type="checkbox"
                className={boxStyle}
                checked={isSelected}
                onChange={() =>
                  isSelected
                    ? updateFilters({ minPrice: "", maxPrice: "" })
                    : updateFilters({ minPrice: r.min, maxPrice: r.max })
                }
              />
              {r.label}
            </label>
          );
        })}
      </div>

      {/* Sort */}
      <div>
        <h2 className="mb-2 font-semibold text-brand">Sort by</h2>
        {sortOptions.map((o) => (
          <label key={o.value} className={rowStyle}>
            <input
              type="checkbox"
              className={boxStyle}
              checked={sort === o.value}
              onChange={() => updateFilters({ sort: sort === o.value ? "" : o.value })}
            />
            {o.label}
          </label>
        ))}
      </div>
    </aside>
  );
}