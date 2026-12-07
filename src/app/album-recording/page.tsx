import { Trailer } from "@/components/Trailer";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

const recordingPhotos = [
  {
    width: 640,
    height: 424,
    alt: "Two musicians standing beside amplifiers in the recording room",
  },
  {
    width: 640,
    height: 424,
    alt: "Musicians gathered around the drum kit and keyboards",
  },
  {
    width: 800,
    height: 530,
    alt: "Bass, drums, and piano during the album recording session",
  },
  {
    width: 530,
    height: 800,
    alt: "A portrait view of the recording room with drums, bass, and piano",
  },
  {
    width: 480,
    height: 318,
    alt: "Musicians gathered around a red keyboard during recording",
  },
  {
    width: 800,
    height: 530,
    alt: "The musicians outside Brothers Wash and Dry after the recording session",
  },
];

export const metadata: Metadata = {
  title: "Album Recording Behind the Scenes",
  alternates: { canonical: "/album-recording" },
};

export default function AlbumRecordingPage() {
  return (
    <main className="mx-auto min-h-[100svh] max-w-[82rem] px-6 py-10 sm:px-10">
      <Link
        href="/#soundtrack"
        className="caps text-haze hover:text-pink text-[0.72rem] transition-colors"
      >
        ← Back to Soundtrack
      </Link>
      <h1 className="sr-only">Album Recording Behind the Scenes</h1>
      <div className="mt-8 w-full">
        <Trailer
          youTubeId="1GjRDZwAsPY"
          still={null}
          stillAlt=""
          filmTitle="Kill the Painting"
          videoTitle="Kill the Painting — Album Recording Behind the Scenes"
        />
      </div>
      <section
        aria-label="Album recording photos"
        className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3"
      >
        {recordingPhotos.map((photo, index) => (
          <Image
            key={index}
            src={`/images/album-recording/recording-${index + 1}.jpg`}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="mb-6 block h-auto w-full break-inside-avoid"
          />
        ))}
      </section>
    </main>
  );
}
