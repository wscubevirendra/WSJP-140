import Image from "next/image";
import Link from "next/link";
import { discountPercent } from "@/lib/utils";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }) {
  const off = discountPercent(product);
  return (
    <div className="group block overflow-hidden rounded-xl bg-white shadow-sm">
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          {product.thumbnail && (
            <Image src={product.thumbnail} alt={product.name} fill sizes="(max-width:640px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
          )}
          {off > 0 && (
            <span className="absolute left-2 top-2 rounded bg-brand px-2 py-0.5 text-xs font-semibold text-white">{off}% OFF</span>
          )}
        </div>
        </Link>
        <div className="p-3">
          <h3 className="truncate text-sm font-medium">{product.name}</h3>
          {product.rating > 0 && <p className="mt-1 text-xs text-gold">★ {product.rating || 4}</p>}
          <p className="mt-1">
            <span className="font-semibold text-brand">₹{product.discountPrice}</span>{" "}
            <span className="text-xs line-through text-gray-400 ">₹{product.price}</span>
          </p>
        </div>
        <AddToCartButton product={product} />
    </div>
  );
}
