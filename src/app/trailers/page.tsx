import type { Metadata } from "next";
import Link from "next/link";
import { Trailer } from "@/components/Trailer";
import { film } from "@/content/film";
import { publicAsset } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Trailers",
  alternates: { canonical: "/trailers" },
};

export default function TrailersPage() {
  return (
    <main className="mx-auto min-h-[100svh] max-w-[82rem] px-6 py-10 sm:px-10 lg:px-16">
      <Link
        href="/#top"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Kill the Painting
      </Link>
      <h1 className="caps text-pink mt-12 text-center text-[0.74rem]">Trailers</h1>
      <div className="mx-auto mt-12 max-w-[60rem] space-y-16">
        <section aria-labelledby="please-release-me">
          <h2
            id="please-release-me"
            className="caps text-bone mb-6 text-center text-[0.74rem]"
          >
            {`"Please Release Me" | Date Announcement Teaser`}
          </h2>
          <div className="@container mx-auto w-full max-w-[24rem] bg-white">
            <div className="px-[2.565%] pt-[2.169%]">
              <div className="relative">
                <Trailer
                  youTubeId="DVgcdMSuCLI"
                  still={null}
                  stillAlt="Please Release Me teaser thumbnail"
                  filmTitle={film.title}
                  videoTitle={`"Please Release Me" | Date Announcement Teaser`}
                  portrait
                  autoPlay
                />
                <p className="pointer-events-none absolute inset-x-0 bottom-[0.8cqw] text-center font-[Arial,sans-serif] text-[4cqw] leading-none font-bold text-white">
                  starring Michael Pezzuto
                </p>
              </div>
            </div>
            <p className="flex h-[4.56cqw] items-start justify-center text-center font-[Arial,sans-serif] text-[4cqw] leading-[1.1] font-bold text-black">
              a film by Luke David Foster
            </p>
          </div>
        </section>
        <section aria-labelledby="official-trailer">
          <h2 id="official-trailer" className="caps text-bone mb-6 text-[0.74rem]">
            KILL THE PAINTING | OFFICIAL TRAILER
          </h2>
          <Trailer
            youTubeId="6EGvedCnnR4"
            still={null}
            stillAlt=""
            filmTitle={film.title}
            videoTitle="KILL THE PAINTING | OFFICIAL TRAILER"
          />
        </section>
        <section aria-labelledby="release-teaser">
          <h2 id="release-teaser" className="caps text-bone mb-6 text-[0.74rem]">
            RELEASE ANNOUNCEMENT TEASER - NOVEMBER 2026
          </h2>
          <h3 className="font-display text-pink mb-8 text-center text-3xl leading-tight sm:text-4xl lg:text-5xl">
            TWO YEARS IN THE MAKING.
          </h3>
          <Trailer
            youTubeId="CM-RmHYANlE"
            still={null}
            stillAlt=""
            filmTitle={film.title}
            videoTitle="RELEASE ANNOUNCEMENT TEASER - NOVEMBER 2026"
          />
          <p className="mt-16 text-center">
            <Link
              href="/behind-the-scenes"
              className="caps text-haze hover:text-pink text-[0.82rem] underline underline-offset-4 transition-colors"
            >
              (WATCH THE BEHIND THE SCENES)
            </Link>
          </p>
        </section>
        <section aria-labelledby="i-cant-paint-teaser">
          <h2 id="i-cant-paint-teaser" className="caps text-bone mb-6 text-[0.74rem]">
            {`"I can't Paint" | FIRST TEASER - November 2025`}
          </h2>
          <Trailer
            youTubeId={film.trailerYouTubeId}
            still={publicAsset(film.aboutStill.src)}
            stillAlt={film.aboutStill.alt}
            filmTitle={film.title}
            videoTitle={`"I can't Paint" | FIRST TEASER - November 2025`}
          />
        </section>
      </div>
    </main>
  );
}
