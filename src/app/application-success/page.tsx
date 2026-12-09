import { Suspense } from "react";
import type { Metadata } from "next";
import { ApplicationSuccessView } from "@/components/forms/ApplicationSuccessView";

export const metadata: Metadata = {
  title: "Application Received",
  description:
    "Your industrial job application has been received by Nordxpert.",
};

export default function ApplicationSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-slate-500">
          Loading confirmation...
        </div>
      }
    >
      <ApplicationSuccessView />
    </Suspense>
  );
}
