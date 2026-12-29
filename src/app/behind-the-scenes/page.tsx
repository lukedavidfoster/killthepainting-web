import { LocalVideo } from "@/components/LocalVideo";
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
        href="/trailers#release-teaser"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Trailers
      </Link>
      <h1 className="sr-only">Kill the Painting — Behind the Scenes</h1>
      <div className="mt-8">
        <BehindTheScenes />
      </div>
      <div className="mx-auto mt-12 w-full max-w-[24rem]">
        <LocalVideo
          src="/videos/classical-trap.mp4"
          title="Classical Trap — behind the scenes"
        />
      </div>
    </main>
  );
}
