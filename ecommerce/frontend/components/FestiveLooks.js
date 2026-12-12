import Image from "next/image";
import Link from "next/link";
import { festiveBanner, festiveLooks } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function FestiveLooks() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle>Festive Looks We Love</SectionTitle>
        <Link href="/shop?category=festive" className="relative block aspect-[16/7] overflow-hidden rounded-2xl">
          <Image src={festiveBanner} alt="Festive Looks We Love" fill sizes="100vw" className="object-cover" />
        </Link>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {festiveLooks.map((f) => (
            <Link key={f.name} href={`/shop?category=${f.slug}`} className="group relative aspect-square overflow-hidden rounded-xl">
              <Image src={f.image} alt={f.name} fill sizes="25vw" className="object-cover transition-transform group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-center font-medium text-white">{f.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
