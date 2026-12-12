import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LENNY/THE PAINTER TRIPTYCH — Variations",
  robots: { index: false, follow: false },
};

const variations = [
  [5, 4, 2],
  [2, 4, 5],
  [2, 1, 5],
];
const widths: Record<number, number> = { 1: 815, 2: 808, 3: 811, 4: 810, 5: 809 };

export default function GoodbyeLennyVariations() {
  return (
    <main className="mx-auto w-full max-w-[70rem] px-6 py-10 sm:px-10">
      <Link
        href="/posters-gallery"
        className="caps text-haze hover:text-pink text-[0.72rem]"
      >
        ← Posters Gallery
      </Link>
      <h1 className="caps text-pink mt-12 text-center text-sm">
        LENNY/THE PAINTER TRIPTYCH — VARIATIONS
      </h1>
      <div className="mt-12 space-y-16">
        {variations.map((order, index) => (
          <section
            key={`${index}-${order.join("-")}`}
            aria-labelledby={`variation-${index}`}
          >
            <h2 id={`variation-${index}`} className="caps text-pink text-sm">
              {String.fromCharCode(65 + index)} · {order.join(" — ")}
            </h2>
            <hr className="border-pink mt-4 border-0 border-t" />
            <div className="mt-6 grid grid-cols-3 items-start gap-2 sm:gap-4 lg:gap-8">
              {order.map((number) => (
                <Image
                  key={number}
                  src={`/images/goodbye-lenny/0${number}.jpg`}
                  alt={`LENNY/THE PAINTER TRIPTYCH image ${number}`}
                  width={widths[number]}
                  height={1440}
                  unoptimized
                  className="h-auto w-full border border-white"
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
