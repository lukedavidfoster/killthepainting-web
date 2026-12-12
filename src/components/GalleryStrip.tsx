import { GalleryPhotos } from "./GalleryPhotos";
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

export function GalleryStrip({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby="skrrrrt-title" className="mt-12">
      <div className="pt-8 pb-4 text-center sm:pt-12 sm:pb-6">
        <Heading
          id="skrrrrt-title"
          className="font-display text-[clamp(2rem,8vw,7rem)] leading-none text-[#c3c7c4]"
        >
          SKRRRRRRT
        </Heading>
      </div>
      <GalleryPhotos photos={photos} />
    </section>
  );
}
