import Image from "next/image";
import Link from "next/link";
import { stores } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function Stores() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle>Visit Our Stores</SectionTitle>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stores.map((s) => (
            <div key={s.name} className="overflow-hidden rounded-xl border border-brand/10">
              <div className="relative aspect-[4/3]">
                <Image src={s.image} alt={s.name} fill sizes="25vw" className="object-cover" />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-semibold">{s.name}</h3>
                <Link href="/contact" className="mt-1 inline-block text-sm text-brand hover:underline">Visit Store</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/contact" className="rounded-full border border-brand px-7 py-2.5 text-sm font-semibold text-brand hover:bg-brand hover:text-white">View All</Link>
        </div>
      </div>
    </section>
  );
}
