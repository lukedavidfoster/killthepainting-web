"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Poster = { src: string; alt: string; width: number; height: number };
export type PosterCollection = { title: string; posters: Poster[]; cropped?: boolean };

export function PosterCollections({ collections }: { collections: PosterCollection[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const rows = useRef<HTMLDivElement>(null);
  const strips = useRef<(HTMLDivElement | null)[]>([]);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [selection, setSelection] = useState<{
    collection: number;
    poster: number;
  } | null>(null);

  useEffect(() => {
    if (!selection) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selection]);

  useLayoutEffect(() => {
    if (!selection) return;
    dialog.current?.showModal();
    const viewport = rows.current;
    viewport?.scrollTo({
      top: selection.collection * viewport.clientHeight,
      behavior: "instant",
    });
    strips.current.forEach((strip, index) => {
      strip?.scrollTo({
        left: (index === selection.collection ? selection.poster : 0) * strip.clientWidth,
        behavior: "instant",
      });
    });
  }, [selection]);

  function navigate(key: string) {
    const viewport = rows.current;
    if (!viewport) return;
    const row = Math.round(viewport.scrollTop / viewport.clientHeight);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";
    if (key === "ArrowUp" || key === "ArrowDown") {
      const next = Math.max(
        0,
        Math.min(collections.length - 1, row + (key === "ArrowDown" ? 1 : -1)),
      );
      viewport.scrollTo({ top: next * viewport.clientHeight, behavior });
    } else {
      const strip = strips.current[row];
      if (!strip) return;
      const current = Math.round(strip.scrollLeft / strip.clientWidth);
      const next = Math.max(
        0,
        Math.min(
          collections[row].posters.length - 1,
          current + (key === "ArrowRight" ? 1 : -1),
        ),
      );
      strip.scrollTo({ left: next * strip.clientWidth, behavior });
    }
  }

  return (
    <>
      {collections.map((collection, collectionIndex) => (
        <section key={collection.title} className="mt-12" aria-label={collection.title}>
          <h2 className="caps text-pink text-[0.74rem]">{collection.title}</h2>
          <hr className="border-pink mt-4 border-0 border-t" />
          <div className="mt-6 grid grid-cols-3 items-start gap-2 sm:gap-4 lg:gap-8">
            {collection.posters.map((poster, posterIndex) => (
              <button
                key={poster.src}
                type="button"
                aria-label={`Open ${poster.alt}`}
                className="focus-visible:outline-pink min-w-0 cursor-zoom-in focus-visible:outline-2"
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setSelection({ collection: collectionIndex, poster: posterIndex });
                }}
              >
                <Image
                  {...poster}
                  alt={poster.alt}
                  sizes="(max-width: 640px) 30vw, 390px"
                  unoptimized={collection.cropped || poster.src.endsWith("-final.png")}
                  className={
                    collection.cropped
                      ? "aspect-[9/16] h-auto w-full border border-white object-cover"
                      : "h-auto w-full"
                  }
                  style={
                    collection.cropped
                      ? {
                          objectPosition: poster.src.endsWith("/01.jpg")
                            ? "center"
                            : "center top",
                        }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>
        </section>
      ))}
      <dialog
        ref={dialog}
        aria-label="Poster collections viewer"
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-black p-0 text-white backdrop:bg-black"
        onClose={() => {
          setSelection(null);
          trigger.current?.focus();
        }}
        onKeyDown={(event) => {
          if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
            event.preventDefault();
            navigate(event.key);
          }
        }}
      >
        <button
          type="button"
          autoFocus
          aria-label="Close poster viewer"
          onClick={() => dialog.current?.close()}
          className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center bg-black text-2xl focus-visible:outline-white"
        >
          ×
        </button>
        {selection && (
          <div
            ref={rows}
            tabIndex={0}
            aria-label="Swipe vertically between collections and horizontally between posters"
            className="h-full snap-y snap-mandatory overflow-y-auto overscroll-contain"
          >
            {collections.map((collection, collectionIndex) => (
              <div
                key={collection.title}
                className="relative h-full snap-start snap-always"
              >
                <h2 className="caps absolute top-7 right-16 left-4 text-center text-[0.65rem] text-white/70">
                  {collection.title}
                </h2>
                <div
                  ref={(element) => {
                    strips.current[collectionIndex] = element;
                  }}
                  className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
                >
                  {collection.posters.map((poster, index) => (
                    <figure
                      key={poster.src}
                      className="relative flex h-full w-full shrink-0 snap-center snap-always items-center justify-center px-4 pt-16 pb-20 sm:px-12"
                    >
                      <Image
                        {...poster}
                        alt={poster.alt}
                        sizes="100vw"
                        unoptimized={poster.src.endsWith("-final.png")}
                        className="h-full w-full object-contain"
                      />
                      <figcaption className="absolute bottom-8 text-xs text-white/60">
                        {index + 1} / {collection.posters.length}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </dialog>
    </>
  );
}
