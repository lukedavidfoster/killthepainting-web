"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const W = 816,
  H = 1446,
  ratio = 1106 / 1422;
const initial = { x: 360, y: 1040, width: 400 };
type Placement = typeof initial;
function constrain(p: Placement): Placement {
  const width = Math.max(60, Math.min(700, p.width));
  return {
    width,
    x: Math.max(3, Math.min(W - 3 - width, p.x)),
    y: Math.max(3, Math.min(H - 3 - width * ratio, p.y)),
  };
}
const key = "lenny-right-signature-placement-v1";
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}
function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function SignaturePosterEditor() {
  const [placement, setPlacement] = useState(initial);
  const [ready, setReady] = useState(false);
  const [guides, setGuides] = useState(true);
  const [status, setStatus] = useState("");
  const [exporting, setExporting] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const gesture = useRef<{
    x: number;
    y: number;
    placement: Placement;
    resize: boolean;
    scale: number;
  } | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "null");
        if (saved && [saved.x, saved.y, saved.width].every(Number.isFinite))
          setPlacement(constrain(saved));
      } catch {}
      setReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(key, JSON.stringify(placement));
      } catch {}
    }
  }, [placement, ready]);
  async function exportPng() {
    setExporting(true);
    setStatus("");
    try {
      const [photo, signature] = await Promise.all([
        loadImage("/images/goodbye-lenny/05.jpg"),
        loadImage("/images/goodbye-lenny/signature-black-alpha.png"),
      ]);
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, W, H);
      const scale = Math.max(810 / photo.width, 1440 / photo.height);
      ctx.save();
      ctx.beginPath();
      ctx.rect(3, 3, 810, 1440);
      ctx.clip();
      ctx.drawImage(
        photo,
        3 + (810 - photo.width * scale) / 2,
        3,
        photo.width * scale,
        photo.height * scale,
      );
      ctx.restore();
      ctx.drawImage(
        signature,
        placement.x,
        placement.y,
        placement.width,
        placement.width * ratio,
      );
      ctx.fillStyle = "white";
      ctx.font = "32px Arial";
      ctx.textAlign = "center";
      ctx.fillText("December 20, 2026", 408, 1396);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );
      if (!blob) throw new Error("Export failed");
      download(blob, "lenny-right-with-signature.png");
      setStatus("PNG downloaded. Original photo unchanged.");
    } catch {
      setStatus("Export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  }
  return (
    <main className="text-bone mx-auto max-w-6xl px-5 py-8">
      <h1 className="caps text-pink text-sm">
        LENNY/THE PAINTER TRIPTYCH — right poster
      </h1>
      <p className="text-haze mt-3 text-sm">
        Drag the signature to place it. Drag its bottom-right corner to resize.
      </p>
      <div className="mt-6 flex flex-col items-start gap-8 md:flex-row">
        <div
          ref={stage}
          className="relative w-full max-w-[420px] shrink-0 select-none"
          style={{ aspectRatio: `${W}/${H}` }}
        >
          <Image
            src="/images/goodbye-lenny/05-caption.svg"
            alt="Right triptych poster"
            width={W}
            height={H}
            unoptimized
            className="pointer-events-none h-full w-full"
          />
          <div
            role="button"
            tabIndex={0}
            aria-label="Move signature using arrow keys; Shift moves faster"
            className="focus-visible:outline-pink absolute cursor-move touch-none"
            style={{
              left: `${(placement.x / W) * 100}%`,
              top: `${(placement.y / H) * 100}%`,
              width: `${(placement.width / W) * 100}%`,
              aspectRatio: `1422/1106`,
              outline: guides ? "1px solid #ee9bc9" : undefined,
            }}
            onPointerDown={(event) => {
              event.preventDefault();
              event.currentTarget.focus();
              event.currentTarget.setPointerCapture(event.pointerId);
              gesture.current = {
                x: event.clientX,
                y: event.clientY,
                placement,
                resize: (event.target as HTMLElement).dataset.resize === "true",
                scale: W / (stage.current?.clientWidth || W),
              };
            }}
            onPointerMove={(event) => {
              const g = gesture.current;
              if (!g) return;
              const dx = (event.clientX - g.x) * g.scale,
                dy = (event.clientY - g.y) * g.scale;
              setPlacement(
                constrain(
                  g.resize
                    ? {
                        ...g.placement,
                        width:
                          g.placement.width + (dx + dy * ratio) / (1 + ratio * ratio),
                      }
                    : { ...g.placement, x: g.placement.x + dx, y: g.placement.y + dy },
                ),
              );
            }}
            onPointerUp={() => {
              gesture.current = null;
            }}
            onPointerCancel={() => {
              gesture.current = null;
            }}
            onLostPointerCapture={() => {
              gesture.current = null;
            }}
            onKeyDown={(event) => {
              if (!event.key.startsWith("Arrow")) return;
              event.preventDefault();
              const n = event.shiftKey ? 10 : 1;
              setPlacement((p) =>
                constrain({
                  ...p,
                  x:
                    p.x +
                    (event.key === "ArrowRight" ? n : event.key === "ArrowLeft" ? -n : 0),
                  y:
                    p.y +
                    (event.key === "ArrowDown" ? n : event.key === "ArrowUp" ? -n : 0),
                }),
              );
            }}
          >
            <Image
              src="/images/goodbye-lenny/signature-black-alpha.png"
              alt="Lenny signature"
              width={1422}
              height={1106}
              draggable={false}
              className="pointer-events-none h-full w-full"
            />
            {guides && (
              <span
                data-resize="true"
                aria-hidden="true"
                className="bg-pink absolute -right-3 -bottom-3 h-6 w-6 cursor-nwse-resize border-2 border-black"
              />
            )}
          </div>
        </div>
        <aside className="w-full min-w-0 space-y-6 md:sticky md:top-8">
          <section aria-label="Live triptych preview">
            <h2 className="caps text-pink mb-4 text-xs">Triptych preview</h2>
            <div className="grid grid-cols-3 items-start gap-2">
              {["02", "01", "05"].map((name, index) => (
                <div key={name} className="relative" style={{ aspectRatio: `${W}/${H}` }}>
                  <Image
                    src={
                      name === "01"
                        ? "/images/goodbye-lenny/01-final.png"
                        : name === "02"
                          ? "/images/goodbye-lenny/02-final.png"
                          : `/images/goodbye-lenny/${name}-caption.svg`
                    }
                    alt={`${["Left", "Center", "Right"][index]} triptych poster`}
                    width={W}
                    height={H}
                    unoptimized
                    className="h-full w-full"
                  />
                  {index === 2 && (
                    <Image
                      src="/images/goodbye-lenny/signature-black-alpha.png"
                      alt="Signature placement in triptych"
                      width={1422}
                      height={1106}
                      className="absolute h-auto"
                      style={{
                        left: `${(placement.x / W) * 100}%`,
                        top: `${(placement.y / H) * 100}%`,
                        width: `${(placement.width / W) * 100}%`,
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
          <label className="block text-sm">
            Signature size
            <input
              aria-label="Signature size"
              type="range"
              min="60"
              max="700"
              value={placement.width}
              onChange={(e) =>
                setPlacement((p) => constrain({ ...p, width: Number(e.target.value) }))
              }
              className="accent-pink mt-3 block w-full"
            />
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={guides}
              onChange={(e) => setGuides(e.target.checked)}
            />
            Show resize handle
          </label>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={exportPng}
              disabled={exporting}
              className="border-pink text-pink border px-4 py-2 disabled:opacity-50"
            >
              {exporting ? "Exporting…" : "Download PNG"}
            </button>
            <button
              onClick={() =>
                download(
                  new Blob(
                    [
                      JSON.stringify(
                        {
                          image: "05.jpg",
                          signature: "signature-black-alpha.png",
                          canvas: { width: W, height: H },
                          ...placement,
                        },
                        null,
                        2,
                      ),
                    ],
                    { type: "application/json" },
                  ),
                  "lenny-right-placement.json",
                )
              }
              className="border border-white/30 px-4 py-2"
            >
              Save placement
            </button>
            <button
              onClick={() => setPlacement(initial)}
              className="text-haze px-2 py-2 underline"
            >
              Reset
            </button>
          </div>
          <p className="text-haze text-sm">
            Your placement is saved in this browser. Download PNG creates a separate image
            with the signature and border. Save placement keeps the editable position and
            size.
          </p>
          <p role="status" className="text-pink text-sm">
            {status}
          </p>
        </aside>
      </div>
    </main>
  );
}
