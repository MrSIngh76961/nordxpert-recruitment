"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  UserPlus,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Briefcase,
  Award,
} from "lucide-react";

const REGISTER_BENEFITS = [
  {
    title: "Save Your CV & Certificates Once",
    desc: "Store your EN ISO, VCA, or GWO credentials and apply to new European roles in seconds.",
    icon: Award,
  },
  {
    title: "Track Every Application Stage",
    desc: "See live updates from initial screening and recruiter review through to employer presentation.",
    icon: Briefcase,
  },
  {
    title: "100% Optional & Privacy-First",
    desc: "You can always apply without an account—and delete your profile at any time under GDPR.",
    icon: ShieldCheck,
  },
];

export default function CandidateRegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!acceptedTerms) {
      setError("Please accept the Privacy Policy and Terms & Conditions.");
      return;
    }
    router.push("/candidate/dashboard");
  };

  return (
    <section className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden bg-[#071D1D] py-14 sm:py-20">
      {/* Full-bleed HD Industrial Background Image */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/images/about-hero-team.jpg"
          alt="European industrial specialists"
          fill
          priority
          className="object-cover opacity-50"
        />
        <div className="bg-industrial-grid absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#051616] via-[#071D1D]/90 to-[#071D1D]/75" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* LEFT COLUMN: Modern Registration Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 lg:pr-6"
          >
            <div className="rounded-3xl border border-white/20 bg-white/95 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#071D1D] text-[#C3F53C] shadow-md">
                  <UserPlus className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#071D1D]">
                  Create Candidate Account
                </h2>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Set up your free Nordxpert profile in under 60 seconds.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Marek Kowalski"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="marek.kowalski@example.eu"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+48 602 341 890"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Password *
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
                  />
                </div>

                <label className="flex items-start gap-2.5 pt-1 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#071D1D]"
                  />
                  <span>
                    I accept the{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-bold text-[#071D1D] underline"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/terms"
                      className="font-bold text-[#071D1D] underline"
                    >
                      Terms &amp; Conditions
                    </Link>
                    .
                  </span>
                </label>

                {error && (
                  <p className="text-xs font-medium text-rose-600">{error}</p>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#C3F53C] py-3.5 text-sm font-bold text-[#071D1D] shadow-md transition-all hover:bg-[#D4FA66]"
                >
                  Create Account
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </form>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-center text-sm">
                <p className="text-slate-600">
                  Already have an account?{" "}
                  <Link
                    href="/candidate/login"
                    className="font-bold text-[#071D1D] underline decoration-[#C3F53C] decoration-2 underline-offset-4 hover:text-[#0C3B3B]"
                  >
                    Login
                  </Link>
                </p>

                <div className="rounded-xl border border-slate-200 bg-[#F4F6F5] p-3">
                  <Link
                    href="/jobs"
                    className="group inline-flex items-center gap-1 text-xs font-bold text-[#071D1D] hover:text-[#0C3B3B]"
                  >
                    Continue Without Account &amp; Browse Jobs
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Editorial Content & Registration Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C3F53C]">
                FAST-TRACK REGISTRATION
              </span>
              <span className="h-px w-10 bg-[#C3F53C]/70" />
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Build Your Profile for{" "}
              <span className="text-[#C3F53C]">Europe&apos;s Top Projects.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-teal-100/80 sm:text-base">
              Whether you&apos;re a certified TIG welder, 5-axis CNC machinist,
              isometric pipefitter, or industrial electrician, a Nordxpert
              profile helps our recruiters match you faster.
            </p>

            <div className="mt-8 space-y-4">
              {REGISTER_BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-[#0B2626]/70 p-4 backdrop-blur-md transition-colors hover:border-[#C3F53C]/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C3F53C]/30 bg-[#071D1D] text-[#C3F53C] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white group-hover:text-[#C3F53C]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-teal-100/70">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6 text-xs font-medium text-teal-100/75">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#C3F53C]" />
                100% Free for Candidates
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#C3F53C]" />
                No Agency Fees
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#C3F53C]" />
                Human-Led Review
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
