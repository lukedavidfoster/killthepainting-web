"use client";

import { useRef, useState } from "react";

export function LocalVideo({ src, title }: { src: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  async function play() {
    try {
      await video.current?.play();
      setStarted(true);
    } catch {
      setStarted(false);
    }
  }

  return (
    <div className="bg-ink relative aspect-video w-full overflow-hidden">
      <video
        ref={video}
        controls={started}
        playsInline
        preload="metadata"
        width={1280}
        height={720}
        aria-label={title}
        className="block h-full w-full"
      >
        <source src={`${src}#t=0.001`} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 grid place-items-center"
        >
          <span className="border-bone text-bone group-hover:border-pink group-hover:text-pink grid h-[72px] w-[72px] place-items-center rounded-full border-2 transition-colors">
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
      )}
    </div>
  );
}
