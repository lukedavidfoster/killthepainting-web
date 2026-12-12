import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { galleryTitleFont } from "@/components/galleryTitleFont";

const collections = [
  {
    title: "SKRRRRRRT",
    href: "/gallery/skrrrrt",
    cover: "/images/gallery/skrrrrt/cover.webp",
    alt: "Rooftop portrait in a green Kill the Painting shirt against city lights",
    width: 2400,
    height: 1125,
  },
];

export const metadata: Metadata = {
  title: "Gallery",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main className="mx-auto min-h-[100svh] w-full max-w-[82rem] min-w-0 px-6 py-10 sm:px-10 lg:px-16">
      <Link
        href="/#merch"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Merch
      </Link>
      <h1 className="caps text-pink mt-12 text-center text-[0.74rem]">Gallery</h1>
      <div className="mt-12 space-y-12">
        {collections.map((collection) => (
          <Link
            key={collection.href}
            href={collection.href}
            className="group block"
            aria-label={`View the ${collection.title} collection`}
          >
            <h2
              className={`${galleryTitleFont.className} group-hover:text-pink group-focus-visible:text-pink text-3xl leading-tight text-[#c3c7c4] transition-colors sm:text-4xl lg:text-5xl`}
            >
              {collection.title}
            </h2>
            <hr className="border-pink mt-4 border-0 border-t" />
            <Image
              src={collection.cover}
              alt={collection.alt}
              width={collection.width}
              height={collection.height}
              sizes="(max-width: 1312px) 100vw, 1184px"
              className="mt-6 h-auto w-full"
              priority
            />
          </Link>
        ))}
      </div>
    </main>
  );
}
