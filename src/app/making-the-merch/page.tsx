import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Making the Merch",
  alternates: { canonical: "/making-the-merch" },
};

export default function MakingTheMerchPage() {
  return (
    <main className="mx-auto min-h-[100svh] max-w-[82rem] px-6 py-10 sm:px-10">
      <Link
        href="/#merch"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Kill the Painting
      </Link>
      <h1 className="sr-only">Kill the Painting — Making the Merch</h1>
      <div className="mx-auto mt-8 max-w-[24rem]">
        <iframe
          className="aspect-[9/16] w-full bg-black"
          src="https://www.youtube-nocookie.com/embed/ped-EoxUefs?fs=1&controls=1"
          title="Kill the Painting — See How We Made the Merch"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    </main>
  );
}
