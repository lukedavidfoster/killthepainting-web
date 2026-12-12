export function GalleryMusic({ trackId }: { trackId: string }) {
  const trackUrl = `https://open.spotify.com/track/${trackId}`;

  return (
    <aside
      aria-labelledby="gallery-music-title"
      className="border-pink bg-ink mt-8 border p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="gallery-music-title"
            className="font-display text-pink text-2xl sm:text-3xl"
          >
            PRESS PLAY.
          </h2>
          <p className="text-bone mt-1 text-lg">ELLISAR — TALK SH!T</p>
        </div>
        <a
          href={trackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="caps text-haze hover:text-pink text-[0.65rem] underline underline-offset-4 transition-colors"
        >
          Open in Spotify ↗
        </a>
      </div>
      <iframe
        title="Spotify player: TALK SH!T by Ellisar"
        src={`https://open.spotify.com/embed/track/${trackId}?theme=0`}
        width="100%"
        height="152"
        className="block rounded-xl border-0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </aside>
  );
}
