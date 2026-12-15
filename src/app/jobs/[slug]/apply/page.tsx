import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  MapPin,
  Hash,
  ArrowLeft,
  Clock,
  Banknote,
  ShieldCheck,
  CheckCircle2,
  Award,
} from "lucide-react";
import { JOBS, getJobBySlug } from "@/data/jobs";
import { MultiStepApplicationForm } from "@/components/forms/MultiStepApplicationForm";
import { TradeCategory } from "@/types";

const CATEGORY_HERO_MAP: Record<TradeCategory, string> = {
  Welding: "/images/cat-welding.jpg",
  "CNC Operators": "/images/cat-cnc.jpg",
  Pipefitters: "/images/cat-pipefitting.jpg",
  "Electrical Technicians": "/images/cat-electrical.jpg",
  "Mechanical Workers": "/images/cat-mechanical.jpg",
};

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
    <div className="bg-[#F4F6F5]">
      {/* 1. CINEMATIC DARK-TEAL APPLICATION HERO */}
      <section className="relative overflow-hidden bg-[#071D1D] py-14 text-white sm:py-16">
        <div className="absolute inset-0">
          <Image
            src={CATEGORY_HERO_MAP[job.category]}
            alt={job.category}
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="bg-industrial-grid absolute inset-0 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071D1D] via-[#071D1D]/90 to-[#071D1D]/60" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/jobs/${job.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C3F53C] transition-colors hover:text-[#D4FA66]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Job Details
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#C3F53C] px-3 py-0.5 text-[11px] font-extrabold text-[#071D1D]">
              {job.category}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-teal-100/80">
              <Hash className="h-3.5 w-3.5 text-[#C3F53C]" />
              {job.reference}
            </span>
          </div>

          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Apply for {job.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-teal-100/85 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#C3F53C]" />
              {job.location}, {job.country}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#C3F53C]" />
              {job.employmentType}
            </span>
            {job.salaryRange && (
              <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#C3F53C]">
                <Banknote className="h-4 w-4" />
                {job.salaryRange}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 2. SPLIT APPLICATION WORKSPACE */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Multi-Step Form */}
            <div className="lg:col-span-8">
              <MultiStepApplicationForm job={job} />
            </div>

            {/* Right Sticky Role Summary & Trust Sidebar */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="sticky top-24 space-y-5">
                <div className="rounded-3xl bg-[#071D1D] p-6 text-white shadow-xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
                      ROLE OVERVIEW
                    </span>
                    <span className="font-mono text-xs text-teal-200/70">
                      {job.reference}
                    </span>
                  </div>

                  <h2 className="mt-4 text-base font-bold text-white">
                    {job.title}
                  </h2>

                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200/70">Location</dt>
                      <dd className="font-semibold text-white">
                        {job.location}, {job.country}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200/70">Contract</dt>
                      <dd className="font-semibold text-white">
                        {job.additionalInfo.contractDuration}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200/70">Target Start</dt>
                      <dd className="font-semibold text-white">
                        {job.additionalInfo.startDate}
                      </dd>
                    </div>
                    {job.salaryRange && (
                      <div className="flex justify-between gap-2">
                        <dt className="text-teal-200/70">Rate</dt>
                        <dd className="font-mono font-bold text-[#C3F53C]">
                          {job.salaryRange}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#C3F53C]">
                      <Award className="h-4 w-4" />
                      Key Certifications
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-teal-100/80">
                      {job.certifications.map((cert) => (
                        <li key={cert} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C3F53C]" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071D1D]">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    Candidate Assurance
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-slate-600">
                    <li>• 100% free to apply — no account required</li>
                    <li>• Human recruiters review every application</li>
                    <li>• CV never shared without your permission</li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
