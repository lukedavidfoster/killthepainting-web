import Image from "next/image";
import { GalleryMusic } from "@/components/GalleryMusic";

const photos = [
  ["DSC02271", 2400, "Looking down at the shirt with city lights behind"],
  ["DSC02352", 1067, "Side view in sunglasses, a dark jacket and long skirt"],
  ["DSC02354", 1067, "Full-length rooftop portrait in sunglasses"],
  ["DSC02275", 2400, "Rooftop portrait against the nighttime city"],
  ["DSC02359", 1067, "Opening a dark jacket to reveal a green Kill the Painting shirt"],
  ["DSC02364", 1067, "Smiling in a dark jacket over the green shirt"],
  ["DSC02367", 1095, "Rooftop portrait with hands behind the head"],
  ["DSC02368", 1067, "Laughing with hands behind the head"],
  ["DSC02369", 1067, "Smiling while showing the green shirt"],
  ["DSC02370", 1067, "Dancing in sunglasses and a dark jacket"],
  ["DSC02274", 2400, "Moving across the rooftop in a green shirt and sunglasses"],
  ["DSC02371", 1067, "Back of the green shirt overlooking the city lights"],
] as const;

export function GalleryStrip() {
  return (
    <section aria-labelledby="skrrrrt-title" className="mt-12">
      <div className="flex items-center justify-between gap-4">
        <h2
          id="skrrrrt-title"
          className="font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl"
        >
          skrrrrt.
        </h2>
        <GalleryMusic trackId="5Gs73ar2LrvAgeNvS2fA1Y" />
      </div>
      <hr className="border-pink mt-4 border-0 border-t" />
      <div
        id="skrrrrt-photos"
        role="region"
        aria-label="skrrrrt photo collection, scroll left or right"
        tabIndex={0}
        className="gallery-scroll focus-visible:outline-pink mt-6 flex snap-x snap-proximity gap-4 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline-2"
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
