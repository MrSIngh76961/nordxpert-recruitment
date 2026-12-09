import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  Banknote,
  Hash,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Briefcase,
  Award,
  Languages,
} from "lucide-react";
import { JOBS, getJobBySlug, getRelatedJobs } from "@/data/jobs";
import { Badge } from "@/components/ui/Badge";
import { JobCard } from "@/components/jobs/JobCard";

export async function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/jobs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) {
    return { title: "Job Not Found" };
  }
  return {
    title: `${job.title} (${job.location}, ${job.country})`,
    description: job.shortDescription,
  };
}

export default async function JobDetailsPage({
  params,
}: PageProps<"/jobs/[slug]">) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const relatedJobs = getRelatedJobs(job, 3);

  return (
    <div className="pb-20 lg:pb-0">
      {/* 1. Job Hero */}
      <section className="relative overflow-hidden bg-[#0B1320] py-14 text-white sm:py-18">
        <div className="bg-industrial-grid absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-amber-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Jobs
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="amber">{job.category}</Badge>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-300">
                  <Hash className="h-3.5 w-3.5 text-amber-400" />
                  Ref: {job.reference}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {job.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-amber-400" />
                  {job.location}, {job.country}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-sky-400" />
                  {job.employmentType}
                </span>
                {job.salaryRange && (
                  <span className="inline-flex items-center gap-2 font-mono font-semibold text-emerald-400">
                    <Banknote className="h-4 w-4" />
                    {job.salaryRange}
                  </span>
                )}
              </div>
            </div>

            <div className="shrink-0">
              <Link
                href={`/jobs/${job.slug}/apply`}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + 8. Sticky Apply Sidebar */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="space-y-8 lg:col-span-8">
              {/* 2. About the Role */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  About the Role
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {job.overview}
                </p>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Project &amp; Industry Environment
                  </div>
                  <p className="mt-1 text-sm text-slate-700">
                    {job.projectInfo}
                  </p>
                </div>
              </div>

              {/* 3. Responsibilities */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  Key Responsibilities
                </h2>
                <ul className="mt-4 space-y-3">
                  {job.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. Requirements & Qualifications */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  Requirements &amp; Qualifications
                </h2>

                <div className="mt-4 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Experience &amp; Technical Skills
                    </h3>
                    <ul className="mt-2.5 space-y-2.5">
                      {job.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-3 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <Award className="h-4 w-4 text-amber-600" />
                        Certifications
                      </div>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                        {job.certifications.map((cert) => (
                          <li key={cert}>• {cert}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <Languages className="h-4 w-4 text-sky-600" />
                        Language Requirements
                      </div>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                        {job.languages.map((lang) => (
                          <li key={lang}>• {lang}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5. Additional Information */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  Additional Information &amp; Benefits
                </h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      Working Hours
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-slate-900">
                      {job.additionalInfo.workingHours}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Briefcase className="h-3.5 w-3.5" />
                      Contract Duration
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-slate-900">
                      {job.additionalInfo.contractDuration}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      Target Start Date
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-slate-900">
                      {job.additionalInfo.startDate}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Accommodation &amp; Placement Benefits
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {job.additionalInfo.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 6. Application Process */}
              <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-8">
                <div className="flex items-center gap-2 text-amber-400">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                    Application Process
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-bold">
                  What Happens After You Submit?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Click &ldquo;Apply Now&rdquo; to complete our 5-step form and
                  upload your CV—no account registration required. Our system
                  organizes your trade credentials for our specialized human
                  recruiters, who review every application within 48 hours before
                  presenting approved candidates to the employer.
                </p>
              </div>
            </div>

            {/* 8. Sticky Desktop Sidebar */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="font-mono text-xs font-semibold text-slate-500">
                    {job.reference}
                  </span>
                  <Badge variant="emerald">Active Vacancy</Badge>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {job.title}
                </h3>

                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Location</dt>
                    <dd className="font-semibold text-slate-900">
                      {job.location}, {job.country}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Type</dt>
                    <dd className="font-semibold text-slate-900">
                      {job.employmentType}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Experience</dt>
                    <dd className="font-semibold text-slate-900">
                      {job.experienceLevel}
                    </dd>
                  </div>
                  {job.salaryRange && (
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Compensation</dt>
                      <dd className="font-mono font-bold text-emerald-700">
                        {job.salaryRange}
                      </dd>
                    </div>
                  )}
                </dl>

                <Link
                  href={`/jobs/${job.slug}/apply`}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-slate-800"
                >
                  Apply for This Position
                  <ArrowRight className="h-4 w-4 text-amber-400" />
                </Link>

                <p className="mt-3 text-center text-xs text-slate-500">
                  No account required · Takes ~4 minutes
                </p>
              </div>
            </aside>
          </div>

          {/* 7. Related Jobs */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">
                Related Industrial Vacancies
              </h2>
              <Link
                href="/jobs"
                className="text-sm font-semibold text-sky-700 hover:text-sky-800"
              >
                All Jobs
              </Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedJobs.map((rj) => (
                <JobCard key={rj.id} job={rj} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-slate-900">
              {job.title}
            </div>
            <div className="text-xs text-slate-500">
              {job.location}, {job.country}
              {job.salaryRange ? ` · ${job.salaryRange}` : ""}
            </div>
          </div>
          <Link
            href={`/jobs/${job.slug}/apply`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white"
          >
            Apply Now
            <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
