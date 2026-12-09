import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common candidate questions about applying at Nordxpert, CV updates, European certifications, international contracts, and data privacy.",
};

export default function FaqPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1320] py-16 text-white sm:py-20">
        <div className="bg-industrial-grid absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
            Candidate Support
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Clear answers about our recruitment process, certifications,
            international placements, and how we protect your personal data.
          </p>
        </div>
      </section>

      {/* Accordion */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion />

          {/* Contact CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <MessageSquare className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Still have questions?
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Our recruitment team is happy to clarify project details or
                  certification requirements.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Contact Recruitment Team
              <ArrowRight className="h-4 w-4 text-amber-400" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
