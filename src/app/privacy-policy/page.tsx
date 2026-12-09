import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Nordxpert Privacy Policy detailing GDPR data controller information, CV handling, AI processing disclosure, retention, and candidate rights.",
};

const SECTIONS = [
  {
    title: "1. Data Controller Information",
    body: "Nordxpert ('Industrial Talent Partners', 'we', 'us') acts as the Data Controller for personal data collected through this recruitment platform. Final registered legal entity details and Data Protection Officer contact details are maintained in our company settings and available upon request.",
  },
  {
    title: "2. Personal Data Collected",
    body: "When you browse jobs, contact us, or submit an application, we collect personal information you provide directly, including your full name, email address, phone and WhatsApp number, country of residence, trade qualifications, certifications, work history, screening responses, and uploaded CV documents.",
  },
  {
    title: "3. Purpose of Data Processing",
    body: "We process your personal data exclusively to evaluate your suitability for open industrial vacancies, verify trade certifications, communicate regarding recruitment stages, and—only where you provide separate optional consent—notify you of future relevant European opportunities.",
  },
  {
    title: "4. Legal Basis for Processing",
    body: "Under the EU General Data Protection Regulation (GDPR), we process your data based on: (a) taking steps at your request prior to entering into an employment or placement contract, (b) your explicit consent for application evaluation and optional talent-pool retention, and (c) compliance with applicable European labor and verification obligations.",
  },
  {
    title: "5. CV and Candidate Data Handling",
    body: "Your CV and personal records are stored securely with restricted access limited to authorized Nordxpert recruitment personnel. Your CV is never shared with third-party employers without prior recruiter review and your knowledge.",
  },
  {
    title: "6. AI Processing Disclosure",
    body: "Nordxpert uses AI-assisted screening tools solely to extract, organize, and structure information from submitted applications and CVs (such as trade experience, certifications, and availability). AI systems do not make automated hiring or rejection decisions; all final candidate evaluations, approvals, and employer presentations are made by human recruiters.",
  },
  {
    title: "7. WhatsApp / Email Communication",
    body: "If you provide an email address, phone number, or WhatsApp number, our recruiters may use these channels to schedule technical interviews, request missing certificate scans, or provide application status updates.",
  },
  {
    title: "8. Third-Party Service Providers",
    body: "We may use vetted European cloud hosting, document storage, and communication infrastructure providers bound by strict Data Processing Agreements (DPAs) and GDPR-compliant safeguards.",
  },
  {
    title: "9. Data Retention",
    body: "Application data is retained only as long as necessary for the specific recruitment process, or for the consented talent-pool retention period (typically up to 24 months unless you withdraw consent earlier).",
  },
  {
    title: "10. Candidate Rights",
    body: "Under GDPR, you have the right to access your personal data, request rectification of inaccurate records, request erasure ('right to be forgotten'), restrict or object to processing, request data portability, and withdraw consent at any time.",
  },
  {
    title: "11. Data Deletion Requests",
    body: "You may request immediate deletion of your CV, profile, and application history by contacting our recruitment privacy desk.",
  },
  {
    title: "12. Contact Information",
    body: "For any privacy inquiries or data deletion requests, please email recruitment@nordxpert.eu or use our Contact page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1320] p-8 text-white">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <ShieldCheck className="h-4 w-4" />
            Privacy-First Recruitment
          </div>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm text-slate-300">
            Last updated: December 2026 · Drafted for legal &amp; client review
            prior to production launch.
          </p>
        </div>

        <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          {SECTIONS.map((sec) => (
            <section key={sec.title} className="border-b border-slate-100 pb-6 last:border-b-0 last:pb-0">
              <h2 className="text-lg font-bold text-slate-900">{sec.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {sec.body}
              </p>
            </section>
          ))}

          <div className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
            Note: This policy template is structured to cover all required
            Nordxpert GDPR disclosures and should be reviewed and approved by
            your legal counsel before production deployment.{" "}
            <Link href="/contact" className="font-semibold text-sky-700 underline">
              Contact us
            </Link>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
