"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  KeyRound,
  Smartphone,
  ArrowRight,
  UserCheck,
  ShieldCheck,
  FileText,
  Activity,
} from "lucide-react";

const PORTAL_BENEFITS = [
  {
    title: "Real-Time ATS Status Tracking",
    desc: "Follow every stage from screening and recruiter review to employer presentation.",
    icon: Activity,
  },
  {
    title: "Instant CV & Certificate Updates",
    desc: "Keep your EN ISO, VCA, or GWO credentials current for faster site mobilization.",
    icon: FileText,
  },
  {
    title: "GDPR Privacy-First Control",
    desc: "Your profile is never shared with employers without recruiter review and your consent.",
    icon: ShieldCheck,
  },
];

export default function CandidateLoginPage() {
  const router = useRouter();
  const [authMethod, setAuthMethod] = useState<"password" | "otp">("password");
  const [identifier, setIdentifier] = useState("");
  const [passwordOrOtp, setPasswordOrOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError("Please enter your email or phone number.");
      return;
    }
    if (authMethod === "password" && !passwordOrOtp.trim()) {
      setError("Please enter your password.");
      return;
    }
    if (authMethod === "otp" && !otpSent) {
      setError("");
      setOtpSent(true);
      return;
    }
    if (authMethod === "otp" && passwordOrOtp.trim().length < 4) {
      setError("Please enter the 6-digit demo OTP code (any 4–6 digits).");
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
          src="/images/cta-refinery.jpg"
          alt="European industrial facility at sunset"
          fill
          priority
          className="object-cover opacity-55"
        />
        <div className="bg-industrial-grid absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#051616] via-[#071D1D]/90 to-[#071D1D]/75" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Content & Candidate Value */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-white lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C3F53C]">
                CANDIDATE PORTAL
              </span>
              <span className="h-px w-10 bg-[#C3F53C]/70" />
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Welcome Back to Your{" "}
              <span className="text-[#C3F53C]">European Career Hub.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-teal-100/80 sm:text-base">
              Sign in to track your active industrial applications, update your
              CV and trade certifications, and manage your availability for
              upcoming European projects.
            </p>

            <div className="mt-8 space-y-4">
              {PORTAL_BENEFITS.map((item, idx) => {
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
                      <h2 className="text-sm font-bold text-white group-hover:text-[#C3F53C]">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-xs leading-relaxed text-teal-100/70">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Modern Login Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 lg:pl-6"
          >
            <div className="rounded-3xl border border-white/20 bg-white/95 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#071D1D] text-[#C3F53C] shadow-md">
                  <UserCheck className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#071D1D]">
                  Candidate Sign In
                </h2>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Access your saved profile, documents, and application status.
                </p>
              </div>

              {/* Auth Mode Toggle */}
              <div className="mt-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMethod("password");
                    setError("");
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
                    authMethod === "password"
                      ? "bg-[#071D1D] text-[#C3F53C] shadow-sm"
                      : "text-slate-600 hover:text-[#071D1D]"
                  }`}
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  Password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMethod("otp");
                    setError("");
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
                    authMethod === "otp"
                      ? "bg-[#071D1D] text-[#C3F53C] shadow-sm"
                      : "text-slate-600 hover:text-[#071D1D]"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  One-Time Code
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Email or Phone Number
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="marek.kowalski@example.eu"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
                  />
                </div>

                {authMethod === "password" ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setForgotNotice(true)}
                        className="text-xs font-bold text-[#0C3B3B] hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <input
                      type="password"
                      value={passwordOrOtp}
                      onChange={(e) => setPasswordOrOtp(e.target.value)}
                      placeholder="••••••••"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
                    />
                  </div>
                ) : (
                  otpSent && (
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Enter 6-Digit Verification Code
                      </label>
                      <input
                        type="text"
                        value={passwordOrOtp}
                        onChange={(e) => setPasswordOrOtp(e.target.value)}
                        placeholder="e.g., 482910"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm tracking-widest text-[#071D1D] outline-none focus:border-[#071D1D]"
                      />
                      <p className="mt-1 text-xs text-emerald-700">
                        Demo OTP sent to {identifier}. Enter any 4–6 digits to
                        preview the dashboard.
                      </p>
                    </div>
                  )
                )}

                {forgotNotice && (
                  <div className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-xs text-[#071D1D]">
                    Password reset instructions will be sent to your registered
                    email address in the live system.
                  </div>
                )}

                {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

                <motion.button
                  type="submit"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#C3F53C] py-3.5 text-sm font-bold text-[#071D1D] shadow-md transition-all hover:bg-[#D4FA66]"
                >
                  {authMethod === "otp" && !otpSent
                    ? "Send One-Time Code"
                    : "Sign In to Dashboard"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </form>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-center text-sm">
                <p className="text-slate-600">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/candidate/register"
                    className="font-bold text-[#071D1D] underline decoration-[#C3F53C] decoration-2 underline-offset-4 hover:text-[#0C3B3B]"
                  >
                    Create Account
                  </Link>
                </p>

                <div className="rounded-xl border border-slate-200 bg-[#F4F6F5] p-3.5">
                  <p className="text-xs text-slate-500">
                    Candidate accounts are completely optional.
                  </p>
                  <Link
                    href="/jobs"
                    className="group mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#071D1D] hover:text-[#0C3B3B]"
                  >
                    Continue Without Account &amp; Browse Jobs
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
