import Image from "next/image";
import { reviews } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle>Customer Reviews</SectionTitle>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.name} className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full">
              <Image src={r.image} alt={r.name} fill sizes="80px" className="object-cover" />
            </div>
            <div>
              <div className="text-gold">★★★★★</div>
              <blockquote className="mt-1 text-sm text-gray-700">{r.text}</blockquote>
              <figcaption className="mt-2 text-sm font-semibold text-brand">– {r.name}</figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
