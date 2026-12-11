import type { Metadata } from "next";
import Link from "next/link";
import { GalleryStrip } from "@/components/GalleryStrip";

export const metadata: Metadata = {
  title: "Gallery",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main className="mx-auto min-h-[100svh] w-full min-w-0 max-w-[82rem] px-6 py-10 sm:px-10 lg:px-16">
      <Link
        href="/#merch"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Merch
      </Link>
      <h1 className="caps text-pink mt-12 text-center text-[0.74rem]">Gallery</h1>
      <GalleryStrip />
    </main>
  );
}
