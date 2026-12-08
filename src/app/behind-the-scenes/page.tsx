import type { Metadata } from "next";
import Link from "next/link";
import { BehindTheScenes } from "@/components/BehindTheScenes";

export const metadata: Metadata = {
  title: "Behind the Scenes",
  alternates: { canonical: "/behind-the-scenes" },
};

export default function BehindTheScenesPage() {
  return (
    <main className="mx-auto min-h-[100svh] max-w-[82rem] px-6 py-10 sm:px-10">
      <Link
        href="/#announcement"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Kill the Painting
      </Link>
      <h1 className="sr-only">Kill the Painting — Behind the Scenes</h1>
      <div className="mt-8">
        <BehindTheScenes />
      </div>
      <video
        controls
        playsInline
        preload="metadata"
        width={1280}
        height={720}
        aria-label="Classical Trap — behind the scenes"
        className="mx-auto mt-12 block h-auto w-full max-w-[52rem]"
      >
        <source src="/videos/classical-trap.mp4" type="video/mp4" />
        Your browser does not support embedded video.
      </video>
    </main>
  );
}
