import type { Metadata } from "next";
import Link from "next/link";
import { GalleryStrip } from "@/components/GalleryStrip";

export const metadata: Metadata = {
  title: "SKRRRRRRT — Gallery",
  alternates: { canonical: "/gallery/skrrrrt" },
};

export default function SkrrrrtGalleryPage() {
  return (
    <main className="mx-auto min-h-[100svh] w-full max-w-[82rem] min-w-0 px-6 py-10 sm:px-10 lg:px-16">
      <Link
        href="/gallery"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Gallery Home
      </Link>
      <GalleryStrip headingLevel="h1" />
    </main>
  );
}
