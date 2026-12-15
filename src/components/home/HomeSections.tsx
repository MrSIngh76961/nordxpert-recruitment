"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  PlayCircle,
  Briefcase,
  Users,
  Building2,
  Globe2,
  MapPin,
  Search,
  FileText,
  UserCheck,
  Handshake,
  Flame,
  Cpu,
  Wrench,
  Zap,
  Cog,
  Sparkles,
  Clock,
  ShieldCheck,
  Award,
  Layers,
} from "lucide-react";
import { JOBS } from "@/data/jobs";
import { Reveal } from "@/components/ui/MotionWrapper";
import { TradeCategory } from "@/types";

const STATS = [
  { label: "Open Positions", value: "500+", icon: Briefcase },
  { label: "Successful Placements", value: "1,200+", icon: Users },
  { label: "Trusted Employers", value: "50+", icon: Building2 },
  { label: "European Countries", value: "10+", icon: Globe2 },
  { label: "Avg. Recruiter Review", value: "48h", icon: Clock },
  { label: "Free for Candidates", value: "100%", icon: Award },
  { label: "Specialized Trades", value: "5 Core", icon: Layers },
  { label: "Privacy-First Standard", value: "GDPR", icon: ShieldCheck },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Find a Job",
    desc: "Browse verified industrial vacancies across Europe filtered by your exact trade, certifications, and country.",
    tag: "Explore Roles",
    icon: Search,
  },
  {
    num: "02",
    title: "Apply Online",
    desc: "Submit your details, trade experience, and CV in under 5 minutes—with no mandatory account required.",
    tag: "Fast Application",
    icon: FileText,
  },
  {
    num: "03",
    title: "Recruiter Review",
    desc: "Specialized human recruiters verify your certificates and contact you directly within 48 hours.",
    tag: "Human-Led",
    icon: UserCheck,
  },
  {
    num: "04",
    title: "Get Placed",
    desc: "With your approval, we present you to top European employers and coordinate your mobilization.",
    tag: "Start On Site",
    icon: Handshake,
  },
];

const CATEGORY_CARDS: {
  title: string;
  subtitle: string;
  queryCategory: TradeCategory;
  image: string;
  icon: typeof Flame;
}[] = [
  {
    title: "Welding",
    subtitle: "TIG / MIG / Orbital",
    queryCategory: "Welding",
    image: "/images/cat-welding.jpg",
    icon: Flame,
  },
  {
    title: "CNC & Machining",
    subtitle: "3-Axis & 5-Axis",
    queryCategory: "CNC Operators",
    image: "/images/cat-cnc.jpg",
    icon: Cpu,
  },
  {
    title: "Pipefitting",
    subtitle: "Isometrics & Process",
    queryCategory: "Pipefitters",
    image: "/images/cat-pipefitting.jpg",
    icon: Wrench,
  },
  {
    title: "Electrical",
    subtitle: "PLC & High Voltage",
    queryCategory: "Electrical Technicians",
    image: "/images/cat-electrical.jpg",
    icon: Zap,
  },
  {
    title: "Mechanical",
    subtitle: "Millwright & Wind",
    queryCategory: "Mechanical Workers",
    image: "/images/cat-mechanical.jpg",
    icon: Cog,
  },
];

const JOB_ICON_MAP: Record<TradeCategory, typeof Flame> = {
  Welding: Flame,
  "CNC Operators": Cpu,
  Pipefitters: Wrench,
  "Electrical Technicians": Zap,
  "Mechanical Workers": Cog,
};

export function HomeSections() {
  const featuredJobs = JOBS.filter((j) => j.featured).slice(0, 3);

  return (
    <>
      {/* 1. PREMIUM INDUSTRIAL HERO SECTION */}
      <section className="relative overflow-hidden bg-[#071D1D] text-white">
        {/* Background Industrial Photography with subtle ambient motion */}
        <motion.div
          initial={{ scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/images/home hero.png"
            alt="European industrial engineer at modern facility"
            fill
            priority
            className="object-cover object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071D1D] via-[#071D1D]/88 to-[#071D1D]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D1D] via-transparent to-[#071D1D]/40" />
        </motion.div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8 lg:pb-24 lg:pt-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="max-w-2xl lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                whileHover={{ scale: 1.03 }}
                className="inline-flex cursor-default items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-100 backdrop-blur-sm transition-colors hover:border-[#C3F53C]/50 hover:bg-white/15"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C3F53C] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C3F53C]" />
                </span>
                RECRUITMENT FOR EUROPE&apos;S INDUSTRIES
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              >
                Connecting Skilled Professionals with{" "}
                <span className="inline-block text-[#C3F53C] transition-transform duration-300 hover:scale-[1.02]">
                  Europe&apos;s Leading Industries.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-teal-100/80 transition-colors duration-200 hover:text-white sm:text-lg"
              >
                We match talented tradespeople with top industrial opportunities
                across Europe — from welding and fabrication to mechanical,
                electrical and more.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <motion.div
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    href="/jobs"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#C3F53C] px-6 py-3.5 text-sm font-bold text-[#071D1D] shadow-lg shadow-[#C3F53C]/20 transition-all hover:bg-[#D4FA66] hover:shadow-[#C3F53C]/35"
                  >
                    <span className="relative z-10">Explore Jobs</span>
                    <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    href="/how-it-works"
                    className="group inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#C3F53C]/60 hover:bg-white/10"
                  >
                    <PlayCircle className="h-4 w-4 text-[#C3F53C] transition-transform duration-200 group-hover:scale-110" />
                    How It Works
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Floating Translucent Badges (leaves hero image clearly visible) */}
            <div className="relative hidden h-80 lg:col-span-5 lg:block">
              {/* Floating Badge 1: Top-Right */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.2 },
                  y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute right-2 top-4 flex w-fit cursor-default items-center gap-3 rounded-2xl border border-[#C3F53C]/35 bg-[#071D1D]/55 px-4 py-3 shadow-[0_0_25px_rgba(195,245,60,0.18)] backdrop-blur-md"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C3F53C] text-[#071D1D]">
                  <UserCheck className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-white">
                    48h Recruiter Review
                  </div>
                  <div className="text-[11px] text-teal-100/80">
                    Human-led verification
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Middle-Left */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.35 },
                  y: { duration: 5.4, repeat: Infinity, ease: "easeInOut" },
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute left-4 top-32 flex w-fit cursor-default items-center gap-3 rounded-2xl border border-white/20 bg-[#071D1D]/50 px-4 py-3 shadow-xl backdrop-blur-md"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C3F53C]/40 bg-[#0C2B2B] text-[#C3F53C]">
                  <Globe2 className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-white">
                    EU &amp; Nordic Projects
                  </div>
                  <div className="text-[11px] text-teal-100/80">
                    Germany · NL · Nordics
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 3: Bottom-Right */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.5 },
                  y: { duration: 4.9, repeat: Infinity, ease: "easeInOut" },
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute bottom-4 right-6 flex w-fit cursor-default items-center gap-3 rounded-2xl border border-[#C3F53C]/35 bg-[#071D1D]/55 px-4 py-3 shadow-[0_0_25px_rgba(195,245,60,0.16)] backdrop-blur-md"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C3F53C] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C3F53C]" />
                </span>
                <div>
                  <div className="text-xs font-extrabold text-white">
                    Verified EN ISO &amp; VCA
                  </div>
                  <div className="text-[11px] text-teal-100/80">
                    100% free for candidates
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 2. PREMIUM ANIMATED STATISTICS MARQUEE STRIP */}
        <div className="relative overflow-hidden border-t border-[#C3F53C]/20 bg-[#051616]/90 py-5 backdrop-blur-md">
          {/* Edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#051616] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#051616] to-transparent" />

          <div className="flex w-max">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 34,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex shrink-0 items-center gap-4 pr-4"
            >
              {[...STATS, ...STATS].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={`${stat.label}-${idx}`}
                    className="group flex shrink-0 cursor-default items-center gap-3.5 rounded-2xl border border-white/10 bg-[#092222]/85 px-5 py-3 shadow-md backdrop-blur-md transition-all duration-300 hover:border-[#C3F53C]/50 hover:bg-[#0C2B2B] hover:shadow-[0_0_24px_rgba(195,245,60,0.18)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C3F53C]/35 bg-[#071D1D] text-[#C3F53C] shadow-[0_0_12px_rgba(195,245,60,0.12)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="whitespace-nowrap">
                      <div className="font-mono text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#C3F53C]">
                        {stat.value}
                      </div>
                      <div className="text-[11px] font-medium text-teal-100/75 transition-colors group-hover:text-white">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED JOB OPENINGS (Photo Collage + Clean Horizontal Job Cards) */}
      <section className="bg-[#F4F6F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Industrial Photo Collage with interactive hover states */}
            <Reveal className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="group relative col-span-7 overflow-hidden rounded-3xl shadow-md transition-shadow hover:shadow-2xl hover:shadow-[#071D1D]/20"
                >
                  <div className="relative h-72 w-full sm:h-88">
                    <Image
                      src="/images/collage-welder.jpg"
                      alt="Industrial TIG welder working with sparks"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D1D]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-4 left-4 translate-y-2 rounded-full bg-[#C3F53C] px-3 py-1 text-xs font-bold text-[#071D1D] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      Certified Welding
                    </span>
                  </div>
                </motion.div>

                <div className="col-span-5 flex flex-col gap-4">
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.25 }}
                    className="group relative h-40 w-full overflow-hidden rounded-3xl shadow-md transition-shadow hover:shadow-xl sm:h-48"
                  >
                    <Image
                      src="/images/collage-offshore.jpg"
                      alt="Offshore and plant industrial engineer"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D1D]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-3 left-3 translate-y-2 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#071D1D] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      Plant &amp; Energy
                    </span>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.25 }}
                    className="group relative h-28 w-full overflow-hidden rounded-3xl shadow-md transition-shadow hover:shadow-xl sm:h-36"
                  >
                    <Image
                      src="/images/collage-worker.jpg"
                      alt="Industrial manufacturing technician"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D1D]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-3 left-3 translate-y-2 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#071D1D] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      CNC &amp; Assembly
                    </span>
                  </motion.div>
                </div>
              </div>
            </Reveal>

            {/* Right Current Job Openings List */}
            <div className="lg:col-span-6">
              <Reveal>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#0C3B3B] transition-colors hover:text-[#071D1D]">
                  FEATURED OPPORTUNITIES
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071D1D] sm:text-4xl">
                  Current Job Openings
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Discover the latest industrial vacancies across Europe and
                  find the right opportunity for your skills and experience.
                </p>
              </Reveal>

              <div className="mt-7 space-y-3.5">
                {featuredJobs.map((job, idx) => {
                  const Icon = JOB_ICON_MAP[job.category];
                  return (
                    <Reveal key={job.id} delay={idx * 0.07}>
                      <motion.div
                        whileHover={{ x: 6, y: -2 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Link
                          href={`/jobs/${job.slug}`}
                          className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all duration-200 hover:border-[#071D1D]/30 hover:shadow-lg hover:shadow-[#071D1D]/5"
                        >
                          <div className="flex min-w-0 items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ECFCCB] text-[#071D1D] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#C3F53C]">
                              <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-6" />
                            </div>
                            <div className="min-w-0">
                              <h3 className="truncate text-sm font-bold text-[#071D1D] transition-colors group-hover:text-[#0E4D4D] sm:text-base">
                                {job.title}
                              </h3>
                              <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 transition-colors group-hover:text-slate-700">
                                <span className="inline-flex items-center gap-1">
                                  <MapPin className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-[#0C3B3B]" />
                                  {job.country}
                                </span>
                                <span>•</span>
                                <span>{job.employmentType}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-3">
                            {idx < 2 && (
                              <span className="hidden rounded-full bg-[#C3F53C]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#071D1D] transition-colors group-hover:bg-[#C3F53C] sm:inline-block">
                                New
                              </span>
                            )}
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071D1D] text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0C3B3B]">
                              <ArrowRight className="h-4 w-4 text-[#C3F53C] transition-transform duration-200 group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    </Reveal>
                  );
                })}
              </div>

              <motion.div
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-7 inline-block"
              >
                <Link
                  href="/jobs"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#071D1D] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#0D3333] hover:shadow-lg"
                >
                  View All Jobs
                  <ArrowRight className="h-4 w-4 text-[#C3F53C] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REDESIGNED PREMIUM RECRUITMENT PROCESS SECTION */}
      <section className="relative border-y border-[#C3F53C]/25 bg-[#071D1D] py-20 text-white sm:py-24">
        {/* Inner overflow-hidden wrapper for background image, grid & ambient glow so top border badge isn't clipped */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src="/images/Twilight Refinery with NORDXPERT Worker-2.png"
            alt="Twilight refinery with Nordxpert worker"
            fill
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#071D1D]/85 via-[#071D1D]/65 to-[#071D1D]/90" />
          <div className="bg-industrial-grid absolute inset-0 opacity-50" />
          <div className="absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#C3F53C]/10 blur-[120px]" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-[120px]" />
        </div>

        {/* HOW IT WORKS badge straddling the top border */}
        <div className="absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 sm:left-8 sm:translate-x-0 lg:left-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C3F53C]/50 bg-[#071D1D] px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-[#C3F53C] shadow-md">
            <Sparkles className="h-3.5 w-3.5" />
            HOW IT WORKS
          </span>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Header Row */}
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  A Simple Path to Your Next Job
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-teal-100/75 sm:text-base">
                  From application to placement, we make the recruitment process
                  clear, fast, and human-led.
                </p>
              </div>

              <motion.div whileHover={{ x: 4 }} className="shrink-0">
                <Link
                  href="/how-it-works"
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#C3F53C]/50 hover:bg-white/10"
                >
                  Full Recruitment Guide
                  <ArrowRight className="h-4 w-4 text-[#C3F53C] transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>
          </Reveal>

          {/* 4 Elevated Glassmorphic Step Cards with top & bottom border-straddling badges */}
          <div className="relative mt-16">
            {/* Desktop connecting progress track */}
            <div className="pointer-events-none absolute left-10 right-10 top-0 hidden h-px bg-gradient-to-r from-[#C3F53C]/15 via-[#C3F53C]/45 to-[#C3F53C]/15 lg:block" />

            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.num} delay={idx * 0.08}>
                    <motion.div
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#0B2626]/90 px-6 pb-9 pt-10 backdrop-blur-md transition-all duration-300 hover:border-[#C3F53C]/60 hover:bg-[#0D2E2E] hover:shadow-[0_20px_45px_-15px_rgba(195,245,60,0.22)]"
                    >
                      {/* Top-left Icon Badge straddling top border */}
                      <div className="absolute -top-6 left-6 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C3F53C]/45 bg-[#071D1D] text-[#C3F53C] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                        <Icon className="h-5 w-5" />
                      </div>

                      {/* Top-right Step Number Badge straddling top border */}
                      <span className="absolute -top-3.5 right-6 z-10 rounded-full border border-[#C3F53C]/35 bg-[#071D1D] px-3 py-0.5 font-mono text-xs font-extrabold tracking-wider text-[#C3F53C] shadow-md transition-colors duration-300 group-hover:border-[#C3F53C] group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                        {step.num}
                      </span>

                      <div>
                        <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#C3F53C]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-teal-100/75 transition-colors group-hover:text-teal-50/95">
                          {step.desc}
                        </p>
                      </div>

                      {/* Bottom Tag Pill straddling bottom border */}
                      <div className="absolute -bottom-4 left-6 right-6 z-10 flex items-center justify-between rounded-full border border-white/15 bg-[#071D1D] px-4 py-1.5 text-xs font-semibold text-teal-100 shadow-md transition-all duration-300 group-hover:border-[#C3F53C]/50 group-hover:text-white">
                        <span>{step.tag}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C3F53C] transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. VISUAL JOB CATEGORY CARDS */}
      <section className="bg-[#F4F6F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#071D1D]">
                  Popular Job Categories
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Explore opportunities in key industrial trades across Europe.
                </p>
              </div>
              <Link
                href="/jobs"
                className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#071D1D] transition-colors hover:text-[#0E4D4D]"
              >
                <span className="relative">
                  View All Categories
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-[#071D1D] transition-transform duration-200 group-hover:scale-x-100" />
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORY_CARDS.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Reveal key={cat.title} delay={idx * 0.06}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="group relative"
                  >
                    {/* Floating Icon Badge straddling top-left border */}
                    <div className="pointer-events-none absolute -top-5 left-5 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-[#C3F53C]/50 bg-[#071D1D] text-[#C3F53C] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <Link
                      href={`/jobs?category=${encodeURIComponent(
                        cat.queryCategory
                      )}`}
                      className="relative flex h-44 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-[#071D1D] p-5 text-white shadow-md transition-all duration-300 group-hover:border-[#C3F53C]/60 group-hover:shadow-xl group-hover:shadow-[#071D1D]/25"
                    >
                      <Image
                        src={cat.image}
                        alt={cat.title}
                        fill
                        className="object-cover opacity-55 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-70"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#051616] via-[#071D1D]/55 to-[#071D1D]/30" />

                      <div className="relative">
                        <span className="block text-[11px] font-medium text-teal-200/80 opacity-0 transition-all duration-200 group-hover:opacity-100">
                          {cat.subtitle}
                        </span>
                        <div className="mt-0.5 flex items-center justify-between">
                          <span className="text-base font-bold text-white transition-transform duration-200 group-hover:translate-x-0.5">
                            {cat.title}
                          </span>
                          <ArrowRight className="h-4 w-4 text-[#C3F53C] transition-transform duration-200 group-hover:translate-x-1.5" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH INDUSTRIAL CTA SECTION */}
      <section className="group/cta relative overflow-hidden py-20 sm:py-24">
        <Image
          src="/images/cta-refinery.jpg"
          alt="European industrial refinery at sunset"
          fill
          className="object-cover transition-transform duration-700 group-hover/cta:scale-105"
        />
        <div className="absolute inset-0 bg-[#051616]/55" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col items-start gap-6 rounded-3xl border border-white/15 bg-[#071D1D]/82 p-8 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#C3F53C]/45 sm:flex-row sm:items-center sm:p-10"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C3F53C]/40 bg-[#C3F53C]/15 text-[#C3F53C] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                <Users className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Ready for Your Next Opportunity?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-teal-100/80 transition-colors group-hover:text-white">
                  Join hundreds of skilled professionals who have already found
                  their next career move with Nordxpert.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href="/jobs"
                      className="group/btn inline-flex items-center gap-2 rounded-xl bg-[#C3F53C] px-6 py-3 text-sm font-bold text-[#071D1D] transition-all hover:bg-[#D4FA66]"
                    >
                      Explore Jobs
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href="/candidate/register"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#C3F53C]/50 hover:bg-white/15"
                    >
                      Create My Profile
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
