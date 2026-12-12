"use client";

import { useId, useState } from "react";

export function GalleryMusic({ videoId }: { videoId: string }) {
  const [enabled, setEnabled] = useState(false);
  const playerId = useId();

  return (
    <>
      <button
        type="button"
        aria-label={
          enabled
            ? "Turn music off and close player"
            : "Turn music on: TALK SH!T by Ellisar"
        }
        aria-expanded={enabled}
        aria-controls={enabled ? playerId : undefined}
        onClick={() => setEnabled((current) => !current)}
        className="text-haze ml-auto inline-flex min-h-11 items-center gap-2 text-sm transition-colors hover:text-white"
      >
        <span aria-hidden="true">{enabled ? "♫" : "♪"}</span>
        {enabled ? "sound off" : "sound on"}
      </button>
      {enabled && (
        <div id={playerId} className="flex w-full flex-col items-end gap-2">
          <iframe
            title="TALK SH!T by Ellisar — 0:00 to 0:44"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&start=0&end=44&playsinline=1&rel=0`}
            width="356"
            height="200"
            className="h-[200px] w-full max-w-[356px] border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-haze text-xs underline underline-offset-4 hover:text-white"
          >
            ELLISAR — TALK SH!T ↗
          </a>
        </div>
      )}
    </>
  );
}
