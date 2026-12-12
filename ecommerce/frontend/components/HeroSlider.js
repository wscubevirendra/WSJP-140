"use client"; // useState/useEffect use ho raha hai, isliye client component

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/site";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Har 4 second me next slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[60vh] min-h-[380px] w-full overflow-hidden bg-brand-dark md:h-[75vh]">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== current}
        >
          <Image src={slide.image} alt={slide.title} fill priority={i === 0} sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-6 text-white">
            <p className="text-lg text-gold">{slide.eyebrow}</p>
            <h1 className="mt-2 max-w-md font-serif text-4xl font-bold md:text-6xl">{slide.title}</h1>
            <Link href={slide.href} className="mt-6 w-fit rounded-full bg-white px-7 py-3 text-sm font-semibold text-brand hover:bg-gold hover:text-white">
              Explore ›
            </Link>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${i === current ? "w-8 bg-white" : "w-2.5 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
