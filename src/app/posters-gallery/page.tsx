import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { film } from "@/content/film";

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
      <h2 className="caps text-pink mt-12 text-[0.74rem]">KTP Classic</h2>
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
    </main>
  );
}
