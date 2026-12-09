import { Suspense } from "react";
import type { Metadata } from "next";
import { JobsExplorer } from "@/components/jobs/JobsExplorer";

export const metadata: Metadata = {
  title: "All Industrial Jobs",
  description:
    "Browse open European industrial positions for certified welders, CNC operators, pipefitters, electrical technicians, and mechanical specialists.",
};

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm text-slate-500">
          Loading open positions...
        </div>
      }
    >
      <JobsExplorer />
    </Suspense>
  );
}
