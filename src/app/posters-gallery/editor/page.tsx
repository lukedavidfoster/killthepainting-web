import type { Metadata } from "next";
import { PosterEditor } from "@/components/PosterEditor";

export const metadata: Metadata = {
  title: "Poster placement editor",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <PosterEditor />;
}
