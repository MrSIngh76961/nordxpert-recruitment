import type { Metadata } from "next";
import { HowItWorksSections } from "@/components/how-it-works/HowItWorksSections";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Discover Nordxpert's 5-step industrial recruitment process—from browsing European jobs to human-led recruiter review and employer presentation.",
};

export default function HowItWorksPage() {
  return <HowItWorksSections />;
}
