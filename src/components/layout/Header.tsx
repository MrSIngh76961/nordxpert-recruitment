"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Menu,
  X,
  Briefcase,
  User,
  ArrowRight,
  Wrench,
  Cpu,
  Zap,
  Flame,
  Cog,
} from "lucide-react";

const CANDIDATE_DROPDOWN_ITEMS = [
  {
    label: "Candidate Login",
    href: "/candidate/login",
    desc: "Access your saved profile & status",
  },
  {
    label: "Create Account",
    href: "/candidate/register",
    desc: "Optional fast-track registration",
  },
  {
    label: "Candidate Dashboard",
    href: "/candidate/dashboard",
    desc: "Preview application tracking & CV hub",
  },
  {
    label: "FAQ",
    href: "/faq",
    desc: "Answers on applications & certifications",
  },
];

const JOB_DROPDOWN_ITEMS = [
  { label: "All Open Positions", href: "/jobs", icon: Briefcase },
  { label: "Welding", href: "/jobs?category=Welding", icon: Flame },
  { label: "CNC Operators", href: "/jobs?category=CNC+Operators", icon: Cpu },
  { label: "Pipefitters", href: "/jobs?category=Pipefitters", icon: Wrench },
  {
    label: "Electrical Technicians",
    href: "/jobs?category=Electrical+Technicians",
    icon: Zap,
  },
  {
    label: "Mechanical Workers",
    href: "/jobs?category=Mechanical+Workers",
    icon: Cog,
  },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"candidates" | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<
    "jobs" | "candidates" | null
  >(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-white/10 bg-[#061818]/95 shadow-lg shadow-black/20 backdrop-blur-md"
          : "border-b border-white/10 bg-[#071D1D]/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C3F53C] font-mono text-lg font-extrabold text-[#071D1D] shadow-sm transition-transform duration-200 group-hover:scale-105">
            N
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-white">
              Nordxpert
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-teal-200/70">
              Industrial Talent Partners
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "text-white"
                : "text-teal-100/75 hover:text-white"
            }`}
          >
            Home
            {pathname === "/" && (
              <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#C3F53C]" />
            )}
          </Link>

          <Link
            href="/jobs"
            className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/jobs")
                ? "text-white"
                : "text-teal-100/75 hover:text-white"
            }`}
          >
            Jobs
            {isActive("/jobs") && (
              <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#C3F53C]" />
            )}
          </Link>

          <Link
            href="/how-it-works"
            className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/how-it-works")
                ? "text-white"
                : "text-teal-100/75 hover:text-white"
            }`}
          >
            How It Works
            {isActive("/how-it-works") && (
              <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#C3F53C]" />
            )}
          </Link>

          {/* Candidates Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("candidates")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(
                  openDropdown === "candidates" ? null : "candidates"
                )
              }
              className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/candidate") || isActive("/faq")
                  ? "text-white"
                  : "text-teal-100/75 hover:text-white"
              }`}
            >
              For Candidates
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openDropdown === "candidates" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === "candidates" && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-72 pt-2"
                >
                  <div className="rounded-xl border border-teal-800/80 bg-[#0A2525] p-2 shadow-2xl shadow-black/40">
                    {CANDIDATE_DROPDOWN_ITEMS.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block rounded-lg p-2.5 transition-colors hover:bg-white/10"
                      >
                        <div className="text-sm font-semibold text-white">
                          {item.label}
                        </div>
                        <div className="text-xs text-teal-200/70">
                          {item.desc}
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/about"
            className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/about")
                ? "text-white"
                : "text-teal-100/75 hover:text-white"
            }`}
          >
            About
            {isActive("/about") && (
              <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#C3F53C]" />
            )}
          </Link>

          <Link
            href="/contact"
            className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/contact")
                ? "text-white"
                : "text-teal-100/75 hover:text-white"
            }`}
          >
            Contact
            {isActive("/contact") && (
              <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#C3F53C]" />
            )}
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/candidate/login"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/10"
          >
            <User className="h-4 w-4 text-teal-200" />
            Login
          </Link>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 rounded-lg bg-[#C3F53C] px-4 py-2 text-sm font-bold text-[#071D1D] shadow-sm transition-all hover:bg-[#D4FA66] active:scale-[0.98]"
          >
            Find a Job
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-[#061818] lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              <Link
                href="/"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === "jobs" ? null : "jobs")
                  }
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-white hover:bg-white/10"
                >
                  <span>Jobs &amp; Categories</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "jobs" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileAccordion === "jobs" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-4"
                    >
                      {JOB_DROPDOWN_ITEMS.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block rounded-lg px-3 py-2 text-sm text-teal-100/80 hover:bg-white/10 hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/how-it-works"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                How It Works
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "candidates" ? null : "candidates"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-white hover:bg-white/10"
                >
                  <span>For Candidates</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "candidates" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileAccordion === "candidates" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-4"
                    >
                      {CANDIDATE_DROPDOWN_ITEMS.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block rounded-lg px-3 py-2 text-sm text-teal-100/80 hover:bg-white/10 hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/about"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact
              </Link>

              <div className="grid grid-cols-2 gap-2.5 pt-3">
                <Link
                  href="/candidate/login"
                  className="flex items-center justify-center rounded-lg border border-white/20 px-3 py-2.5 text-sm font-semibold text-white"
                >
                  Login
                </Link>
                <Link
                  href="/jobs"
                  className="flex items-center justify-center rounded-lg bg-[#C3F53C] px-3 py-2.5 text-sm font-bold text-[#071D1D]"
                >
                  Find a Job
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
