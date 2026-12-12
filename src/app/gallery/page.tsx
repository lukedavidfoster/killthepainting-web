import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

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
          <section key={collection.href}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-left text-3xl leading-tight text-[#c3c7c4] transition-colors sm:text-4xl lg:text-5xl">
                <Link
                  href={collection.href}
                  className="hover:text-pink focus-visible:text-pink transition-colors"
                >
                  {collection.title}
                </Link>
              </h2>
              <Link
                href={collection.href}
                className="caps text-pink hover:text-bone block text-[0.74rem] leading-none transition-colors [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]"
              >
                VIEW COLLECTION →
              </Link>
            </div>
            <hr className="border-pink mt-4 border-0 border-t" />
            <Link
              href={collection.href}
              aria-label={`View the ${collection.title} collection`}
            >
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
          </section>
        ))}
      </div>
    </main>
  );
}
