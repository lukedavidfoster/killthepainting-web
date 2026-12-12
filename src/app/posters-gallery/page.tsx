import type { Metadata } from "next";
import { PosterCollections } from "@/components/PosterCollections";
import Link from "next/link";
import { film } from "@/content/film";

const goodbyeLenny = [
  {
    src: "/images/goodbye-lenny/02-bordered.svg",
    width: 816,
    alt: "Lenny looking upward in a tilted close-up",
  },
  {
    src: "/images/goodbye-lenny/01-bordered.svg",
    width: 816,
    alt: "Lenny looking forward in a close-up framed by long hair",
  },
  {
    src: "/images/goodbye-lenny/05-bordered.svg",
    width: 816,
    alt: "Lenny grinning in a tilted close-up",
  },
];

export const metadata: Metadata = {
  title: "Posters Gallery",
  alternates: { canonical: "/posters-gallery" },
};

export default function PostersGalleryPage() {
  return (
    <main className="mx-auto min-h-[100svh] max-w-[82rem] px-6 py-10 sm:px-10 lg:px-16">
      <Link
        href="/#posters"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Kill the Painting
      </Link>
      <h1 className="caps text-pink mt-12 text-center text-[0.74rem]">Posters Gallery</h1>
      <PosterCollections
        collections={[
          {
            title: "KTP CLASSIC COLLECTION",
            posters: film.posterTriptych.map((poster) => ({
              ...poster,
              width: 1200,
              height: 1800,
            })),
          },
          {
            title: "LENNY/THE PAINTER",
            posters: goodbyeLenny.map((poster) => ({ ...poster, height: 1446 })),
          },
          {
            title: "SHOW POSTERS",
            posters: [
              {
                src: "/images/show-posters/hideout.jpg",
                alt: "Kill the Painting movie premiere at The Hideout",
                width: 1200,
                height: 1800,
              },
              {
                src: "/images/show-posters/indiana-tour.png",
                alt: "Kill the Painting Indiana Summer ’26 Tour",
                width: 1696,
                height: 2528,
              },
              {
                src: "/images/show-posters/gutter-dec20.jpg",
                alt: "Kill the Painting December 20 release party at The Gutter",
                width: 1200,
                height: 1800,
              },
            ],
          },
        ]}
      />
    </main>
  );
}
