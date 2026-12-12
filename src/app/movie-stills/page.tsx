import type { Metadata } from "next";
import Link from "next/link";
import { GalleryPhotos } from "@/components/GalleryPhotos";

export const metadata: Metadata = {
  title: "Movie Stills",
  alternates: { canonical: "/movie-stills" },
};

const photos = [
  [
    "01",
    2560,
    "Lenny standing beside a seated man and a blank canvas in a wood-paneled room",
  ],
  ["02", 2560, "Lenny beside a blank canvas on a fenced pedestrian bridge"],
  ["03", 2560, "Lenny carrying a framed painting beside tall windows"],
  ["04", 2560, "A man in glasses and a mustard hat with a cigarette"],
  ["05", 2560, "Lenny in a red jacket with another man in the background"],
  ["06", 2560, "Close-up of Lenny in a floral shirt"],
  ["07", 2560, "Lenny facing paintings on a studio wall"],
  ["08", 2560, "A red loafer on the studio floor"],
] as const;

export default function MovieStillsPage() {
  return (
    <main className="mx-auto min-h-[100svh] w-full max-w-[82rem] min-w-0 px-6 py-10 sm:px-10 lg:px-16">
      <Link
        href="/#about"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to About
      </Link>
      <h1 className="caps text-pink mt-12 mb-10 text-center text-[0.74rem]">
        Movie Stills
      </h1>
      <GalleryPhotos
        photos={photos}
        directory="/images/movie-stills"
        extension="png"
        photoHeight={1440}
        landscape
        title="Movie stills"
      />
    </main>
  );
}
