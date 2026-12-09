"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  GitBranch,
  Sparkles,
  CheckSquare,
  Radio,
  ShieldCheck,
  BarChart3,
  Settings,
  ExternalLink,
  Search,
  Bell,
  Plus,
  X,
  Menu,
  ArrowRight,
  Copy,
} from "lucide-react";
import { ADMIN_CANDIDATES, ADMIN_VACANCIES } from "@/data/admin";
import {
  ApprovalsView,
  ChannelsConsentReportsSettingsView,
  PipelineView,
  ScreeningView,
} from "@/components/admin/AdminSubViews";

type AdminPageId =
  | "overview"
  | "jobs"
  | "candidates"
  | "pipeline"
  | "screening"
  | "approvals"
  | "channels"
  | "consent"
  | "reports"
  | "settings";

const NAV_GROUPS: {
  group: string;
  items: {
    id: AdminPageId;
    label: string;
    icon: typeof LayoutDashboard;
    count?: string;
  }[];
}[] = [
  {
    group: "Workspace",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "jobs", label: "Jobs & vacancies", icon: Briefcase, count: "08" },
      {
        id: "candidates",
        label: "Candidate database",
        icon: Users,
        count: "1.2k",
      },
      { id: "pipeline", label: "Applications pipeline", icon: GitBranch },
      { id: "screening", label: "AI screening", icon: Sparkles, count: "12" },
      {
        id: "approvals",
        label: "Review & submissions",
        icon: CheckSquare,
        count: "04",
      },
    ],
  },
  {
    group: "Channels & governance",
    items: [
      { id: "channels", label: "Messages & channels", icon: Radio },
      { id: "consent", label: "GDPR & consent", icon: ShieldCheck },
      { id: "reports", label: "Reports & activity", icon: BarChart3 },
    ],
  },
  {
    group: "Configuration",
    items: [{ id: "settings", label: "Integrations & settings", icon: Settings }],
  },
];

const CARD_DARK =
  "rounded-2xl border border-white/10 bg-[#0B2626]/90 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#C3F53C]/45 hover:shadow-[0_0_32px_rgba(195,245,60,0.14)]";

const LIME_BTN =
  "inline-flex items-center gap-1.5 rounded-xl bg-[#C3F53C] px-4 py-2.5 text-xs font-bold text-[#071D1D] shadow-[0_0_20px_rgba(195,245,60,0.35)] transition-all hover:bg-[#D4FA66] hover:shadow-[0_0_28px_rgba(195,245,60,0.55)]";

const GHOST_BTN =
  "inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#071D1D] px-4 py-2.5 text-xs font-bold text-teal-100 transition-all hover:border-[#C3F53C]/50 hover:text-[#C3F53C] hover:shadow-[0_0_18px_rgba(195,245,60,0.18)]";

export function AdminWorkspace() {
  const [activePage, setActivePage] = useState<AdminPageId>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [candidateSearch, setCandidateSearch] = useState("");
  const [skillFilter, setSkillFilter] = useState("");
  const [modal, setModal] = useState<"job" | "candidate" | "question" | null>(
    null
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const filteredCandidates = useMemo(() => {
    return ADMIN_CANDIDATES.filter((c) => {
      const q = candidateSearch.trim().toLowerCase();
      const matchesQ =
        !q || `${c.name} ${c.skill} ${c.location}`.toLowerCase().includes(q);
      const matchesSkill = !skillFilter || c.skill.includes(skillFilter);
      return matchesQ && matchesSkill;
    });
  }, [candidateSearch, skillFilter]);

  const activeLabel =
    NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === activePage)
      ?.label ?? "Overview";

  const renderSidebar = () => (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 px-4 pb-6 pt-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C3F53C] font-mono text-lg font-black text-[#071D1D] shadow-[0_0_22px_rgba(195,245,60,0.4)]">
            N
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-wide text-white">
              NORDXPERT
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-200/70">
              Talent Operations
            </div>
          </div>
        </div>

        <div className="space-y-4 px-2.5">
          {NAV_GROUPS.map((grp) => (
            <div key={grp.group}>
              <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-200/50">
                {grp.group}
              </div>
              <div className="space-y-1">
                {grp.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActivePage(item.id);
                        setMobileOpen(false);
                      }}
                      className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-[#C3F53C] text-[#071D1D] shadow-[0_0_24px_rgba(195,245,60,0.3)]"
                          : "text-teal-100/75 hover:translate-x-1 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 ${
                            isActive
                              ? "text-[#071D1D]"
                              : "text-[#C3F53C]/80 group-hover:text-[#C3F53C]"
                          }`}
                        />
                        {item.label}
                      </span>
                      {item.count && (
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                            isActive
                              ? "bg-[#071D1D] text-[#C3F53C]"
                              : "bg-white/10 text-teal-100"
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="px-1 pt-1">
            <Link
              href="/jobs"
              className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-semibold text-teal-100 transition-all hover:border-[#C3F53C]/50 hover:text-[#C3F53C] hover:shadow-[0_0_16px_rgba(195,245,60,0.18)]"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="h-4 w-4 text-[#C3F53C]" />
                Public Careers Page
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-white/10 px-4 pt-4">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C3F53C] font-mono text-xs font-extrabold text-[#071D1D] shadow-[0_0_15px_rgba(195,245,60,0.35)]">
            AS
          </div>
          <div className="min-w-0">
            <div className="truncate text-xs font-bold text-white">
              Amarjit Singh
            </div>
            <div className="text-[10px] text-teal-200/70">
              Recruitment Admin
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen bg-[#051616] text-white">
      {/* Ambient Grid & Radial Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-industrial-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#C3F53C]/10 blur-[140px]" />
        <div className="absolute bottom-0 left-64 h-96 w-96 rounded-full bg-emerald-500/10 blur-[140px]" />
      </div>

      {/* Sticky Desktop Sidebar */}
      <aside className="relative z-20 hidden w-64 shrink-0 border-r border-white/10 bg-[#071D1D]/95 py-5 backdrop-blur-md lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto">
        {renderSidebar()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 bg-[#071D1D] py-5 shadow-2xl">
            <div className="mb-2 flex justify-end px-4">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-white/15 p-1.5 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderSidebar()}
          </div>
          <div
            className="flex-1 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* Sticky Dark Teal Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-[#071D1D]/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-white/15 p-2 text-white lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="text-xs text-teal-200/70">
              Workspace <span className="mx-1.5 text-white/30">/</span>
              <strong className="text-[#C3F53C]">{activeLabel}</strong>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#C3F53C]" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setCandidateSearch(globalSearch);
                    setActivePage("candidates");
                  }
                }}
                placeholder="Search candidates, jobs..."
                className="w-56 rounded-xl border border-white/15 bg-[#051616] py-2 pl-9 pr-3 text-xs text-white placeholder:text-teal-200/50 outline-none focus:border-[#C3F53C]/60"
              />
            </div>

            <button
              type="button"
              onClick={() => notify("You are all caught up.")}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0B2626] text-teal-100 transition-all hover:-translate-y-0.5 hover:border-[#C3F53C]/60 hover:text-[#C3F53C] hover:shadow-[0_0_15px_rgba(195,245,60,0.25)]"
            >
              <Bell className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActivePage("settings")}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0B2626] text-teal-100 transition-all hover:-translate-y-0.5 hover:border-[#C3F53C]/60 hover:text-[#C3F53C] hover:shadow-[0_0_15px_rgba(195,245,60,0.25)]"
            >
              <Settings className="h-4 w-4" />
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C3F53C] font-mono text-xs font-extrabold text-[#071D1D] shadow-[0_0_16px_rgba(195,245,60,0.35)]">
              AS
            </div>
          </div>
        </header>

        {/* Active View Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {activePage === "overview" && (
                <div className="space-y-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
                        Recruitment command centre
                      </span>
                      <h1 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                        Good morning, Amarjit.
                      </h1>
                      <p className="mt-1 text-xs text-teal-100/70">
                        Here is what is happening across your recruitment
                        workflow today.
                      </p>
                    </div>
                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActivePage("reports")}
                        className={GHOST_BTN}
                      >
                        View Activity
                      </button>
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setModal("job")}
                        className={LIME_BTN}
                      >
                        <Plus className="h-4 w-4" />
                        Create Vacancy
                      </motion.button>
                    </div>
                  </div>

                  {/* Glowing KPI Stats */}
                  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {[
                      {
                        label: "Total candidates",
                        val: "1,248",
                        sub: "↑ 8.4% vs last month",
                        icon: Users,
                      },
                      {
                        label: "Active vacancies",
                        val: "08",
                        sub: "3 urgently hiring",
                        icon: Briefcase,
                      },
                      {
                        label: "Awaiting candidate reply",
                        val: "12",
                        sub: "4 reminders due today",
                        icon: Sparkles,
                      },
                      {
                        label: "Ready for review",
                        val: "04",
                        sub: "3 have confirmed interest",
                        icon: CheckSquare,
                      },
                    ].map((kpi) => {
                      const Icon = kpi.icon;
                      return (
                        <motion.div
                          key={kpi.label}
                          whileHover={{ y: -4 }}
                          className={`${CARD_DARK} group p-5`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-teal-100/70">
                              {kpi.label}
                            </span>
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C3F53C]/35 bg-[#071D1D] text-[#C3F53C] shadow-[0_0_15px_rgba(195,245,60,0.2)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C3F53C] group-hover:text-[#071D1D]">
                              <Icon className="h-4 w-4" />
                            </div>
                          </div>
                          <div className="mt-2 font-mono text-2xl font-extrabold text-white sm:text-3xl">
                            {kpi.val}
                          </div>
                          <div className="mt-1 text-[11px] font-medium text-[#C3F53C]">
                            {kpi.sub}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Pipeline + Priority Job Order */}
                  <div className="grid gap-5 lg:grid-cols-12">
                    <div className={`${CARD_DARK} p-5 lg:col-span-7`}>
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <h3 className="text-sm font-bold text-white">
                          Candidate Pipeline
                        </h3>
                        <button
                          type="button"
                          onClick={() => setActivePage("pipeline")}
                          className="text-xs font-bold text-[#C3F53C] hover:underline"
                        >
                          Open pipeline →
                        </button>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                        {[
                          ["38", "New applicants", "85%"],
                          ["26", "AI matched", "65%"],
                          ["12", "Contacted", "42%"],
                          ["07", "Interested", "28%"],
                          ["04", "Approved", "16%"],
                        ].map(([n, l, w]) => (
                          <motion.div
                            key={l}
                            whileHover={{ y: -3 }}
                            className="rounded-xl border border-white/10 bg-[#071D1D] p-3 transition-all hover:border-[#C3F53C]/60 hover:shadow-[0_0_18px_rgba(195,245,60,0.18)]"
                          >
                            <div className="font-mono text-xl font-extrabold text-white">
                              {n}
                            </div>
                            <div className="text-[11px] text-teal-100/65">
                              {l}
                            </div>
                            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-[#C3F53C] shadow-[0_0_10px_#C3F53C]"
                                style={{ width: w }}
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className={`${CARD_DARK} p-5 lg:col-span-5`}>
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <h3 className="text-sm font-bold text-white">
                          Priority Job Order
                        </h3>
                        <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                          Urgent
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-3.5">
                        <div className="relative h-18 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#071D1D]">
                          <Image
                            src="/images/cat-welding.jpg"
                            alt="TIG Welders"
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">
                            TIG Welders · 2 positions
                          </div>
                          <div className="text-xs text-teal-100/65">
                            Industrial project · Germany
                          </div>
                          <span className="mt-1.5 inline-block rounded-full bg-[#C3F53C]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#C3F53C]">
                            12 potential matches
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActivePage("jobs")}
                        className={`${LIME_BTN} mt-4 w-full justify-center`}
                      >
                        View Job Details
                      </button>
                    </div>
                  </div>

                  {/* Recent Candidates Table */}
                  <div className={CARD_DARK}>
                    <div className="flex items-center justify-between border-b border-white/10 p-5">
                      <h3 className="text-sm font-bold text-white">
                        Recently Updated Candidates
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActivePage("candidates")}
                        className="text-xs font-bold text-[#C3F53C] hover:underline"
                      >
                        View all candidates →
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#071D1D] text-[10px] uppercase tracking-wider text-teal-200/70">
                          <tr>
                            <th className="px-5 py-3">Candidate</th>
                            <th className="px-5 py-3">Primary Skill</th>
                            <th className="px-5 py-3">Availability</th>
                            <th className="px-5 py-3">Match</th>
                            <th className="px-5 py-3">Status</th>
                            <th className="px-5 py-3"></th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {ADMIN_CANDIDATES.slice(0, 4).map((c) => (
                            <tr key={c.id} className="hover:bg-white/5">
                              <td className="px-5 py-3.5">
                                <div className="flex items-center gap-2.5">
                                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C3F53C]/40 bg-[#071D1D] font-mono text-[11px] font-bold text-[#C3F53C]">
                                    {c.initials}
                                  </div>
                                  <span className="font-bold text-white">
                                    {c.name}
                                  </span>
                                </div>
                              </td>
                              <td className="px-5 py-3.5 text-teal-100/75">
                                {c.skill}
                              </td>
                              <td className="px-5 py-3.5 text-teal-100/75">
                                {c.availability}
                              </td>
                              <td className="px-5 py-3.5 font-mono font-bold text-[#C3F53C]">
                                {c.match}%
                              </td>
                              <td className="px-5 py-3.5">
                                <span className="rounded-full bg-[#C3F53C]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#C3F53C]">
                                  {c.status}
                                </span>
                              </td>
                              <td className="px-5 py-3.5 text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    notify(`Opened ${c.name} profile preview.`)
                                  }
                                  className="rounded-lg border border-white/15 bg-[#071D1D] px-3 py-1 text-[11px] font-bold text-white hover:border-[#C3F53C] hover:text-[#C3F53C]"
                                >
                                  View
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activePage === "jobs" && (
                <div className="space-y-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
                        Vacancy management
                      </span>
                      <h1 className="mt-1 text-2xl font-extrabold text-white">
                        Jobs &amp; Vacancies
                      </h1>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModal("job")}
                      className={LIME_BTN}
                    >
                      <Plus className="h-4 w-4" /> Create Vacancy
                    </button>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#071D1D] p-7 text-white shadow-xl">
                    <Image
                      src="/images/cta-refinery.jpg"
                      alt=""
                      fill
                      className="object-cover opacity-35"
                    />
                    <div className="relative">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#C3F53C]">
                        Priority recruitment · Germany
                      </span>
                      <h2 className="mt-2 text-2xl font-extrabold">
                        TIG Welders — 2 Open Positions
                      </h2>
                      <p className="mt-1 text-xs text-teal-100/80">
                        Industrial fabrication project · Immediate shortlist
                        requested
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActivePage("pipeline")}
                          className={LIME_BTN}
                        >
                          Manage This Vacancy
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            notify("Public job link copied to clipboard.")
                          }
                          className={GHOST_BTN}
                        >
                          <Copy className="h-3.5 w-3.5" /> Copy Public Link
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className={CARD_DARK}>
                    <div className="flex items-center justify-between border-b border-white/10 p-5">
                      <h3 className="text-sm font-bold text-white">
                        All Vacancies
                      </h3>
                      <span className="rounded-full bg-[#C3F53C]/20 px-3 py-0.5 text-xs font-bold text-[#C3F53C]">
                        Live ATS Sync
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#071D1D] text-[10px] uppercase tracking-wider text-teal-200/70">
                          <tr>
                            <th className="px-5 py-3">Job Title</th>
                            <th className="px-5 py-3">Location</th>
                            <th className="px-5 py-3">Positions</th>
                            <th className="px-5 py-3">Applicants</th>
                            <th className="px-5 py-3">Status</th>
                            <th className="px-5 py-3">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {ADMIN_VACANCIES.map((v) => (
                            <tr key={v.id} className="hover:bg-white/5">
                              <td className="px-5 py-3.5">
                                <div className="font-bold text-white">
                                  {v.title}
                                </div>
                                <div className="text-[11px] text-teal-100/65">
                                  {v.sector}
                                </div>
                              </td>
                              <td className="px-5 py-3.5 text-teal-100/80">
                                {v.location}
                              </td>
                              <td className="px-5 py-3.5 font-mono text-white">
                                {v.positions}
                              </td>
                              <td className="px-5 py-3.5 font-mono text-[#C3F53C]">
                                {v.applicants}
                              </td>
                              <td className="px-5 py-3.5">
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                    v.status === "Published"
                                      ? "bg-[#C3F53C]/20 text-[#C3F53C]"
                                      : "bg-amber-500/20 text-amber-300"
                                  }`}
                                >
                                  {v.status}
                                </span>
                              </td>
                              <td className="px-5 py-3.5">
                                <button
                                  type="button"
                                  onClick={() => setActivePage("pipeline")}
                                  className="rounded-lg border border-white/15 bg-[#071D1D] px-3 py-1 text-[11px] font-bold text-white hover:border-[#C3F53C] hover:text-[#C3F53C]"
                                >
                                  Open
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activePage === "candidates" && (
                <div className="space-y-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
                        Talent pool · 1,248 records
                      </span>
                      <h1 className="mt-1 text-2xl font-extrabold text-white">
                        Candidate Database
                      </h1>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          notify("Google Sheets import preview opened.")
                        }
                        className={GHOST_BTN}
                      >
                        ⇧ Import Google Sheets
                      </button>
                      <button
                        type="button"
                        onClick={() => setModal("candidate")}
                        className={LIME_BTN}
                      >
                        <Plus className="h-4 w-4" /> Add Candidate
                      </button>
                    </div>
                  </div>

                  <div className={`${CARD_DARK} p-5`}>
                    <div className="mb-4 flex flex-wrap gap-2.5">
                      <input
                        type="text"
                        value={candidateSearch}
                        onChange={(e) => setCandidateSearch(e.target.value)}
                        placeholder="Search name, skill, location..."
                        className="min-w-[220px] flex-1 rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2 text-xs text-white placeholder:text-teal-200/50 outline-none focus:border-[#C3F53C]"
                      />
                      <select
                        value={skillFilter}
                        onChange={(e) => setSkillFilter(e.target.value)}
                        className="rounded-xl border border-white/15 bg-[#071D1D] px-3 py-2 text-xs text-white outline-none"
                      >
                        <option value="">All skills</option>
                        <option value="TIG Welder">TIG Welder</option>
                        <option value="CNC Operator">CNC Operator</option>
                        <option value="Pipefitter">Pipefitter</option>
                      </select>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#071D1D] text-[10px] uppercase tracking-wider text-teal-200/70">
                          <tr>
                            <th className="px-4 py-3">Candidate</th>
                            <th className="px-4 py-3">Skill / Experience</th>
                            <th className="px-4 py-3">Location</th>
                            <th className="px-4 py-3">Availability</th>
                            <th className="px-4 py-3">Match</th>
                            <th className="px-4 py-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {filteredCandidates.map((c) => (
                            <tr key={c.id} className="hover:bg-white/5">
                              <td className="px-4 py-3 font-bold text-white">
                                {c.name}
                              </td>
                              <td className="px-4 py-3 text-teal-100/75">
                                {c.skill}
                              </td>
                              <td className="px-4 py-3 text-teal-100/75">
                                {c.location}
                              </td>
                              <td className="px-4 py-3 text-teal-100/75">
                                {c.availability}
                              </td>
                              <td className="px-4 py-3 font-mono font-bold text-[#C3F53C]">
                                {c.match}%
                              </td>
                              <td className="px-4 py-3">
                                <span className="rounded-full bg-[#C3F53C]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#C3F53C]">
                                  {c.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activePage === "pipeline" && (
                <PipelineView
                  onSelectJobs={() => setActivePage("jobs")}
                  notify={notify}
                />
              )}

              {activePage === "screening" && (
                <ScreeningView
                  onOpenQuestionModal={() => setModal("question")}
                  notify={notify}
                />
              )}

              {activePage === "approvals" && <ApprovalsView notify={notify} />}

              {(activePage === "channels" ||
                activePage === "consent" ||
                activePage === "reports" ||
                activePage === "settings") && (
                <ChannelsConsentReportsSettingsView
                  tab={activePage}
                  notify={notify}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Interactive Modals */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0B2626] p-6 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-base font-extrabold text-white">
                  {modal === "job"
                    ? "Create New Vacancy"
                    : modal === "candidate"
                    ? "Add Candidate"
                    : "Add Screening Question"}
                </h3>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="rounded-lg p-1 text-teal-200 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                {modal === "job" && (
                  <>
                    <input
                      placeholder="Job title (e.g. TIG Welder)"
                      className="w-full rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none focus:border-[#C3F53C]"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        placeholder="Location (Country / City)"
                        className="rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none focus:border-[#C3F53C]"
                      />
                      <input
                        type="number"
                        defaultValue={2}
                        className="rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none focus:border-[#C3F53C]"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Required skills and certifications..."
                      className="w-full rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none focus:border-[#C3F53C]"
                    />
                  </>
                )}

                {modal === "candidate" && (
                  <>
                    <input
                      placeholder="Full name"
                      className="w-full rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none focus:border-[#C3F53C]"
                    />
                    <input
                      placeholder="Email or phone number"
                      className="w-full rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none focus:border-[#C3F53C]"
                    />
                    <select className="w-full rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none">
                      <option>TIG Welder</option>
                      <option>CNC Operator</option>
                      <option>Pipefitter</option>
                    </select>
                  </>
                )}

                {modal === "question" && (
                  <>
                    <textarea
                      rows={3}
                      placeholder="Enter a recruiter-defined screening question..."
                      className="w-full rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none focus:border-[#C3F53C]"
                    />
                    <select className="w-full rounded-xl border border-white/15 bg-[#071D1D] px-3.5 py-2.5 text-white outline-none">
                      <option>AI conversational answer</option>
                      <option>Yes / No</option>
                      <option>Number</option>
                    </select>
                  </>
                )}
              </div>

              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className={GHOST_BTN}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModal(null);
                    notify(
                      modal === "job"
                        ? "Demo vacancy saved & shareable link generated."
                        : modal === "candidate"
                        ? "Demo candidate added to intake queue."
                        : "Question added to screening template."
                    );
                  }}
                  className={LIME_BTN}
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#C3F53C]/60 bg-[#071D1D] px-4 py-3 text-xs font-semibold text-[#C3F53C] shadow-[0_0_25px_rgba(195,245,60,0.3)]"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
