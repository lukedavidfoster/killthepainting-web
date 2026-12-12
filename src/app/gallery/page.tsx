import type { Metadata } from "next";
import Link from "next/link";
import { GalleryStrip } from "@/components/GalleryStrip";
import { GalleryMusic } from "@/components/GalleryMusic";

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
      <GalleryMusic trackId="5Gs73ar2LrvAgeNvS2fA1Y" />
      <GalleryStrip />
    </main>
  );
}
