import { marqueeItems } from "@/data/site";

export default function Marquee() {
  // List do baar likhi hai taaki loop smooth chale
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden bg-brand py-3 text-white">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-sm">
        {items.map((text, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="text-gold">◆</span>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
