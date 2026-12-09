"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { MapPin, Clock, Banknote, ArrowRight, Hash } from "lucide-react";
import { Job } from "@/types";
import { Badge } from "@/components/ui/Badge";

export function JobCard({ job }: { job: Job }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="blue">{job.category}</Badge>
          <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-400">
            <Hash className="h-3 w-3" />
            {job.reference}
          </span>
        </div>

        <Link href={`/jobs/${job.slug}`} className="mt-4 block">
          <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-sky-700">
            {job.title}
          </h3>
        </Link>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {job.location}, {job.country}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {job.employmentType}
          </span>
          {job.salaryRange && (
            <span className="inline-flex items-center gap-1.5 font-mono text-emerald-700">
              <Banknote className="h-3.5 w-3.5 text-emerald-600" />
              {job.salaryRange}
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {job.shortDescription}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-500">
          {job.experienceLevel}
        </span>
        <div className="flex items-center gap-2">
          <Link
            href={`/jobs/${job.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            View Details
          </Link>
          <Link
            href={`/jobs/${job.slug}/apply`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-slate-800"
          >
            Apply
            <ArrowRight className="h-3.5 w-3.5 text-amber-400 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
