"use client";

import { useState, ChangeEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  Briefcase,
  User,
  FileText,
  Award,
  Calendar,
  Bookmark,
  HelpCircle,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Clock,
  Star,
  MapPin,
  Edit3,
  Save,
  UploadCloud,
  Info,
  Menu,
  X,
} from "lucide-react";
import {
  APPLICATION_STATUS_PIPELINE,
  MOCK_CANDIDATE_APPLICATIONS,
  MOCK_CANDIDATE_PROFILE,
} from "@/data/candidate";
import { JOBS } from "@/data/jobs";
import { ApplicationStatus, CandidateProfile } from "@/types";

type SidebarTab =
  | "dashboard"
  | "applications"
  | "profile"
  | "documents"
  | "certifications"
  | "availability"
  | "saved"
  | "support";

const SIDEBAR_ITEMS: {
  id: SidebarTab;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: string;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    id: "applications",
    label: "My Applications",
    icon: Briefcase,
    badge: String(MOCK_CANDIDATE_APPLICATIONS.length),
  },
  { id: "profile", label: "My Profile", icon: User },
  { id: "documents", label: "My Documents", icon: FileText },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "availability", label: "Availability", icon: Calendar },
  { id: "saved", label: "Saved Jobs", icon: Bookmark },
  { id: "support", label: "Help & Support", icon: HelpCircle },
];

const SHORT_STAGE_LABELS: Record<ApplicationStatus, string> = {
  Received: "Received",
  Screening: "Screening",
  "Recruiter Review": "Recruiter Review",
  "Awaiting Candidate Information": "Awaiting Info",
  Approved: "Approved",
  "Presented to Client": "Presented to Client",
  "Client Feedback": "Client Feedback",
};

const APP_THUMBNAILS: Record<string, string> = {
  "certified-tig-pipe-welder-rotterdam": "/images/cat-welding.jpg",
  "industrial-isometric-pipefitter-antwerp": "/images/cat-pipefitting.jpg",
  "mig-mag-structural-welder-hamburg": "/images/collage-welder.jpg",
};

export default function CandidateDashboardPage() {
  const [activeTab, setActiveTab] = useState<SidebarTab>("dashboard");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<CandidateProfile>(
    MOCK_CANDIDATE_PROFILE
  );
  const [editingProfile, setEditingProfile] = useState(false);
  const [cvUpdatedNotice, setCvUpdatedNotice] = useState(false);

  const profileCompletion = 92;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (profileCompletion / 100) * circumference;

  const handleCvReplace = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfile((prev) => ({
      ...prev,
      cvFileName: file.name,
      cvUploadedAt: new Date().toISOString().slice(0, 10),
    }));
    setCvUpdatedNotice(true);
    setTimeout(() => setCvUpdatedNotice(false), 3000);
  };

  const savedJobs = JOBS.filter((j) => j.featured).slice(0, 3);

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="px-4 pb-3 pt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-teal-200/60">
          Candidate Area
        </div>
        <nav className="space-y-1 px-2.5">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#C3F53C] text-[#071D1D] shadow-sm"
                    : "text-teal-100/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${
                      active ? "text-[#071D1D]" : "text-[#C3F53C]"
                    }`}
                  />
                  {item.label}
                </span>
                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                      active
                        ? "bg-[#071D1D] text-[#C3F53C]"
                        : "bg-[#C3F53C]/20 text-[#C3F53C]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* 10. Help & Support Panel at Sidebar Bottom */}
      <div className="relative mt-8 overflow-hidden p-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0B2626]/90 p-4 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C3F53C]/35 bg-[#071D1D] text-[#C3F53C]">
            <Headphones className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-bold">Need Help?</h3>
          <p className="mt-1 text-xs leading-relaxed text-teal-100/75">
            Our recruitment team is here to support you.
          </p>
          <Link
            href="/contact"
            className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#C3F53C]/50 bg-[#071D1D] px-3 py-2 text-xs font-bold text-[#C3F53C] transition-colors hover:bg-[#C3F53C] hover:text-[#071D1D]"
          >
            Contact Us
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F6F5]">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Mobile Sidebar Toggle Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#071D1D] px-4 py-3 text-white lg:hidden">
          <span className="text-sm font-bold tracking-wide text-[#C3F53C]">
            Candidate Portal
          </span>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold"
          >
            {mobileSidebarOpen ? (
              <>
                <X className="h-4 w-4" /> Close Menu
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" /> Portal Menu
              </>
            )}
          </button>
        </div>

        {/* Mobile Collapsible Sidebar */}
        {mobileSidebarOpen && (
          <aside className="border-b border-white/10 bg-[#071D1D] py-4 lg:hidden">
            {renderSidebarContent()}
          </aside>
        )}

        {/* 1. Permanent Sticky Desktop Left Sidebar */}
        <aside className="relative hidden w-64 shrink-0 overflow-hidden border-r border-white/10 bg-[#071D1D] py-6 lg:sticky lg:top-18 lg:block lg:h-[calc(100vh-4.5rem)] lg:self-start">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-25">
            <Image
              src="/images/cta-refinery.jpg"
              alt=""
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#071D1D] via-[#071D1D]/60 to-[#051616]" />
          </div>
          <div className="relative h-full">{renderSidebarContent()}</div>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* 2. INDUSTRIAL PHOTOGRAPHY WELCOME BANNER + 3. APPLICATION STATISTICS */}
          <div className="relative overflow-hidden rounded-3xl bg-[#071D1D] p-6 text-white shadow-lg sm:p-8">
            <div className="absolute inset-0">
              <Image
                src="/images/hero-engineer.jpg"
                alt="Industrial specialist"
                fill
                priority
                className="object-cover object-right opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071D1D] via-[#071D1D]/90 to-[#071D1D]/30" />
            </div>

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C3F53C]">
                  CANDIDATE DASHBOARD
                </span>
                <span className="h-px w-10 bg-[#C3F53C]/70" />
              </div>

              <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
                Welcome back, {profile.fullName}
              </h1>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-teal-100/80 sm:text-sm">
                Manage your profile, track applications, and stay up to date
                with your recruitment progress at Nordxpert.
              </p>

              {/* 3. Application Statistics (4 Cards) */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    value: "3",
                    label: "Total Applications",
                    icon: FileText,
                  },
                  {
                    value: "1",
                    label: "In Progress",
                    icon: Clock,
                  },
                  {
                    value: "1",
                    label: "Presented to Client",
                    icon: CheckCircle2,
                  },
                  {
                    value: "1",
                    label: "Awaiting Information",
                    icon: Star,
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      whileHover={{ y: -3 }}
                      className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#051616]/85 p-3.5 backdrop-blur-md transition-colors hover:border-[#C3F53C]/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C3F53C]/30 bg-[#0C2B2B] text-[#C3F53C]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-mono text-xl font-extrabold leading-none text-white">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-[11px] font-medium text-teal-100/75">
                          {stat.label}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tab-Specific Views */}
          {activeTab === "saved" ? (
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#071D1D]">
                  Saved Jobs ({savedJobs.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("dashboard")}
                  className="text-xs font-bold text-[#0C3B3B] hover:underline"
                >
                  Back to Dashboard Overview
                </button>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {savedJobs.map((job) => (
                  <div
                    key={job.id}
                    className="rounded-xl border border-slate-200 bg-[#F4F6F5] p-4"
                  >
                    <span className="text-[11px] font-bold text-[#0C3B3B]">
                      {job.category}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-[#071D1D]">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {job.location}, {job.country}
                    </p>
                    <Link
                      href={`/jobs/${job.slug}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#071D1D] hover:underline"
                    >
                      View Details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ) : activeTab === "support" ? (
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#071D1D]">
                  <Headphones className="h-5 w-5 text-[#0C3B3B]" />
                  Help &amp; Candidate Support
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("dashboard")}
                  className="text-xs font-bold text-[#0C3B3B] hover:underline"
                >
                  Back to Dashboard Overview
                </button>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#F4F6F5] p-5">
                  <h3 className="text-sm font-bold text-[#071D1D]">
                    Need assistance with an application?
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Reach our European candidate desk Monday–Friday (08:30–17:30 CET) at{" "}
                    <strong className="text-[#071D1D]">recruitment@nordxpert.eu</strong> or{" "}
                    <strong className="text-[#071D1D]">+31 (0) 10 808 0420</strong>.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#071D1D] px-4 py-2 text-xs font-bold text-[#C3F53C]"
                  >
                    Contact Recruitment Team <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F4F6F5] p-5">
                  <h3 className="text-sm font-bold text-[#071D1D]">
                    Frequently Asked Questions
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Learn how AI-assisted screening works, how to update your CV, and how GDPR protects your data.
                  </p>
                  <Link
                    href="/faq"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#071D1D]"
                  >
                    Visit FAQ Page <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            /* Main 2-Column Dashboard Grid (focused or full overview depending on activeTab) */
            <div className="mt-7 grid gap-6 xl:grid-cols-12">
              {/* LEFT WIDGETS COLUMN */}
              {activeTab !== "applications" && (
                <div
                  className={`space-y-5 ${
                    activeTab === "dashboard"
                      ? "xl:col-span-4"
                      : "xl:col-span-12"
                  }`}
                >
                {/* 4. Profile Completion Progress (Circular Gauge) */}
                {(activeTab === "dashboard" || activeTab === "profile") && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 text-sm font-bold text-[#071D1D]">
                    <Calendar className="h-4 w-4 text-[#0C3B3B]" />
                    Profile Completion
                  </h2>
                  <div className="mt-4 flex items-center gap-5">
                    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                      <svg className="h-24 w-24 -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          stroke="#E2E8F0"
                          strokeWidth="8"
                          fill="transparent"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          stroke="#A3E635"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          fill="transparent"
                        />
                      </svg>
                      <span className="absolute font-mono text-lg font-extrabold text-[#071D1D]">
                        {profileCompletion}%
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#071D1D]">
                        Your profile is {profileCompletion}% complete.
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                        Keep your certifications and availability updated for
                        better opportunities.
                      </p>
                      <button
                        type="button"
                        onClick={() => setEditingProfile(true)}
                        className="mt-2.5 inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-[#071D1D] transition-colors hover:bg-slate-50"
                      >
                        Complete Profile
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
                )}

                {/* 5. Availability Status */}
                {(activeTab === "dashboard" || activeTab === "availability") && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 text-sm font-bold text-[#071D1D]">
                    <Calendar className="h-4 w-4 text-[#0C3B3B]" />
                    Availability Status
                  </h2>
                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
                    <select
                      aria-label="Update availability status"
                      value={profile.availabilityStatus}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          availabilityStatus: e.target
                            .value as CandidateProfile["availabilityStatus"],
                        })
                      }
                      className="w-full bg-transparent text-xs font-bold text-[#071D1D] outline-none"
                    >
                      <option value="Immediately Available">
                        Immediately Available
                      </option>
                      <option value="2 Weeks Notice">
                        Available in 2 Weeks
                      </option>
                      <option value="1 Month Notice">
                        Available in 1 Month
                      </option>
                      <option value="Not Currently Looking">
                        Not Currently Looking
                      </option>
                    </select>
                  </div>
                </div>
                )}

                {/* 6. Personal Information */}
                {(activeTab === "dashboard" || activeTab === "profile") && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-sm font-bold text-[#071D1D]">
                      <User className="h-4 w-4 text-[#0C3B3B]" />
                      Personal Information
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingProfile((p) => !p)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0C3B3B] hover:underline"
                    >
                      {editingProfile ? (
                        <>
                          <Save className="h-3.5 w-3.5" /> Save
                        </>
                      ) : (
                        <>
                          <Edit3 className="h-3.5 w-3.5" /> Edit
                        </>
                      )}
                    </button>
                  </div>

                  {editingProfile ? (
                    <div className="mt-4 space-y-2.5 text-xs">
                      <input
                        type="text"
                        value={profile.fullName}
                        onChange={(e) =>
                          setProfile({ ...profile, fullName: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      />
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) =>
                          setProfile({ ...profile, email: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      />
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile({ ...profile, phone: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      />
                    </div>
                  ) : (
                    <dl className="mt-4 space-y-2.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-500">Email</dt>
                        <dd className="truncate font-semibold text-[#071D1D]">
                          {profile.email}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-500">Phone / WhatsApp</dt>
                        <dd className="font-semibold text-[#071D1D]">
                          {profile.phone}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-500">Location</dt>
                        <dd className="font-semibold text-[#071D1D]">
                          {profile.country}
                        </dd>
                      </div>
                    </dl>
                  )}
                </div>
                )}

                {/* Skills & Certifications */}
                {(activeTab === "dashboard" || activeTab === "certifications") && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-sm font-bold text-[#071D1D]">
                      <Award className="h-4 w-4 text-[#0C3B3B]" />
                      Skills &amp; Certifications
                    </h2>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {profile.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#ECFCCB] px-2.5 py-1 text-[11px] font-bold text-[#071D1D]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Verified Qualifications
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {profile.certifications.map((cert) => (
                        <li key={cert} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                )}

                {/* 7. Uploaded CV & Document Management */}
                {(activeTab === "dashboard" || activeTab === "documents") && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 text-sm font-bold text-[#071D1D]">
                    <FileText className="h-4 w-4 text-[#0C3B3B]" />
                    My Documents
                  </h2>

                  <div className="mt-3.5 flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F4F6F5] p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-[10px] font-extrabold text-rose-700">
                      PDF
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-[#071D1D]">
                        {profile.cvFileName}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Uploaded on {profile.cvUploadedAt}
                      </div>
                    </div>
                  </div>

                  <label className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#071D1D] transition-colors hover:bg-slate-50">
                    <UploadCloud className="h-4 w-4 text-[#0C3B3B]" />
                    Update CV (PDF / DOCX)
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleCvReplace}
                      className="sr-only"
                    />
                  </label>
                  {cvUpdatedNotice && (
                    <p className="mt-2 text-center text-xs font-semibold text-emerald-700">
                      CV updated in preview profile!
                    </p>
                  )}
                </div>
                )}
              </div>
              )}

              {/* RIGHT APPLICATIONS COLUMN */}
              {(activeTab === "dashboard" || activeTab === "applications") && (
              <div
                className={`space-y-5 ${
                  activeTab === "applications"
                    ? "xl:col-span-12"
                    : "xl:col-span-8"
                }`}
              >
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#071D1D]">
                      <Briefcase className="h-5 w-5 text-[#0C3B3B]" />
                      My Applications ({MOCK_CANDIDATE_APPLICATIONS.length})
                    </h2>
                    <Link
                      href="/jobs"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071D1D] hover:text-[#0C3B3B]"
                    >
                      Browse More Jobs
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {/* 8. Application Cards with Visual Status Timelines & 9. Recruiter Updates */}
                  <div className="mt-5 space-y-5">
                    {MOCK_CANDIDATE_APPLICATIONS.map((app) => {
                      const currentIdx = APPLICATION_STATUS_PIPELINE.indexOf(
                        app.status
                      );
                      const thumb =
                        APP_THUMBNAILS[app.jobSlug] || "/images/cat-welding.jpg";

                      return (
                        <motion.div
                          key={app.id}
                          whileHover={{ y: -2 }}
                          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#071D1D]/25 hover:shadow-md sm:p-5"
                        >
                          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                            <div className="flex items-start gap-4">
                              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#071D1D]">
                                <Image
                                  src={thumb}
                                  alt={app.jobTitle}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-[#071D1D]">
                                    Industrial
                                  </span>
                                  <span className="rounded-md bg-[#ECFCCB] px-2.5 py-0.5 text-[11px] font-bold text-[#071D1D]">
                                    {app.status}
                                  </span>
                                </div>
                                <Link
                                  href={`/jobs/${app.jobSlug}`}
                                  className="mt-1.5 block text-base font-bold text-[#071D1D] hover:text-[#0C3B3B]"
                                >
                                  {app.jobTitle}
                                </Link>
                                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                  <span className="inline-flex items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5" />
                                    {app.location}
                                  </span>
                                  <span>• Applied {app.appliedDate}</span>
                                </div>
                              </div>
                            </div>

                            <span className="font-mono text-xs font-semibold text-slate-400">
                              {app.reference}
                            </span>
                          </div>

                          {/* 7-Stage Connected Visual Timeline */}
                          <div className="mt-5 overflow-x-auto pb-1">
                            <div className="grid min-w-[540px] grid-cols-7 gap-1">
                              {APPLICATION_STATUS_PIPELINE.map((stage, idx) => {
                                const completed = idx < currentIdx;
                                const isCurrent = idx === currentIdx;
                                return (
                                  <div
                                    key={stage}
                                    className="relative flex flex-col items-center text-center"
                                  >
                                    {/* Connector line */}
                                    {idx <
                                      APPLICATION_STATUS_PIPELINE.length - 1 && (
                                      <div
                                        className={`absolute left-1/2 top-3 h-0.5 w-full ${
                                          idx < currentIdx
                                            ? "bg-emerald-500"
                                            : "bg-slate-200"
                                        }`}
                                      />
                                    )}

                                    <div
                                      className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                                        completed
                                          ? "border-emerald-500 bg-emerald-500 text-white"
                                          : isCurrent
                                          ? "border-amber-400 bg-[#C3F53C] text-[#071D1D] ring-4 ring-[#C3F53C]/30"
                                          : "border-slate-300 bg-white text-slate-400"
                                      }`}
                                    >
                                      {completed ? "✓" : isCurrent ? "•" : ""}
                                    </div>
                                    <span
                                      className={`mt-1.5 text-[10px] leading-tight ${
                                        isCurrent
                                          ? "font-bold text-[#071D1D]"
                                          : completed
                                          ? "font-semibold text-emerald-700"
                                          : "text-slate-400"
                                      }`}
                                    >
                                      {SHORT_STAGE_LABELS[stage]}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* 9. Recruiter Update Info Box */}
                          {app.recruiterNote && (
                            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F4F6F5] p-3 text-xs text-slate-700">
                              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0C3B3B]" />
                              <div>
                                <strong className="text-[#071D1D]">
                                  Recruiter Update:
                                </strong>{" "}
                                {app.recruiterNote}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
