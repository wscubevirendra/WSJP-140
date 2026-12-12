import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/services/productService";
import SectionTitle from "./SectionTitle";

// async server component: API se categories laata hai
export default async function CategoryGrid() {
  const categories = await getCategories();

  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle>Featured Categories</SectionTitle>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((c) => (
          <Link key={c.slug} href={`/shop?category=${c.slug}`} className="group">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-white">
              {c.image && (
                <Image src={c.image} alt={c.name} fill sizes="(max-width:640px) 50vw, 20vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              )}
            </div>
            <p className="mt-2 text-center text-sm font-medium group-hover:text-brand">{c.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
