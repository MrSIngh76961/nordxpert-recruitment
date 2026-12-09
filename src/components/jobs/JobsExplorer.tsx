"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  MapPin,
  Briefcase,
  SlidersHorizontal,
  X,
  ArrowRight,
  FileUp,
  Banknote,
  Clock,
  Star,
  ChevronDown,
  Hash,
  UserCheck,
  Layers,
  BarChart3,
} from "lucide-react";
import { JOBS, TRADE_CATEGORIES } from "@/data/jobs";
import { EmploymentType, ExperienceLevel, TradeCategory } from "@/types";

const PAGE_SIZE = 6;

const CATEGORY_IMAGE_MAP: Record<TradeCategory, string> = {
  Welding: "/images/cat-welding.jpg",
  "CNC Operators": "/images/cat-cnc.jpg",
  Pipefitters: "/images/cat-pipefitting.jpg",
  "Electrical Technicians": "/images/cat-electrical.jpg",
  "Mechanical Workers": "/images/cat-mechanical.jpg",
};

export function JobsExplorer() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "";

  const [keyword, setKeyword] = useState("");
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    TRADE_CATEGORIES.some((c) => c.name === initialCategory)
      ? [initialCategory]
      : []
  );
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedExperiences, setSelectedExperiences] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"newest" | "featured">("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [openGroups, setOpenGroups] = useState({
    trades: true,
    locations: true,
    types: true,
    experience: true,
  });

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat && TRADE_CATEGORIES.some((c) => c.name === cat)) {
      setSelectedCategories([cat]);
    }
  }, [searchParams]);

  const countries = useMemo(
    () => Array.from(new Set(JOBS.map((j) => j.country))).sort(),
    []
  );

  const employmentTypes: EmploymentType[] = [
    "Contract",
    "Permanent",
    "Project-Based",
    "Full-Time",
  ];

  const experienceLevels: ExperienceLevel[] = [
    "Entry Level (1-2 yrs)",
    "Mid Level (3-5 yrs)",
    "Senior (5+ yrs)",
  ];

  const toggleItem = (
    list: string[],
    setList: (v: string[]) => void,
    value: string
  ) => {
    setVisibleCount(PAGE_SIZE);
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const filteredJobs = useMemo(() => {
    const list = JOBS.filter((job) => {
      const q = keyword.trim().toLowerCase();
      const matchesKeyword =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.shortDescription.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.country.toLowerCase().includes(q) ||
        job.reference.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q);

      const matchesCountry =
        selectedCountries.length === 0 ||
        selectedCountries.includes(job.country);
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(job.category);
      const matchesType =
        selectedTypes.length === 0 ||
        selectedTypes.includes(job.employmentType);
      const matchesExperience =
        selectedExperiences.length === 0 ||
        selectedExperiences.includes(job.experienceLevel);

      return (
        matchesKeyword &&
        matchesCountry &&
        matchesCategory &&
        matchesType &&
        matchesExperience
      );
    });

    if (sortBy === "featured") {
      return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return [...list].sort((a, b) => b.postedDate.localeCompare(a.postedDate));
  }, [
    keyword,
    selectedCountries,
    selectedCategories,
    selectedTypes,
    selectedExperiences,
    sortBy,
  ]);

  const visibleJobs = filteredJobs.slice(0, visibleCount);
  const hasActiveFilters =
    keyword !== "" ||
    selectedCountries.length > 0 ||
    selectedCategories.length > 0 ||
    selectedTypes.length > 0 ||
    selectedExperiences.length > 0;

  const clearFilters = () => {
    setKeyword("");
    setSelectedCountries([]);
    setSelectedCategories([]);
    setSelectedTypes([]);
    setSelectedExperiences([]);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="bg-[#F4F6F5]">
      {/* 1. CINEMATIC HERO WITH INTEGRATED JOB SEARCH BAR */}
      <section className="relative overflow-hidden bg-[#071D1D] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-engineer.jpg"
            alt="European industrial engineer"
            fill
            priority
            className="object-cover object-right opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071D1D] via-[#071D1D]/90 to-[#071D1D]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D1D] via-transparent to-[#071D1D]/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 sm:pt-16 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C3F53C]">
                  EUROPEAN INDUSTRIAL CAREERS
                </span>
                <span className="h-px w-10 bg-[#C3F53C]/70" />
              </div>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Find Your Next{" "}
                <span className="text-[#C3F53C]">Opportunity</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-teal-100/80 sm:text-base">
                Explore verified openings across welding, CNC machining,
                pipefitting, electrical automation, and heavy mechanical work.
              </p>
            </div>

            {/* Dynamic Open Positions Counter Pill */}
            <motion.div
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-3.5 self-start rounded-2xl border border-white/15 bg-[#0B2626]/85 px-5 py-3.5 shadow-xl backdrop-blur-md md:self-auto"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C3F53C]/35 bg-[#071D1D] text-[#C3F53C]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-2xl font-extrabold leading-none text-white">
                  {filteredJobs.length}
                </div>
                <div className="mt-1 text-xs font-medium text-teal-100/75">
                  Open {filteredJobs.length === 1 ? "Position" : "Positions"}
                </div>
              </div>
            </motion.div>
          </div>

          {/* 2. INTEGRATED JOB SEARCH BAR */}
          <div className="mt-8 rounded-2xl border border-white/15 bg-[#0B2626]/90 p-3 shadow-2xl backdrop-blur-md">
            <div className="grid gap-2.5 lg:grid-cols-12">
              {/* Keyword */}
              <div className="relative lg:col-span-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C3F53C]" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Search title, skill, city, or reference..."
                  className="w-full rounded-xl border border-white/10 bg-[#071D1D] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-teal-100/50 outline-none transition-colors focus:border-[#C3F53C]/60"
                />
              </div>

              {/* Location quick select */}
              <div className="relative lg:col-span-2">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-200/70" />
                <select
                  aria-label="Quick filter by location"
                  value={
                    selectedCountries.length === 1 ? selectedCountries[0] : "All"
                  }
                  onChange={(e) => {
                    setVisibleCount(PAGE_SIZE);
                    setSelectedCountries(
                      e.target.value === "All" ? [] : [e.target.value]
                    );
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#071D1D] py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-[#C3F53C]/60"
                >
                  <option value="All">All Locations</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Trade quick select */}
              <div className="relative lg:col-span-2">
                <Layers className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-200/70" />
                <select
                  aria-label="Quick filter by trade"
                  value={
                    selectedCategories.length === 1
                      ? selectedCategories[0]
                      : "All"
                  }
                  onChange={(e) => {
                    setVisibleCount(PAGE_SIZE);
                    setSelectedCategories(
                      e.target.value === "All" ? [] : [e.target.value]
                    );
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#071D1D] py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-[#C3F53C]/60"
                >
                  <option value="All">All Trades</option>
                  {TRADE_CATEGORIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Job Type quick select */}
              <div className="relative lg:col-span-2">
                <Briefcase className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-200/70" />
                <select
                  aria-label="Quick filter by job type"
                  value={selectedTypes.length === 1 ? selectedTypes[0] : "All"}
                  onChange={(e) => {
                    setVisibleCount(PAGE_SIZE);
                    setSelectedTypes(
                      e.target.value === "All" ? [] : [e.target.value]
                    );
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#071D1D] py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-[#C3F53C]/60"
                >
                  <option value="All">All Job Types</option>
                  {employmentTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Experience quick select + Search button */}
              <div className="flex gap-2 lg:col-span-2">
                <div className="relative flex-1 lg:hidden">
                  <BarChart3 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-200/70" />
                  <select
                    aria-label="Quick filter by experience"
                    value={
                      selectedExperiences.length === 1
                        ? selectedExperiences[0]
                        : "All"
                    }
                    onChange={(e) => {
                      setVisibleCount(PAGE_SIZE);
                      setSelectedExperiences(
                        e.target.value === "All" ? [] : [e.target.value]
                      );
                    }}
                    className="w-full rounded-xl border border-white/10 bg-[#071D1D] py-2.5 pl-9 pr-3 text-sm text-white outline-none"
                  >
                    <option value="All">All Experience</option>
                    {experienceLevels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    const el = document.getElementById("job-listings-area");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C3F53C] px-4 py-2.5 text-sm font-bold text-[#071D1D] shadow-md transition-colors hover:bg-[#D4FA66]"
                >
                  Search Jobs
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT: LEFT SIDEBAR FILTERS + RIGHT HORIZONTAL JOB CARDS */}
      <section id="job-listings-area" className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mobile Filter Toggle */}
          <div className="mb-5 flex items-center justify-between lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#071D1D] shadow-xs"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#0C3B3B]" />
              {mobileFiltersOpen ? "Hide Filters" : "Filter Jobs"}
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-rose-600"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* 3. LEFT-SIDE ADVANCED FILTERS */}
            <aside
              className={`lg:col-span-3 ${
                mobileFiltersOpen ? "block" : "hidden lg:block"
              }`}
            >
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#071D1D]">
                    <SlidersHorizontal className="h-4 w-4 text-[#0C3B3B]" />
                    Filter Jobs
                  </div>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-xs font-semibold text-slate-500 transition-colors hover:text-rose-600"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {/* Popular Trades */}
                <div className="border-b border-slate-100 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenGroups((g) => ({ ...g, trades: !g.trades }))
                    }
                    className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-800"
                  >
                    Popular Trades
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openGroups.trades ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openGroups.trades && (
                    <div className="mt-3 space-y-2">
                      {TRADE_CATEGORIES.map((cat) => {
                        const count = JOBS.filter(
                          (j) => j.category === cat.name
                        ).length;
                        const checked = selectedCategories.includes(cat.name);
                        return (
                          <label
                            key={cat.name}
                            className="flex cursor-pointer items-center justify-between rounded-lg px-1.5 py-1 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  toggleItem(
                                    selectedCategories,
                                    setSelectedCategories,
                                    cat.name
                                  )
                                }
                                className="h-4 w-4 rounded border-slate-300 text-[#071D1D] focus:ring-[#071D1D]"
                              />
                              <span
                                className={
                                  checked ? "font-semibold text-[#071D1D]" : ""
                                }
                              >
                                {cat.name}
                              </span>
                            </span>
                            <span className="font-mono text-xs text-slate-400">
                              ({count})
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Locations */}
                <div className="border-b border-slate-100 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenGroups((g) => ({ ...g, locations: !g.locations }))
                    }
                    className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-800"
                  >
                    Locations
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openGroups.locations ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openGroups.locations && (
                    <div className="mt-3 space-y-2">
                      {countries.map((country) => {
                        const count = JOBS.filter(
                          (j) => j.country === country
                        ).length;
                        const checked = selectedCountries.includes(country);
                        return (
                          <label
                            key={country}
                            className="flex cursor-pointer items-center justify-between rounded-lg px-1.5 py-1 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  toggleItem(
                                    selectedCountries,
                                    setSelectedCountries,
                                    country
                                  )
                                }
                                className="h-4 w-4 rounded border-slate-300 text-[#071D1D]"
                              />
                              <span
                                className={
                                  checked ? "font-semibold text-[#071D1D]" : ""
                                }
                              >
                                {country}
                              </span>
                            </span>
                            <span className="font-mono text-xs text-slate-400">
                              ({count})
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Job Type */}
                <div className="border-b border-slate-100 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenGroups((g) => ({ ...g, types: !g.types }))
                    }
                    className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-800"
                  >
                    Job Type
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openGroups.types ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openGroups.types && (
                    <div className="mt-3 space-y-2">
                      {employmentTypes.map((type) => {
                        const count = JOBS.filter(
                          (j) => j.employmentType === type
                        ).length;
                        const checked = selectedTypes.includes(type);
                        return (
                          <label
                            key={type}
                            className="flex cursor-pointer items-center justify-between rounded-lg px-1.5 py-1 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  toggleItem(
                                    selectedTypes,
                                    setSelectedTypes,
                                    type
                                  )
                                }
                                className="h-4 w-4 rounded border-slate-300 text-[#071D1D]"
                              />
                              <span
                                className={
                                  checked ? "font-semibold text-[#071D1D]" : ""
                                }
                              >
                                {type}
                              </span>
                            </span>
                            <span className="font-mono text-xs text-slate-400">
                              ({count})
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Experience Level */}
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenGroups((g) => ({
                        ...g,
                        experience: !g.experience,
                      }))
                    }
                    className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-800"
                  >
                    Experience Level
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openGroups.experience ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openGroups.experience && (
                    <div className="mt-3 space-y-2">
                      {experienceLevels.map((lvl) => {
                        const count = JOBS.filter(
                          (j) => j.experienceLevel === lvl
                        ).length;
                        const checked = selectedExperiences.includes(lvl);
                        return (
                          <label
                            key={lvl}
                            className="flex cursor-pointer items-center justify-between rounded-lg px-1.5 py-1 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  toggleItem(
                                    selectedExperiences,
                                    setSelectedExperiences,
                                    lvl
                                  )
                                }
                                className="h-4 w-4 rounded border-slate-300 text-[#071D1D]"
                              />
                              <span
                                className={
                                  checked ? "font-semibold text-[#071D1D]" : ""
                                }
                              >
                                {lvl}
                              </span>
                            </span>
                            <span className="font-mono text-xs text-slate-400">
                              ({count})
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </aside>

            {/* 4. RIGHT-SIDE HORIZONTAL JOB CARDS */}
            <div className="lg:col-span-9">
              {/* Listing Bar */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm font-bold text-[#071D1D]">
                  {filteredJobs.length} Open{" "}
                  {filteredJobs.length === 1 ? "Position" : "Positions"}
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-medium text-slate-500">Sort by:</span>
                  <select
                    aria-label="Sort jobs"
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as "newest" | "featured")
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-[#071D1D] outline-none"
                  >
                    <option value="newest">Newest First</option>
                    <option value="featured">Featured First</option>
                  </select>
                </div>
              </div>

              {filteredJobs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <Search className="h-6 w-6" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[#071D1D]">
                    No jobs found
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    We couldn&apos;t find any active vacancies matching your
                    current filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#071D1D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D3333]"
                  >
                    <X className="h-4 w-4 text-[#C3F53C]" />
                    Clear filters
                  </button>
                </div>
              ) : (
                <>
                  <AnimatePresence mode="popLayout">
                    <div className="space-y-4">
                      {visibleJobs.map((job) => (
                        <motion.article
                          key={job.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                          className="group flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all duration-200 hover:border-[#071D1D]/30 hover:shadow-lg hover:shadow-[#071D1D]/5 md:flex-row md:items-center"
                        >
                          {/* Left Thumbnail + Main Job Info */}
                          <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center">
                            <Link
                              href={`/jobs/${job.slug}`}
                              className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl bg-[#071D1D] sm:h-28 sm:w-36"
                            >
                              <Image
                                src={CATEGORY_IMAGE_MAP[job.category]}
                                alt={job.category}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#071D1D]/60 via-transparent to-transparent" />
                            </Link>

                            <div className="min-w-0 flex-1">
                              {/* 5. Featured / Open Indicators */}
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-[#071D1D]">
                                  {job.category}
                                </span>
                                {job.featured ? (
                                  <span className="inline-flex items-center gap-1 rounded-md bg-[#C3F53C] px-2.5 py-0.5 text-[11px] font-bold text-[#071D1D]">
                                    <Star className="h-3 w-3 fill-current" />
                                    Featured
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    Open
                                  </span>
                                )}
                              </div>

                              <Link href={`/jobs/${job.slug}`}>
                                <h2 className="mt-2 text-lg font-bold text-[#071D1D] transition-colors group-hover:text-[#0E4D4D]">
                                  {job.title}
                                </h2>
                              </Link>

                              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600">
                                <span className="inline-flex items-center gap-1">
                                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                  {job.location}, {job.country}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                                  {job.employmentType}
                                </span>
                                {job.salaryRange && (
                                  <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700">
                                    <Banknote className="h-3.5 w-3.5 text-emerald-600" />
                                    {job.salaryRange}
                                  </span>
                                )}
                              </div>

                              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                                {job.shortDescription}
                              </p>
                            </div>
                          </div>

                          {/* Right Experience, Ref & Actions */}
                          <div className="flex shrink-0 flex-row items-center justify-between gap-4 border-t border-slate-100 pt-3 md:w-52 md:flex-col md:items-end md:border-l md:border-t-0 md:pl-5 md:pt-0">
                            <div className="space-y-1 text-left md:text-right">
                              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                                <UserCheck className="h-3.5 w-3.5 text-[#0C3B3B]" />
                                {job.experienceLevel}
                              </div>
                              <div className="flex items-center gap-1 font-mono text-[11px] text-slate-400 md:justify-end">
                                <Hash className="h-3 w-3" />
                                Ref: {job.reference}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Link
                                href={`/jobs/${job.slug}`}
                                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#071D1D] transition-colors hover:border-[#071D1D] hover:bg-slate-50"
                              >
                                View Details
                              </Link>
                              <Link
                                href={`/jobs/${job.slug}/apply`}
                                className="group/btn inline-flex items-center gap-1.5 rounded-xl bg-[#C3F53C] px-4 py-2 text-xs font-bold text-[#071D1D] shadow-xs transition-all hover:bg-[#D4FA66]"
                              >
                                Apply
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                              </Link>
                            </div>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </AnimatePresence>

                  {/* Load More */}
                  {visibleCount < filteredJobs.length && (
                    <div className="mt-8 text-center">
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          setVisibleCount((prev) => prev + PAGE_SIZE)
                        }
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#071D1D] shadow-xs transition-colors hover:border-[#071D1D] hover:bg-slate-50"
                      >
                        <ChevronDown className="h-4 w-4" />
                        Load More Positions (
                        {filteredJobs.length - visibleCount} remaining)
                      </motion.button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* 6. PREMIUM CV SUBMISSION BANNER */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            className="group relative mt-14 overflow-hidden rounded-3xl bg-[#071D1D] text-white shadow-xl"
          >
            <div className="grid items-center md:grid-cols-12">
              <div className="relative h-44 w-full overflow-hidden md:col-span-4 md:h-full">
                <Image
                  src="/images/collage-worker.jpg"
                  alt="Industrial safety gear and worker"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#071D1D]/40 to-[#071D1D]" />
              </div>

              <div className="flex flex-col items-start justify-between gap-6 p-7 sm:p-9 md:col-span-8 md:flex-row md:items-center">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-white">
                    Can&apos;t find the right role?
                  </h2>
                  <p className="mt-1.5 text-sm text-teal-100/80">
                    Submit your CV for future opportunities across our European
                    industrial partner network.
                  </p>
                </div>

                <Link
                  href="/candidate/register"
                  className="group/btn inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C3F53C] px-6 py-3.5 text-sm font-bold text-[#071D1D] shadow-md transition-all hover:bg-[#D4FA66]"
                >
                  <FileUp className="h-4 w-4" />
                  Submit Your CV
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
