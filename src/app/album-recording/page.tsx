import { Trailer } from "@/components/Trailer";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Album Recording Behind the Scenes",
  alternates: { canonical: "/album-recording" },
};

export default function AlbumRecordingPage() {
  return (
    <main className="mx-auto min-h-[100svh] max-w-[82rem] px-6 py-10 sm:px-10">
      <Link
        href="/#soundtrack"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Soundtrack
      </Link>
      <h1 className="sr-only">Album Recording Behind the Scenes</h1>
      <div className="mt-8 w-full">
        <Trailer
          youTubeId="1GjRDZwAsPY"
          still={null}
          stillAlt=""
          filmTitle="Kill the Painting"
          videoTitle="Kill the Painting — Album Recording Behind the Scenes"
        />
      </div>
    </main>
  );
}
