"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import {
  CheckCircle2,
  ArrowRight,
  UserPlus,
  Briefcase,
  Sparkles,
  UserCheck,
  PhoneCall,
} from "lucide-react";

export function ApplicationSuccessView() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref") || "APP-NX-84952";
  const jobTitle =
    searchParams.get("job") || "European Industrial Specialist";

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg sm:p-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
              delay: 0.1,
            }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
          >
            <CheckCircle2 className="h-11 w-11" />
          </motion.div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">
            Your Application Has Been Received.
          </h1>

          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Thank you for applying for{" "}
            <span className="font-semibold text-slate-900">{jobTitle}</span>.
          </p>

          <div className="mx-auto mt-6 inline-flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Application Reference Number
            </span>
            <span className="mt-1 font-mono text-xl font-bold text-slate-900">
              {ref}
            </span>
          </div>

          {/* What's Next */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-left">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              What&apos;s Next?
            </h2>
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">
                    1. Structured Screening:
                  </strong>{" "}
                  Your CV and trade certifications are organized for our
                  specialized industrial recruitment team.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">
                    2. Human Recruiter Review:
                  </strong>{" "}
                  A Nordxpert recruiter reviews your experience and availability
                  within 48 hours.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">
                    3. Direct Follow-Up:
                  </strong>{" "}
                  We will contact you via email, phone, or WhatsApp before
                  presenting your profile to the employer.
                </p>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <Briefcase className="h-4 w-4 text-amber-400" />
              Return to Jobs
            </Link>
            <Link
              href="/candidate/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <UserPlus className="h-4 w-4 text-sky-700" />
              Create Optional Account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
