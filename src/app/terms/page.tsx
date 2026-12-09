import type { Metadata } from "next";
import { FileCheck2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing website usage, candidate responsibilities, and recruitment submissions on Nordxpert.",
};

const TERMS_SECTIONS = [
  {
    title: "1. Website Usage",
    body: "By accessing and using the Nordxpert website, you agree to use this platform solely for lawful purposes related to exploring European industrial job opportunities and submitting genuine candidate applications.",
  },
  {
    title: "2. Candidate Responsibilities",
    body: "Candidates must not submit misleading, fraudulent, or third-party credentials, nor attempt to disrupt or scrape the website or its application forms.",
  },
  {
    title: "3. Application Submission Terms",
    body: "Submitting an application through Nordxpert is free of charge and does not require creating a candidate account. Submission of an application initiates a recruitment review and does not constitute an offer of employment.",
  },
  {
    title: "4. Accuracy of Information",
    body: "You confirm that all personal details, work history, trade certifications (such as EN ISO 9606-1, VCA, GWO, or electrical licenses), and CVs submitted are accurate, current, and truthfully represent your qualifications.",
  },
  {
    title: "5. Recruitment Process Disclaimer",
    body: "Nordxpert acts as an industrial talent partner connecting candidates with European employers. Final hiring, site mobilization, and employment contract decisions rest with the respective client employers following verification and testing.",
  },
  {
    title: "6. Intellectual Property",
    body: "All Nordxpert branding, logos, visual design, copy, and structured job content on this site are the intellectual property of Nordxpert and may not be reproduced or redistributed without written permission.",
  },
  {
    title: "7. Limitation of Liability",
    body: "While we strive to keep all vacancy details accurate and up to date, Nordxpert is not liable for temporary site unavailability, changes in employer project timelines, or indirect damages arising from website use.",
  },
  {
    title: "8. Contact Information",
    body: "For questions regarding these Terms & Conditions, please contact recruitment@nordxpert.eu.",
  },
];

export default function TermsPage() {
  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1320] p-8 text-white">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <FileCheck2 className="h-4 w-4" />
            Legal Terms
          </div>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Last updated: December 2026
          </p>
        </div>

        <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          {TERMS_SECTIONS.map((sec) => (
            <section
              key={sec.title}
              className="border-b border-slate-100 pb-6 last:border-b-0 last:pb-0"
            >
              <h2 className="text-lg font-bold text-slate-900">{sec.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
