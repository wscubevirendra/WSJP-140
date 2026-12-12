import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/services/productService";
import { discountPercent } from "@/lib/utils";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return { title: product ? `${product.name} — Kurti Cove` : "Not found" };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  // API 404 de to app/not-found.js khulega
  if (!product) notFound();

  const off = discountPercent(product);

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-10 md:grid-cols-2">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white">
        {product.image && (
          <Image src={product.image} alt={product.name} fill priority sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
        )}
      </div>
      <div>
        <Link href="/shop" className="text-sm text-brand hover:underline">‹ Back to shop</Link>
        <h1 className="mt-3 font-serif text-3xl font-bold">{product.name}</h1>
        {product.rating > 0 && <p className="mt-2 text-gold">★ {product.rating}</p>}
        <p className="mt-4 text-2xl font-semibold text-brand">
          ₹{product.price}{" "}
          {off > 0 && (
            <>
              <span className="text-base font-normal text-gray-400 line-through">₹{product.mrp}</span>{" "}
              <span className="text-sm text-green-700">{off}% off</span>
            </>
          )}
        </p>
        <p className="mt-4 text-gray-600">{product.description || "Handcrafted ethnic wear made from soft, breathable fabric."}</p>
        <button className="mt-8 w-full rounded-full bg-brand py-3 font-semibold text-white hover:bg-brand-dark">Add to cart</button>
      </div>
    </div>
  );
}
