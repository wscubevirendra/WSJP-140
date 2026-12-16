// services/productService.js
// Saari API calls yahan hain. Endpoint ya field name alag ho to sirf is file me badalna hai.
import api from "@/lib/api";
import { categories as fallbackCategories } from "@/data/site";

/* ---------- 1. API ka data UI ke format me badalna ---------- */
// Left side = UI ka naam (mat badalna), right side = aapki API ka field naam (yeh badalna)
function formatProduct(p) {
  return {
    id: p._id,
    slug: p.slug,
    name: p.name,
    price: p.price,
    discountPrice: p.discountPrice || p.price,
    rating: p.rating || 0,
    thumbnail: p.thumbnail,
    description: p.description || "",
  };
}

function formatCategory(c) {
  return {
    name: c.name,
    slug: c.slug,
    image: c.image,
  };
}

/* ---------- 2. URL ke filters ko API params me badalna ---------- */
function buildParams({ category, collection, minPrice, maxPrice, sort }) {
  const params = {};

  if (category) params.category = category;
  if (minPrice) params.minPrice = minPrice;
  if (maxPrice) params.maxPrice = maxPrice;
  if (sort) params.sort = sort;

  // Collection: bestseller / newarrival / onsale
  if (collection === "bestseller") params.isBestSeller = true;
  if (collection === "newarrival") params.isNewArrival = true;
  if (collection === "onsale") params.onSale = true;

  return params;
}

/* ---------- 3. API calls ---------- */

// Saare products (filters ke saath)
export async function getProducts(filters = {}) {
  const res = await api.get("/product", { params: buildParams(filters) });
  const list = res.data.products || res.data; // { products: [...] } ho ya seedha [...]
  return list.map(formatProduct);
}

// Ek product. Nahi mila (404) to null, aur page par 404 dikhega
export async function getProductBySlug(slug) {
  try {
    const res = await api.get(`/products/${slug}`);
    return formatProduct(res.data.product || res.data);
  } catch (err) {
    if (err.response?.status === 404) return null;
    throw err;
  }
}

// Categories. API fail ho to static list dikha deta hai
export async function getCategories() {
  try {
    const res = await api.get("/category");
    const list = res.data.categories;
    return list.map(formatCategory);
  } catch {
    return fallbackCategories;
  }
}