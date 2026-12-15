"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  HardHat,
  Globe2,
  Users,
  Wrench,
  ClipboardCheck,
  Handshake,
  UserCheck,
  MapPin,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionWrapper";

const HIGHLIGHTS = [
  {
    label: "Specialist trade knowledge",
    icon: HardHat,
  },
  {
    label: "Cross-border opportunities",
    icon: Globe2,
  },
  {
    label: "Human-led recruitment",
    icon: Users,
  },
];

const CORE_VALUES = [
  {
    num: "01",
    title: "Trade-first expertise",
    desc: "A deep understanding of industrial trades and the real requirements on site.",
    icon: Wrench,
  },
  {
    num: "02",
    title: "Clear expectations",
    desc: "Transparent project terms, working conditions and responsibilities from the start.",
    icon: ClipboardCheck,
  },
  {
    num: "03",
    title: "Respect for candidates",
    desc: "Your skills, time and career goals are valued at every step of the process.",
    icon: Handshake,
  },
  {
    num: "04",
    title: "Recruiter-led decisions",
    desc: "Experienced recruiters review every application and make personal, informed matches.",
    icon: UserCheck,
  },
];

const EUROPEAN_COUNTRIES = [
  "Germany",
  "Netherlands",
  "Belgium",
  "Sweden",
  "Norway",
  "Denmark",
  "Finland",
];

export function AboutSections() {
  return (
    <>
      {/* 1. IMAGE-BASED ABOUT HERO */}
      <section className="relative overflow-hidden bg-[#071D1D] text-white">
        <motion.div
          initial={{ scale: 1.07, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/images/about-hero-team.jpg"
            alt="European industrial engineers at twilight facility"
            fill
            priority
            className="object-cover object-right opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071D1D] via-[#071D1D]/85 to-[#071D1D]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D1D] via-transparent to-[#071D1D]/30" />
        </motion.div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C3F53C]">
                WHO WE ARE
              </span>
              <span className="h-px w-10 bg-[#C3F53C]/70" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            >
              Built around the people who keep{" "}
              <span className="text-[#C3F53C]">industry moving.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 text-base leading-relaxed text-teal-100/85 sm:text-lg"
            >
              Nordxpert is a specialist industrial recruitment partner connecting
              skilled tradespeople with leading employers across Europe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-block"
            >
              <Link
                href="/jobs"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#C3F53C] px-6 py-3.5 text-sm font-bold text-[#071D1D] shadow-lg shadow-[#C3F53C]/20 transition-all hover:bg-[#D4FA66]"
              >
                Explore opportunities
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          <div className="mt-10 flex justify-end lg:mt-0">
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-teal-100/80">
              <span className="h-3.5 w-0.5 bg-[#C3F53C]" />
              Industrial Recruitment Across Europe
            </span>
          </div>
        </div>
      </section>

      {/* 2. SPECIALIST RECRUITMENT HIGHLIGHTS STRIP */}
      <section className="border-y border-white/10 bg-[#051616] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -2 }}
                  className="group flex cursor-default items-center justify-center gap-3.5 px-6 py-5 transition-colors hover:bg-white/[0.03]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C3F53C]/30 bg-[#0C2B2B] text-[#C3F53C] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold text-white transition-colors group-hover:text-[#C3F53C]">
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR STORY – SPLIT IMAGE AND CONTENT */}
      <section className="bg-[#F4F6F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Content */}
            <Reveal className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0C3B3B]">
                  OUR STORY
                </span>
                <span className="h-px w-10 bg-[#C3F53C]" />
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#071D1D] sm:text-4xl sm:leading-[1.15]">
                Recruitment should understand the work — not just the job title.
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                <p>
                  Nordxpert was built for the industrial trades — a sector where
                  real skills, safety and reliability keep Europe&apos;s key
                  industries running. We focus on professions such as welding,
                  CNC machining, pipefitting, electrical automation and heavy
                  mechanical work.
                </p>
                <p>
                  We go beyond matching CVs. Our team takes time to understand
                  your skills, experience and career goals, provides clear
                  project terms, and supports you throughout the recruitment
                  process, so you can make informed decisions with confidence.
                </p>
              </div>
            </Reveal>

            {/* Right Industrial Photo */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-3xl bg-[#071D1D] shadow-xl transition-shadow hover:shadow-2xl hover:shadow-[#071D1D]/20"
              >
                <div className="relative h-80 w-full sm:h-96">
                  <Image
                    src="/images/collage-welder.jpg"
                    alt="Certified industrial welder in action"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051616]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#071D1D]/85 px-4 py-2 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-1">
                    <span className="h-3.5 w-0.5 bg-[#C3F53C]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      THE PEOPLE BEHIND EVERY PROJECT
                    </span>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. OUR CORE VALUES */}
      <section className="relative overflow-hidden bg-[#071D1D] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/Twilight Reflections at the Oil Refinery-1.png"
            alt="European industrial refinery at twilight"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#071D1D]/85 via-[#071D1D]/70 to-[#071D1D]/90" />
          <div className="bg-industrial-grid absolute inset-0 opacity-50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C3F53C]">
                OUR VALUES
              </span>
              <span className="h-px w-10 bg-[#C3F53C]/70" />
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              What guides every placement
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.num} delay={idx * 0.07}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B2626]/85 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#C3F53C]/50 hover:bg-[#0D2E2E] hover:shadow-[0_20px_45px_-15px_rgba(195,245,60,0.2)]"
                  >
                    <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#C3F53C] transition-transform duration-300 group-hover:scale-x-100" />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#C3F53C]">
                          {val.num}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C3F53C]/30 bg-[#071D1D] text-[#C3F53C] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-white transition-colors group-hover:text-[#C3F53C]">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-teal-100/75">
                        {val.desc}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EUROPEAN REACH */}
      <section className="bg-[#F4F6F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Map Visual */}
            <Reveal className="lg:col-span-6">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-88">
                  <Image
                    src="/images/europe-reach-map.jpg"
                    alt="Map highlighting Nordxpert European industrial network"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </motion.div>
            </Reveal>

            {/* Right Reach Content */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0C3B3B]">
                  OUR EUROPEAN REACH
                </span>
                <span className="h-px w-10 bg-[#C3F53C]" />
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#071D1D] sm:text-4xl">
                Local understanding. European reach.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                We connect skilled professionals with trusted industrial
                employers across Germany, the Netherlands, Belgium, Sweden,
                Norway, Denmark and Finland, supporting long-term projects and
                industrial development throughout the region.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {EUROPEAN_COUNTRIES.map((country) => (
                  <motion.div
                    key={country}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Link
                      href={`/jobs`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#071D1D] shadow-xs transition-all hover:border-[#071D1D] hover:bg-[#071D1D] hover:text-[#C3F53C]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#0C3B3B] group-hover:text-[#C3F53C]" />
                      {country}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIAL CTA */}
      <section className="group/cta relative overflow-hidden bg-[#071D1D] py-20 text-white sm:py-24">
        <Image
          src="/images/cta-refinery.jpg"
          alt="European industrial refinery at sunset"
          fill
          className="object-cover opacity-75 transition-transform duration-700 group-hover/cta:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071D1D] via-[#071D1D]/85 to-[#071D1D]/55" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="max-w-xl">
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  The right people make industry stronger.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-teal-100/80 sm:text-base">
                  Explore current opportunities or get in touch with our
                  recruitment team to discuss your next career move in Europe.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <motion.div
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Link
                      href="/jobs"
                      className="group inline-flex items-center gap-2 rounded-xl bg-[#C3F53C] px-6 py-3.5 text-sm font-bold text-[#071D1D] shadow-lg shadow-[#C3F53C]/20 transition-all hover:bg-[#D4FA66]"
                    >
                      Browse Jobs
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#C3F53C]/60 hover:bg-white/15"
                    >
                      Talk to Our Team
                    </Link>
                  </motion.div>
                </div>
              </div>
            </Reveal>

            {/* Right Glassmorphic Placement Promise Card */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-white/15 bg-[#071D1D]/80 p-6 shadow-2xl backdrop-blur-md transition-colors hover:border-[#C3F53C]/45 sm:p-7"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
                    NORDXPERT STANDARD
                  </span>
                  <span className="rounded-full bg-[#C3F53C]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#C3F53C]">
                    Candidate-First
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-2xl border border-white/10 bg-[#0B2626]/80 p-3.5">
                    <div className="font-mono text-xl font-extrabold text-[#C3F53C]">
                      48h
                    </div>
                    <div className="mt-1 text-[11px] text-teal-100/75">
                      Recruiter Review
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0B2626]/80 p-3.5">
                    <div className="font-mono text-xl font-extrabold text-white">
                      100%
                    </div>
                    <div className="mt-1 text-[11px] text-teal-100/75">
                      Free to Apply
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0B2626]/80 p-3.5">
                    <div className="font-mono text-xl font-extrabold text-[#C3F53C]">
                      7+
                    </div>
                    <div className="mt-1 text-[11px] text-teal-100/75">
                      EU Markets
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-teal-100/75">
                  Every application is reviewed by specialized industrial
                  recruiters—your CV is never shared without your permission.
                </p>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
