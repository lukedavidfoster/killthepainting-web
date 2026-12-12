import type { Metadata } from "next";
import { SignaturePosterEditor } from "@/components/SignaturePosterEditor";
export const metadata: Metadata = {
  title: "Signature placement editor",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <SignaturePosterEditor />;
}
