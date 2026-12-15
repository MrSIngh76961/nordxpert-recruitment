import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  HelpCircle,
  ArrowRight,
  Clock,
} from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/MotionWrapper";

export const metadata: Metadata = {
  title: "Contact Recruitment Team",
  description:
    "Get in touch with Nordxpert's industrial recruitment team for questions about vacancies, certifications, or candidate support.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#051616]">
      {/* 1. CINEMATIC HERO WITH HD INDUSTRIAL BACKGROUND */}
      <section className="relative overflow-hidden bg-[#071D1D] py-16 text-white sm:py-22">
        <div className="absolute inset-0">
          <Image
            src="/images/about-hero-team.jpg"
            alt="Nordxpert European industrial recruitment team"
            fill
            priority
            className="object-cover object-right opacity-65"
          />
          <div className="bg-industrial-grid absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071D1D] via-[#071D1D]/90 to-[#071D1D]/45" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C3F53C]">
                  GET IN TOUCH
                </span>
                <span className="h-px w-10 bg-[#C3F53C]/70" />
              </div>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Contact Our{" "}
                <span className="text-[#C3F53C]">Recruitment Team</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-teal-100/85 sm:text-base">
                Have a question about an open position, required certifications,
                or an existing application? Reach out directly to our European
                candidate desk.
              </p>
            </div>

            <div className="inline-flex items-center gap-3 self-start rounded-2xl border border-white/15 bg-[#0B2626]/85 px-5 py-3.5 backdrop-blur-md md:self-auto">
              <Clock className="h-5 w-5 text-[#C3F53C]" />
              <div>
                <div className="text-xs font-bold text-white">
                  Mon – Fri · 08:30 – 17:30 CET
                </div>
                <div className="text-[11px] text-teal-100/70">
                  Avg. reply within 1 business day
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTACT CONTENT (DARK-TEAL GLASS CARDS + GLOWING BORDERS) */}
      <section className="relative overflow-hidden py-14 sm:py-18">
        <div className="pointer-events-none absolute inset-0">
          <div className="bg-industrial-grid absolute inset-0 opacity-50" />
          <div className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[#C3F53C]/10 blur-[140px]" />
          <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[140px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Contact Details & FAQ Card */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#0B2626]/90 p-6 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#C3F53C]/45 hover:shadow-[0_0_32px_rgba(195,245,60,0.14)] sm:p-7">
                  <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#C3F53C]/70 to-transparent" />

                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-extrabold text-white">
                      Recruitment Team Contact Details
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C3F53C]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#C3F53C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C3F53C]" />
                      Active Desk
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-teal-100/70">
                    Direct channels for candidates and European industrial
                    partners.
                  </p>

                  <div className="mt-6 space-y-3.5">
                    <div className="group/row flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#071D1D] p-3.5 transition-all duration-200 hover:border-[#C3F53C]/45 hover:shadow-[0_0_18px_rgba(195,245,60,0.14)]">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C3F53C]/35 bg-[#0B2626] text-[#C3F53C] transition-all duration-300 group-hover/row:scale-105 group-hover/row:bg-[#C3F53C] group-hover/row:text-[#071D1D]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-teal-200/65">
                          Recruitment Email
                        </div>
                        <a
                          href="mailto:recruitment@nordxpert.eu"
                          className="text-sm font-bold text-white transition-colors hover:text-[#C3F53C]"
                        >
                          recruitment@nordxpert.eu
                        </a>
                      </div>
                    </div>

                    <div className="group/row flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#071D1D] p-3.5 transition-all duration-200 hover:border-[#C3F53C]/45 hover:shadow-[0_0_18px_rgba(195,245,60,0.14)]">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C3F53C]/35 bg-[#0B2626] text-[#C3F53C] transition-all duration-300 group-hover/row:scale-105 group-hover/row:bg-[#C3F53C] group-hover/row:text-[#071D1D]">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-teal-200/65">
                          Candidate Desk Phone
                        </div>
                        <p className="text-sm font-bold text-white">
                          +31 (0) 10 808 0420
                        </p>
                      </div>
                    </div>

                    <div className="group/row flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#071D1D] p-3.5 transition-all duration-200 hover:border-[#C3F53C]/45 hover:shadow-[0_0_18px_rgba(195,245,60,0.14)]">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C3F53C]/35 bg-[#0B2626] text-[#C3F53C] transition-all duration-300 group-hover/row:scale-105 group-hover/row:bg-[#C3F53C] group-hover/row:text-[#071D1D]">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-teal-200/65">
                          European Coordination Office
                        </div>
                        <p className="text-sm font-semibold text-white">
                          Rotterdam / European Operations Hub
                          <span className="mt-0.5 block text-xs font-normal text-teal-100/60">
                            (Full registered office address configurable via
                            CMS)
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* FAQ CTA Card */}
              <Reveal delay={0.08}>
                <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#071D1D] p-7 text-white shadow-xl transition-all duration-300 hover:border-[#C3F53C]/45">
                  <Image
                    src="/images/cta-refinery.jpg"
                    alt=""
                    fill
                    className="object-cover opacity-25 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="relative">
                    <div className="flex items-center gap-2 text-[#C3F53C]">
                      <HelpCircle className="h-5 w-5" />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        Quick Answers
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold">
                      Looking for fast answers?
                    </h3>
                    <p className="mt-1.5 text-sm text-teal-100/80">
                      Check our FAQ for details on CV updates, guest
                      applications, and accommodation.
                    </p>
                    <Link
                      href="/faq"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#C3F53C] px-4 py-2.5 text-xs font-bold text-[#071D1D] shadow-[0_0_18px_rgba(195,245,60,0.3)] transition-all hover:bg-[#D4FA66]"
                    >
                      Visit FAQ Page
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Contact Form Card */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0B2626]/90 p-6 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#C3F53C]/40 sm:p-8">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#C3F53C] to-transparent" />

                <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                  Send Us a Message
                </h2>
                <p className="mt-1 text-sm text-teal-100/75">
                  Complete the form below and a specialized Nordxpert recruiter
                  will respond shortly.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
