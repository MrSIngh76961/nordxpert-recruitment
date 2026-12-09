import type { Metadata } from "next";
import { AboutSections } from "@/components/about/AboutSections";

export const metadata: Metadata = {
  title: "About Nordxpert",
  description:
    "Nordxpert is a specialist industrial recruitment partner connecting skilled tradespeople with leading employers across Europe.",
};

export default function AboutPage() {
  return <AboutSections />;
}
