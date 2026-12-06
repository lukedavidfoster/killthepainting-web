import { Trailer } from "@/components/Trailer";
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
        <Trailer
          youTubeId="ped-EoxUefs"
          still={null}
          stillAlt=""
          filmTitle="Kill the Painting"
          videoTitle="Kill the Painting — See How We Made the Merch"
          portrait
        />
      </div>
    </main>
  );
}
