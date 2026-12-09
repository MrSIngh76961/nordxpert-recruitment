import Link from "next/link";
import { Mail, ShieldCheck, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#051616] text-teal-100/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* 5-Column Structure */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C3F53C] font-mono text-lg font-extrabold text-[#071D1D]">
                N
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-wider text-white">
                  NORDXPERT
                </span>
                <span className="mt-1 text-[10px] font-semibold tracking-[0.14em] text-teal-200/70">
                  INDUSTRIAL TALENT PARTNERS
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-teal-100/65">
              Connecting skilled professionals with meaningful industrial
              opportunities across Europe.
            </p>
          </div>

          {/* Column 2: For Candidates */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              For Candidates
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/jobs"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/candidate/login"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Candidate Login
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Job Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Job Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/jobs?category=Welding"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Welding
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs?category=CNC+Operators"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  CNC Machining
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs?category=Pipefitters"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Pipefitting
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs?category=Electrical+Technicians"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Electrical
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  About Nordxpert
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Recruitment Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-teal-100/70 transition-colors hover:text-[#C3F53C]"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Stay Connected & Bottom Bar */}
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-white">
              Stay connected with Nordxpert.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-teal-100/70">
              <a
                href="mailto:recruitment@nordxpert.eu"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C3F53C]"
              >
                <Mail className="h-4 w-4" />
                recruitment@nordxpert.eu
              </a>
              <span className="text-teal-700">·</span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C3F53C]"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <span className="text-teal-700">·</span>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C3F53C]"
              >
                Facebook
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-1.5 text-xs text-teal-100/65 md:items-end">
            <p>© 2026 Nordxpert. All rights reserved.</p>
            <p className="inline-flex items-center gap-1.5 text-teal-100/90">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C3F53C]" />
              Privacy-first recruitment.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
