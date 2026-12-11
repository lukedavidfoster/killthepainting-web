"use client";

import Image from "next/image";
import { useRef } from "react";

const photos = [
  ["DSC02359", 1067, "Opening a dark jacket to reveal a green Kill the Painting shirt"],
  ["DSC02367", 1095, "Rooftop portrait with hands behind the head"],
  ["DSC02352", 1067, "Side view in sunglasses, a dark jacket and long skirt"],
  ["DSC02354", 1067, "Full-length rooftop portrait in sunglasses"],
  ["DSC02368", 1067, "Laughing with hands behind the head"],
  ["DSC02275", 2400, "Rooftop portrait against the nighttime city"],
  ["DSC02369", 1067, "Smiling while showing the green shirt"],
  ["DSC02364", 1067, "Smiling in a dark jacket over the green shirt"],
  ["DSC02274", 2400, "Moving across the rooftop in a green shirt and sunglasses"],
  ["DSC02271", 2400, "Looking down at the shirt with city lights behind"],
  ["DSC02370", 1067, "Dancing in sunglasses and a dark jacket"],
  ["DSC02371", 1067, "Back of the green shirt overlooking the city lights"],
] as const;

export function GalleryStrip() {
  const strip = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const element = strip.current;
    if (!element) return;
    element.scrollBy({
      left: direction * element.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section aria-labelledby="skrrrrt-title" className="mt-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 id="skrrrrt-title" className="font-display text-pink text-3xl leading-tight sm:text-4xl lg:text-5xl">
          SKRRRRT
        </h2>
        <div className="flex gap-2">
          <button type="button" aria-label="Scroll photos left" aria-controls="skrrrrt-photos" onClick={() => scroll(-1)} className="border-pink text-pink hover:bg-pink hover:text-night h-11 w-11 border text-2xl transition-colors">←</button>
          <button type="button" aria-label="Scroll photos right" aria-controls="skrrrrt-photos" onClick={() => scroll(1)} className="border-pink text-pink hover:bg-pink hover:text-night h-11 w-11 border text-2xl transition-colors">→</button>
        </div>
      </div>
      <div
        id="skrrrrt-photos"
        ref={strip}
        role="region"
        aria-label="SKRRRRT photo collection, scroll left or right"
        tabIndex={0}
        className="flex snap-x snap-proximity gap-4 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline-2 focus-visible:outline-pink"
      >
        {photos.map(([name, width, alt], index) => (
          <Image
            key={name}
            src={`/images/gallery/skrrrrt/${name}.webp`}
            alt={alt}
            width={width}
            height={1600}
            unoptimized
            loading={index < 3 ? "eager" : "lazy"}
            className="h-[min(65svh,40rem)] w-auto max-w-none shrink-0 snap-start"
          />
        ))}
      </div>
    </section>
  );
}
