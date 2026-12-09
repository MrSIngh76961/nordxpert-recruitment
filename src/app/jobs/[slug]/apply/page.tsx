import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Hash, ArrowLeft } from "lucide-react";
import { JOBS, getJobBySlug } from "@/data/jobs";
import { MultiStepApplicationForm } from "@/components/forms/MultiStepApplicationForm";

export async function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/jobs/[slug]/apply">): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return { title: "Apply" };
  return {
    title: `Apply — ${job.title}`,
    description: `Submit your application for ${job.title} in ${job.location}, ${job.country}.`,
  };
}

export default async function ApplyPage({
  params,
}: PageProps<"/jobs/[slug]/apply">) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/jobs/${job.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Job Details
        </Link>

        <div className="mt-4 rounded-2xl bg-[#0B1320] p-6 text-white sm:p-7">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1 font-mono text-amber-400">
              <Hash className="h-3.5 w-3.5" />
              {job.reference}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {job.location}, {job.country}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Apply for {job.title}
          </h1>
          <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
            No account required. Complete all 5 steps to submit your application.
          </p>
        </div>

        <div className="mt-6">
          <MultiStepApplicationForm job={job} />
        </div>
      </div>
    </div>
  );
}
