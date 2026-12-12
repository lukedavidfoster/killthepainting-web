"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Photo = readonly [name: string, width: number, alt: string];

// Trim the stray object at the left edge without modifying the source photos.
const leftCrop: Record<string, number> = { DSC02369: 40, DSC02370: 10 };

function CroppedPhoto({
  name,
  width,
  alt,
  viewer = false,
}: {
  name: string;
  width: number;
  alt: string;
  viewer?: boolean;
}) {
  const crop = leftCrop[name];
  const clipId = `${name}-${viewer ? "viewer" : "grid"}-crop`;
  return (
    <svg
      role="img"
      aria-label={alt}
      viewBox={`${crop} 0 ${width - crop} 1600`}
      preserveAspectRatio="xMidYMid meet"
      className={
        viewer ? "h-full w-full overflow-hidden" : "h-auto w-full overflow-hidden"
      }
      style={viewer ? undefined : { aspectRatio: `${width - crop} / 1600` }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={crop} y={0} width={width - crop} height={1600} />
        </clipPath>
      </defs>
      <image
        href={`/images/gallery/skrrrrt/${name}.webp`}
        width={width}
        height={1600}
        clipPath={`url(#${clipId})`}
      />
    </svg>
  );
}

export function GalleryPhotos({
  photos,
  directory = "/images/gallery/skrrrrt",
  extension = "webp",
  photoHeight = 1600,
  title = "SKRRRRRRT",
  landscape = false,
}: {
  photos: readonly Photo[];
  directory?: string;
  extension?: string;
  photoHeight?: number;
  title?: string;
  landscape?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const slides = useRef<HTMLDivElement>(null);
  const selected = useRef(0);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    const strip = slides.current;
    if (strip)
      strip.scrollTo({ left: selected.current * strip.clientWidth, behavior: "instant" });
  }, [isOpen]);

  function open(index: number) {
    selected.current = index;
    setIsOpen(true);
  }

  function close() {
    dialog.current?.close();
  }

  function move(direction: number) {
    const strip = slides.current;
    if (!strip) return;
    const index = Math.round(strip.scrollLeft / strip.clientWidth);
    strip.scrollTo({
      left:
        Math.max(0, Math.min(photos.length - 1, index + direction)) * strip.clientWidth,
      behavior: "smooth",
    });
  }

  return (
    <>
      <div className="mt-6 space-y-1.5" aria-label={`${title} photo collection`}>
        {(landscape
          ? Array.from({ length: Math.ceil(photos.length / 4) }, (_, i) =>
              photos.slice(i * 4, i * 4 + 4),
            )
          : [photos.slice(0, 5), photos.slice(5)]
        ).map((row, rowIndex) => (
          <div key={rowIndex} className="flex flex-wrap gap-1.5 sm:flex-nowrap">
            {row.map(([name, width, alt]) => (
              <button
                key={name}
                type="button"
                aria-label={`Open photo: ${alt}`}
                onClick={() => open(photos.findIndex((photo) => photo[0] === name))}
                style={{ flexGrow: (width - (leftCrop[name] ?? 0)) / photoHeight }}
                className="focus-visible:outline-pink min-w-0 basis-[calc(50%-0.375rem)] cursor-zoom-in overflow-hidden focus-visible:outline-2 sm:basis-0 sm:last:only:max-w-[20%]"
              >
                {leftCrop[name] ? (
                  <CroppedPhoto name={name} width={width} alt={alt} />
                ) : (
                  <Image
                    src={`${directory}/${name}.${extension}`}
                    alt={alt}
                    width={width}
                    height={photoHeight}
                    unoptimized
                    loading={rowIndex === 0 ? "eager" : "lazy"}
                    className={
                      landscape
                        ? "h-auto w-full"
                        : "aspect-[3/4] h-full w-full object-cover sm:aspect-auto sm:h-auto"
                    }
                  />
                )}
              </button>
            ))}
          </div>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={`${title} photo viewer`}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none bg-black p-0 text-white backdrop:bg-black"
        onClose={() => {
          setIsOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <button
          type="button"
          autoFocus
          aria-label="Close photo viewer"
          onClick={close}
          className="absolute top-4 right-6 z-10 flex h-11 w-11 cursor-pointer items-center justify-center bg-black text-2xl text-white focus-visible:outline-white"
        >
          ×
        </button>
        <div
          ref={slides}
          tabIndex={0}
          aria-label="Photos: swipe or scroll left and right, or use arrow keys"
          className="gallery-scroll flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        >
          {photos.map(([name, width, alt], index) => (
            <figure
              key={name}
              className="relative flex h-full w-full shrink-0 snap-center snap-always items-center justify-center px-4 py-16 sm:px-12"
            >
              {leftCrop[name] ? (
                <CroppedPhoto name={name} width={width} alt={alt} viewer />
              ) : (
                <Image
                  src={`${directory}/${name}.${extension}`}
                  alt={alt}
                  width={width}
                  height={photoHeight}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              )}
              <figcaption className="absolute bottom-6 text-xs text-white/60">
                {index + 1} / {photos.length}
              </figcaption>
            </figure>
          ))}
        </div>
      </dialog>
    </>
  );
}
