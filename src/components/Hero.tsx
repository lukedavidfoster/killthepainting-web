import Image from "next/image";
import { TitleLockup } from "@/components/TitleLockup";
import { Trailer } from "@/components/Trailer";
import { film } from "@/content/film";
import { publicAsset } from "@/lib/assets";

export function Hero() {
  const still = publicAsset(film.heroStill.src);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {still ? (
        <Image
          src={still}
          alt={film.heroStill.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[32%_42%]"
        />
      ) : null}

      {/* Two scrims: a light one overall so the frame keeps its colour, and a
          heavier one on the right where the lockup and the tagline sit. */}
      <div aria-hidden="true" className="bg-night/35 absolute inset-0" />
      <div
        aria-hidden="true"
        className="via-night/15 to-night/70 absolute inset-0 bg-gradient-to-r from-transparent"
      />
      <div
        aria-hidden="true"
        className="via-ink/60 to-ink pointer-events-none absolute inset-x-0 bottom-0 h-[35svh] bg-linear-to-b from-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-[82rem] flex-col items-center px-6 pt-28 pb-16 sm:px-10 lg:px-16">
        <div className="flex w-full max-w-[34rem] flex-col items-center text-center">
          <TitleLockup artwork={publicAsset(film.titleArtwork.src)} title={film.title} />

          <p className="caps text-bone mt-9 text-[0.72rem] leading-[1.9] sm:text-[0.82rem]">
            {film.tagline}
          </p>
        </div>

        <div className="flex w-full max-w-[34rem] flex-col items-center text-center lg:max-w-[52rem]">
          <div id="watch-the-movie" className="mt-9 w-full scroll-mt-28">
            <h2 className="font-display text-pink mb-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
              THE WAIT IS OVER.
            </h2>
            <p className="caps text-bone mb-4 text-[0.9rem] sm:text-[1.1rem]">
              COMING DECEMBER 20.
            </p>
            <h3 className="caps text-pink mb-8 text-[0.74rem]">
              <a href="#live-premiere" className="hover:text-bone transition-colors">
                GET TICKETS.
              </a>
            </h3>
            <div className="@container mx-auto w-full max-w-[24rem] bg-white">
              <div className="px-[2.565%] pt-[2.169%]">
                <div className="relative">
                  <Trailer
                    youTubeId="DVgcdMSuCLI"
                    still={null}
                    stillAlt="Please Release Me teaser thumbnail"
                    filmTitle={film.title}
                    videoTitle="Kill the Painting — Please Release Me"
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
          </div>

          <div className="mx-auto mt-9 w-full max-w-[24rem] text-center">
            <h3 className="font-display text-white">
              <span className="sr-only">NYC PREMIERE</span>
              <svg
                viewBox="0 0 384 48"
                className="mx-auto block w-[92%]"
                aria-hidden="true"
              >
                <text
                  x="0"
                  y="39"
                  fontSize="42"
                  fill="currentColor"
                  textLength="384"
                  lengthAdjust="spacingAndGlyphs"
                >
                  NYC PREMIERE
                </text>
              </svg>
            </h3>
          </div>
          <a
            href="https://partiful.com/e/bEwyrg98ducalFlauSzJ?c=h8DgfzXp"
            aria-label="View the Kill the Painting release party on Partiful"
            className="mt-3 block w-full max-w-[24rem]"
          >
            <Image
              src="/images/release-party-dec20.jpg"
              alt="Kill the Painting release party and world premiere livestream, Sunday December 20 at The Gutter in Williamsburg. Doors 6 PM, screening 7 PM, Q&A and music jam after. $15 tickets. 200 N 14th St, Brooklyn, NY. Featuring Miss J and Swim Swanson."
              width={1200}
              height={1800}
              sizes="(max-width: 432px) calc(100vw - 48px), 384px"
              className="h-auto w-full"
            />
          </a>

          <a
            href="https://partiful.com/e/bEwyrg98ducalFlauSzJ?c=h8DgfzXp"
            className="caps text-pink hover:text-bone mt-2 block w-full max-w-[24rem] text-left text-[0.9rem] underline underline-offset-4 transition-colors"
          >
            Get Tickets
          </a>

          <p className="text-bone mt-6 max-w-[34rem] text-justify text-[1.1rem] leading-[1.65]">
            Join us for a live screening and release party in Brooklyn, NY on December 20.
            Doors at 6 PM, screening at 7 PM, Q&amp;A and music jam afterward.
          </p>

          <p
            id="live-premiere"
            className="font-display mt-9 flex items-center justify-center gap-2 text-[clamp(0.75rem,3.2vw,2rem)] leading-tight whitespace-nowrap text-white sm:gap-3"
          >
            WATCH THE LIVE PREMIERE
            <svg
              viewBox="0 0 24 24"
              className="h-[1em] w-[1.4em] shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <rect x="1" y="4" width="22" height="16" rx="4" fill="currentColor" />
              <path d="M10 8l6 4-6 4z" fill="#141416" />
            </svg>
          </p>

          <a
            href="#watch"
            className="caps border-pink text-pink hover:bg-pink hover:text-night mt-9 inline-flex items-center gap-3 border-2 px-8 py-4 text-[0.72rem] transition-colors sm:text-[0.8rem] lg:gap-4 lg:px-10 lg:py-5 lg:text-[1rem]"
          >
            WATCH THE TRAILER
            <svg
              width="11"
              height="13"
              viewBox="0 0 11 13"
              aria-hidden="true"
              className="fill-current"
            >
              <path d="M0 0l11 6.5L0 13z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
