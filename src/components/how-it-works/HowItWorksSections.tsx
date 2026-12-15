"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  PlayCircle,
  Target,
  ShieldCheck,
  Users,
  Globe2,
  Search,
  FileText,
  Sparkles,
  UserCheck,
  Handshake,
  Plus,
  Minus,
  Mail,
  Clock,
  Lock,
  CheckCircle2,
  Award,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionWrapper";

const TRUST_HIGHLIGHTS = [
  {
    title: "Simple Process",
    desc: "Clear and straightforward",
    icon: Target,
  },
  {
    title: "Candidate Focused",
    desc: "Personal support at every step",
    icon: ShieldCheck,
  },
  {
    title: "Transparent",
    desc: "Fair and honest communication",
    icon: Users,
  },
  {
    title: "European Opportunities",
    desc: "With trusted industrial employers",
    icon: Globe2,
  },
  {
    title: "100% Free to Apply",
    desc: "Zero fees for candidates",
    icon: CheckCircle2,
  },
  {
    title: "Human-Led Review",
    desc: "Specialists make final decisions",
    icon: Award,
  },
  {
    title: "48h Screening",
    desc: "Fast response on every profile",
    icon: Clock,
  },
  {
    title: "GDPR Privacy-First",
    desc: "CV shared only with consent",
    icon: Lock,
  },
  {
    title: "No Account Required",
    desc: "Apply directly in 5 minutes",
    icon: Zap,
  },
];

const JOURNEY_STEPS = [
  {
    num: "01",
    title: "Browse Available Jobs",
    desc: "Explore verified industrial vacancies across Europe by trade, location, and experience level.",
    image: "/images/cta-refinery.jpg",
    imageAlt: "European industrial facility at sunset",
    icon: Search,
  },
  {
    num: "02",
    title: "Submit Your Application",
    desc: "Complete a short 5-step application and upload your CV. It only takes a few minutes—no account required.",
    image: "/images/cat-cnc.jpg",
    imageAlt: "Precision industrial machining",
    icon: FileText,
  },
  {
    num: "03",
    title: "AI-Assisted Screening",
    desc: "Our smart tools organize your submitted details and certifications so nothing is missed. Final candidate selection and rejection decisions are always made by human recruiters.",
    image: "/images/cat-electrical.jpg",
    imageAlt: "Industrial automation and electrical systems",
    icon: Sparkles,
    isAiStep: true,
  },
  {
    num: "04",
    title: "Recruiter Review & Verification",
    desc: "Our experienced recruitment team reviews your profile, verifies key certifications, and contacts you directly.",
    image: "/images/collage-offshore.jpg",
    imageAlt: "Industrial specialist on site",
    icon: UserCheck,
  },
  {
    num: "05",
    title: "Candidate Approval & Employer Presentation",
    desc: "Once approved with your consent, we present your profile to trusted European employers and guide you through mobilization.",
    image: "/images/about-hero-team.jpg",
    imageAlt: "European industrial engineers",
    icon: Handshake,
  },
];

const PROCESS_FAQS = [
  {
    id: "p-faq-1",
    question: "Do I need to create an account to apply?",
    answer:
      "No, you can apply directly for any vacancy without registering. Creating an account is completely optional, though it allows you to track your application stages and update your CV easily.",
  },
  {
    id: "p-faq-2",
    question: "How long does the recruitment process take?",
    answer:
      "Our human recruiters typically review new applications within 48 hours. Depending on employer interview schedules and site mobilization dates, placements usually move forward within 1 to 2 weeks.",
  },
  {
    id: "p-faq-3",
    question: "Will my CV be shared without my permission?",
    answer:
      "Never. Your CV and personal details are kept strictly confidential and are only presented to a European employer after recruiter verification and your explicit approval.",
  },
  {
    id: "p-faq-4",
    question: "Can I apply for multiple positions?",
    answer:
      "Yes. You are welcome to apply for any open vacancies that match your trade qualifications, certifications, and availability.",
  },
];

export function HowItWorksSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(PROCESS_FAQS[0].id);

  return (
    <div>
      {/* 1. CINEMATIC INDUSTRIAL HERO */}
      <section className="relative overflow-hidden bg-[#071D1D] text-white">
        <motion.div
          initial={{ scale: 1.07, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero-engineer.jpg"
            alt="Industrial engineer at European facility"
            fill
            priority
            className="object-cover object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071D1D] via-[#071D1D]/90 to-[#071D1D]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D1D] via-transparent to-[#071D1D]/40" />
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
                HOW IT WORKS
              </span>
              <span className="h-px w-10 bg-[#C3F53C]/70" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            >
              A Clear Path to Your Next{" "}
              <span className="text-[#C3F53C]">Opportunity.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 text-base leading-relaxed text-teal-100/85 sm:text-lg"
            >
              From application to placement, we make the recruitment process
              simple, transparent, and supportive for skilled professionals
              across Europe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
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
                <a
                  href="#recruitment-process"
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#C3F53C]/60 hover:bg-white/10"
                >
                  <PlayCircle className="h-4 w-4 text-[#C3F53C] transition-transform group-hover:scale-110" />
                  Watch How It Works
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FIVE-STEP RECRUITMENT JOURNEY + 4. IMAGE-BASED PROCESS CARDS */}
      <section id="recruitment-process" className="bg-[#F4F6F5] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0C3B3B]">
                THE RECRUITMENT PROCESS
              </span>
              <span className="h-px w-10 bg-[#C3F53C]" />
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071D1D] sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
              A step-by-step journey designed to connect your skills with the
              right industrial opportunity in Europe.
            </p>
          </Reveal>

          {/* Connected Vertical Timeline */}
          <div className="relative mt-12 space-y-5">
            {/* Vertical dashed connector line on desktop */}
            <div className="pointer-events-none absolute bottom-12 left-6 top-12 hidden w-px border-l-2 border-dashed border-[#071D1D]/25 sm:block" />

            {JOURNEY_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.num} delay={idx * 0.07}>
                  <div className="group relative flex items-center gap-5 sm:gap-7">
                    {/* Timeline Number Node */}
                    <div className="relative z-10 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#C3F53C]/50 bg-[#071D1D] font-mono text-sm font-extrabold text-[#C3F53C] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#071D1D] group-hover:bg-[#C3F53C] group-hover:text-[#071D1D] sm:flex">
                      {step.num}
                    </div>

                    {/* Image-Based Horizontal Process Card */}
                    <motion.div
                      whileHover={{ y: -4, x: 4 }}
                      transition={{ duration: 0.22 }}
                      className={`flex flex-1 flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 group-hover:shadow-xl sm:flex-row ${
                        step.isAiStep
                          ? "border-[#0C3B3B]/30 hover:border-[#071D1D]"
                          : "border-slate-200 hover:border-[#071D1D]/30"
                      }`}
                    >
                      <div className="flex flex-1 items-start gap-4 p-5 sm:items-center sm:p-6">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ECFCCB] text-[#071D1D] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#C3F53C]">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#0C3B3B] sm:hidden">
                              {step.num}
                            </span>
                            <h3 className="text-base font-bold text-[#071D1D] sm:text-lg">
                              {step.title}
                            </h3>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {step.desc}
                          </p>
                          {step.isAiStep && (
                            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#071D1D] px-3 py-0.5 text-[11px] font-semibold text-[#C3F53C]">
                              <UserCheck className="h-3 w-3" />
                              Human Recruiters Make All Final Decisions
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Right Slanted Industrial Image */}
                      <div className="relative h-28 w-full shrink-0 overflow-hidden bg-[#071D1D] sm:h-auto sm:w-52 md:w-60">
                        <Image
                          src={step.image}
                          alt={step.imageAlt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {/* Diagonal white edge mask on desktop */}
                        <div
                          className="pointer-events-none absolute inset-y-0 -left-1 hidden w-8 bg-white sm:block"
                          style={{
                            clipPath: "polygon(0 0, 100% 0, 0 100%)",
                          }}
                        />
                      </div>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DARK FAQ SECTION WITH ACCORDION STYLING */}
      <section className="relative overflow-hidden bg-[#071D1D] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-20">
          <Image
            src="/images/cta-refinery.jpg"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#071D1D]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Intro */}
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C3F53C]">
                  GOOD TO KNOW
                </span>
                <span className="h-px w-10 bg-[#C3F53C]/70" />
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-teal-100/75 sm:text-base">
                Quick answers to common questions about our recruitment process,
                candidate accounts, and privacy protections.
              </p>

              <motion.div
                whileHover={{ x: 4 }}
                className="mt-7 inline-block"
              >
                <Link
                  href="/faq"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#C3F53C]/50 bg-[#0B2626] px-5 py-2.5 text-xs font-bold text-[#C3F53C] transition-all hover:bg-[#C3F53C] hover:text-[#071D1D]"
                >
                  View All FAQs
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </Reveal>

            {/* Right Accordion */}
            <div className="space-y-3 lg:col-span-7">
              {PROCESS_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                      isOpen
                        ? "border-[#C3F53C]/70 bg-[#0B2626]/95 shadow-lg shadow-black/20"
                        : "border-white/10 bg-[#0A2222]/80 hover:border-white/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span
                        className={`text-sm font-bold sm:text-base ${
                          isOpen ? "text-[#C3F53C]" : "text-white"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[#C3F53C]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 text-xs leading-relaxed text-teal-100/80 sm:text-sm">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST HIGHLIGHTS MARQUEE STRIP (Right-to-Left between GOOD TO KNOW & CTA) */}
      <section className="relative overflow-hidden border-y border-slate-200 bg-white py-5">
        {/* Subtle edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />

        <div className="flex w-max">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 36,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex shrink-0 items-center"
          >
            {[...TRUST_HIGHLIGHTS, ...TRUST_HIGHLIGHTS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.title}-${idx}`}
                  className="group flex shrink-0 cursor-default items-center gap-3.5 border-r border-slate-200 px-7 py-2 transition-colors hover:bg-slate-50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#F4F6F5] text-[#071D1D] transition-all duration-300 group-hover:scale-110 group-hover:border-[#071D1D] group-hover:bg-[#071D1D] group-hover:text-[#C3F53C]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="whitespace-nowrap">
                    <div className="text-sm font-bold text-[#071D1D]">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 6. FULL-WIDTH INDUSTRIAL CTA */}
      <section className="group/cta relative overflow-hidden bg-[#071D1D] py-20 text-center text-white sm:py-24">
        <Image
          src="/images/cta-refinery.jpg"
          alt="European industrial refinery at sunset"
          fill
          className="object-cover opacity-75 transition-transform duration-700 group-hover/cta:scale-105"
        />
        <div className="absolute inset-0 bg-[#051616]/65" />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Take the Next Step?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-teal-100/85 sm:text-base">
              Explore current opportunities and start your journey towards a
              rewarding industrial career in Europe.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/jobs"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#C3F53C] px-6 py-3.5 text-sm font-bold text-[#071D1D] shadow-lg shadow-[#C3F53C]/20 transition-all hover:bg-[#D4FA66]"
                >
                  Browse Jobs
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-[#071D1D]/70 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#C3F53C]/60 hover:bg-[#071D1D]"
                >
                  <Mail className="h-4 w-4 text-[#C3F53C]" />
                  Contact Our Team
                </Link>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
