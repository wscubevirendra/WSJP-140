import Image from "next/image";
import Link from "next/link";
import { discountPercent } from "@/lib/utils";

export default function ProductCard({ product }) {
  const off = discountPercent(product);
  return (
    <Link href={`/product/${product.slug}`} className="group block overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        {product.thumbnail && (
          <Image src={product.thumbnail} alt={product.name} fill sizes="(max-width:640px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
        )}
        {off > 0 && (
          <span className="absolute left-2 top-2 rounded bg-brand px-2 py-0.5 text-xs font-semibold text-white">{off}% OFF</span>
        )}
      </div>
      <div className="p-3">
        <h3 className="truncate text-sm font-medium">{product.name}</h3>
        {product.rating > 0 && <p className="mt-1 text-xs text-gold">★ {product.rating || 4}</p>}
        <p className="mt-1">
          <span className="font-semibold text-brand">₹{product.price}</span>{" "}
          {off > 0 && <span className="text-xs text-gray-400 line-through">₹{product.mrp}</span>}
        </p>
      </div>
    </Link>
  );
}
