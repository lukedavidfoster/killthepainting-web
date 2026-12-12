"use client";

import { useEffect, useRef, useState } from "react";

type PlaybackEvent = {
  data: { isPaused: boolean; isBuffering: boolean; position: number; duration: number };
};
type Controller = {
  play: () => void;
  pause: () => void;
  destroy: () => void;
  addListener: {
    (event: "ready", callback: () => void): void;
    (event: "playback_update", callback: (event: PlaybackEvent) => void): void;
  };
};
type SpotifyApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: number; height: number },
    callback: (controller: Controller) => void,
  ) => void;
};

let apiPromise: Promise<SpotifyApi> | undefined;
function loadSpotify() {
  if (!apiPromise) {
    apiPromise = new Promise<SpotifyApi>((resolve, reject) => {
      const spotifyWindow = window as Window & {
        onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
      };
      spotifyWindow.onSpotifyIframeApiReady = resolve;
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      script.onerror = () => reject(new Error("Spotify could not load"));
      document.head.appendChild(script);
    });
  }
  return apiPromise;
}

export function GalleryMusic({ trackId }: { trackId: string }) {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<Controller | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let disposed = false;
    const observer = new MutationObserver(() => {
      const frame = host.current?.querySelector("iframe");
      if (frame) {
        frame.loading = "eager";
        frame.tabIndex = -1;
        frame.title = "TALK SH!T by Ellisar audio";
        observer.disconnect();
      }
    });
    if (host.current) observer.observe(host.current, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => {
      if (!disposed) setUnavailable(true);
    }, 15000);
    loadSpotify()
      .then((api) => {
        if (disposed || !host.current) return;
        const mount = document.createElement("div");
        host.current.replaceChildren(mount);
        api.createController(
          mount,
          { uri: `spotify:track:${trackId}`, width: 320, height: 152 },
          (player) => {
            if (disposed) {
              player.destroy();
              return;
            }
            controller.current = player;
            player.addListener("ready", () => {
              if (disposed) return;
              window.clearTimeout(timeout);
              setReady(true);
              setUnavailable(false);
            });
            player.addListener("playback_update", ({ data }) => {
              if (!disposed) setPlaying(!data.isPaused);
            });
          },
        );
      })
      .catch(() => {
        if (!disposed) setUnavailable(true);
      });
    return () => {
      disposed = true;
      observer.disconnect();
      window.clearTimeout(timeout);
      controller.current?.destroy();
      controller.current = null;
    };
  }, [trackId]);

  return (
    <div className="text-right">
      {unavailable ? (
        <a
          href={`https://open.spotify.com/track/${trackId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-haze text-sm underline underline-offset-4 hover:text-white"
        >
          listen on Spotify ↗
        </a>
      ) : (
        <button
          type="button"
          disabled={!ready}
          aria-label={playing ? "Turn music off" : "Turn music on: TALK SH!T by Ellisar"}
          aria-pressed={playing}
          onClick={() =>
            playing ? controller.current?.pause() : controller.current?.play()
          }
          className="text-haze inline-flex min-h-11 items-center gap-2 text-sm transition-colors hover:text-white disabled:opacity-40"
        >
          <span aria-hidden="true">{playing ? "♫" : "♪"}</span>
          {playing ? "sound off" : "sound on"}
        </button>
      )}
      <div
        ref={host}
        aria-hidden="true"
        inert
        className="pointer-events-none fixed top-0 -left-[10000px] h-[152px] w-[320px] overflow-hidden"
      />
    </div>
  );
}
