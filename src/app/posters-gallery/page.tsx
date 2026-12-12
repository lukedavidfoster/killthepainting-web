import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { film } from "@/content/film";

const goodbyeLenny = [
  {
    src: "/images/goodbye-lenny/02.jpg",
    width: 808,
    alt: "Lenny looking upward in a tilted close-up",
  },
  {
    src: "/images/goodbye-lenny/01.jpg",
    width: 815,
    alt: "Lenny looking forward in a close-up framed by long hair",
  },
  {
    src: "/images/goodbye-lenny/05.jpg",
    width: 809,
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
      <h2 className="caps text-pink mt-12 text-[0.74rem]">KTP CLASSIC COLLECTION</h2>
      <hr className="border-pink mt-4 border-0 border-t" />
      <div className="mt-6 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {film.posterTriptych.map((poster) => (
          <Image
            key={poster.src}
            src={poster.src}
            alt={poster.alt}
            width={1200}
            height={1800}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
            className="h-auto w-full"
          />
        ))}
      </div>
      <section aria-labelledby="goodbye-lenny-title" className="mt-12">
        <h2 id="goodbye-lenny-title" className="caps text-pink text-[0.74rem]">
          LENNY/THE PAINTER TRIPTYCH
        </h2>
        <hr className="border-pink mt-4 border-0 border-t" />
        <div className="mt-6 grid grid-cols-3 items-start gap-2 sm:gap-4 lg:gap-8">
          {goodbyeLenny.map((photo) => (
            <Image
              key={photo.src}
              {...photo}
              height={1440}
              unoptimized
              className="aspect-[9/16] h-auto w-full border border-white object-cover object-center"
              style={{
                objectPosition: photo.src.endsWith("/01.jpg") ? "center" : "center top",
              }}
            />
          ))}
        </div>
      </section>
      <h2 className="caps text-pink mt-12 text-[0.74rem]">SHOW POSTERS</h2>
      <hr className="border-pink mt-4 border-0 border-t" />
      <div className="mt-6 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {[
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
        ].map((poster) => (
          <Image
            key={poster.src}
            {...poster}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
            className="h-auto w-full"
          />
        ))}
      </div>
    </main>
  );
}
