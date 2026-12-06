"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  youTubeId: string;
  /** Local still path, or null while the still has not been delivered. */
  still: string | null;
  stillAlt: string;
  filmTitle: string;
  portrait?: boolean;
  videoTitle?: string;
  autoPlay?: boolean;
};

/**
 * Show a thumbnail until clicked, or mount a muted player immediately when
 * autoplay is requested.
 */
export function Trailer({
  youTubeId,
  still,
  stillAlt,
  filmTitle,
  portrait = false,
  videoTitle,
  autoPlay = false,
}: Props) {
  const [playing, setPlaying] = useState(autoPlay);
  const title = videoTitle ?? `${filmTitle} trailer`;
  const pending = youTubeId.startsWith("TODO");
  const frame =
    still ?? (pending ? null : `https://i.ytimg.com/vi/${youTubeId}/maxresdefault.jpg`);

  return (
    <div
      className={`bg-ink relative w-full overflow-hidden ${portrait ? "aspect-[9/16]" : "aspect-video"}`}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youTubeId}?autoplay=1&playsinline=1&rel=0${autoPlay ? "&mute=1" : ""}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          {frame ? (
            <Image
              src={frame}
              alt={still ? stillAlt : `A frame from ${title}`}
              fill
              sizes="(max-width: 900px) 100vw, 680px"
              // Crop the thin white edge in YouTube's thumbnail; local stills
              // keep their original framing.
              className={still ? "object-cover" : "scale-[1.01] object-cover"}
            />
          ) : null}

          <button
            type="button"
            disabled={pending}
            onClick={() => setPlaying(true)}
            aria-label={pending ? "Trailer not available yet" : `Play ${title}`}
            className="group absolute inset-0 grid place-items-center disabled:cursor-not-allowed"
          >
            <span className="border-bone text-bone group-enabled:group-hover:border-pink group-enabled:group-hover:text-pink grid h-[72px] w-[72px] place-items-center rounded-full border-2 transition-colors">
              <svg
                width="18"
                height="21"
                viewBox="0 0 18 21"
                aria-hidden="true"
                className="ml-1 fill-current"
              >
                <path d="M0 0l18 10.5L0 21z" />
              </svg>
            </span>
          </button>
        </>
      )}
    </div>
  );
}
