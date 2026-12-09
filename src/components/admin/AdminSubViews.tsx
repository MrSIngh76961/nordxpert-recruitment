"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Plus,
  Send,
  ShieldCheck,
  Download,
  ArrowUpDown,
  MessageSquare,
  Mail,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  ADMIN_CANDIDATES,
  FUNNEL_METRICS,
  SCREENING_CHATS,
} from "@/data/admin";

const CARD_CLASS =
  "rounded-2xl border border-white/10 bg-[#0B2626]/90 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#C3F53C]/45 hover:shadow-[0_0_32px_rgba(195,245,60,0.14)]";

const LIME_BTN =
  "inline-flex items-center gap-1.5 rounded-xl bg-[#C3F53C] px-4 py-2 text-xs font-bold text-[#071D1D] shadow-[0_0_20px_rgba(195,245,60,0.32)] transition-all hover:bg-[#D4FA66] hover:shadow-[0_0_28px_rgba(195,245,60,0.55)]";

const GHOST_BTN =
  "inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#071D1D] px-4 py-2 text-xs font-bold text-teal-100 transition-all hover:border-[#C3F53C]/50 hover:text-[#C3F53C] hover:shadow-[0_0_18px_rgba(195,245,60,0.18)]";

export function PipelineView({
  onSelectJobs,
  notify,
}: {
  onSelectJobs: () => void;
  notify: (msg: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
            Job-specific candidate journey
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-white">
            Applications Pipeline
          </h1>
          <p className="mt-1 text-xs text-teal-100/70">
            Track each candidate from application through screening and client
            submission.
          </p>
        </div>
        <button type="button" onClick={onSelectJobs} className={LIME_BTN}>
          Select Vacancy
        </button>
      </div>

      {/* 5-Stage Pipeline Strip */}
      <div className={`${CARD_CLASS} p-5`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-sm font-bold text-white">
            TIG Welder · Germany · 2 positions
          </h3>
          <span className="rounded-full bg-[#C3F53C]/15 px-3 py-0.5 text-xs font-bold text-[#C3F53C]">
            18 applications
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            { count: "18", label: "New application", pct: "100%" },
            { count: "12", label: "AI matched", pct: "68%" },
            { count: "08", label: "Contacted", pct: "45%" },
            { count: "05", label: "Interested", pct: "28%" },
            { count: "02", label: "Approved", pct: "14%" },
          ].map((s) => (
            <motion.div
              key={s.label}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-white/10 bg-[#071D1D] p-3.5 transition-all hover:border-[#C3F53C]/60 hover:shadow-[0_0_20px_rgba(195,245,60,0.18)]"
            >
              <div className="font-mono text-2xl font-extrabold text-white">
                {s.count}
              </div>
              <div className="text-[11px] font-medium text-teal-100/70">
                {s.label}
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#C3F53C] shadow-[0_0_10px_#C3F53C]"
                  style={{ width: s.pct }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3-Column Kanban */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className={`${CARD_CLASS} p-4`}>
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              New / Matched
            </h3>
            <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-300">
              12
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {ADMIN_CANDIDATES.slice(0, 2).map((c) => (
              <motion.div
                key={c.id}
                whileHover={{ y: -2 }}
                onClick={() => notify(`Opened ${c.name} in pipeline`)}
                className="cursor-pointer rounded-xl border border-white/10 bg-[#071D1D] p-3.5 transition-all hover:border-[#C3F53C]/50 hover:shadow-[0_0_18px_rgba(195,245,60,0.16)]"
              >
                <div className="text-xs font-bold text-white">{c.name}</div>
                <div className="mt-0.5 text-[11px] text-teal-100/65">
                  {c.skill}
                </div>
                <span className="mt-2 inline-block rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[10px] font-bold text-sky-300">
                  {c.match}% match
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className={`${CARD_CLASS} p-4`}>
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Contacted / Interested
            </h3>
            <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-300">
              08
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {ADMIN_CANDIDATES.slice(1, 3).map((c) => (
              <motion.div
                key={c.id}
                whileHover={{ y: -2 }}
                onClick={() => notify(`Opened ${c.name} conversation`)}
                className="cursor-pointer rounded-xl border border-white/10 bg-[#071D1D] p-3.5 transition-all hover:border-[#C3F53C]/50 hover:shadow-[0_0_18px_rgba(195,245,60,0.16)]"
              >
                <div className="text-xs font-bold text-white">{c.name}</div>
                <div className="mt-0.5 text-[11px] text-teal-100/65">
                  {c.availability} · {c.location}
                </div>
                <span className="mt-2 inline-block rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                  Awaiting / replied
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className={`${CARD_CLASS} p-4`}>
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Review / Approved
            </h3>
            <span className="rounded-full bg-[#C3F53C]/20 px-2.5 py-0.5 font-mono text-xs font-bold text-[#C3F53C]">
              02
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {[
              {
                name: "Alexei Petrov",
                note: "Interest confirmed · Consent recorded",
                badge: "Ready for approval",
              },
              {
                name: "Elena Sokolova",
                note: "Interview completed",
                badge: "Approved",
              },
            ].map((item) => (
              <motion.div
                key={item.name}
                whileHover={{ y: -2 }}
                onClick={() => notify(`Selected ${item.name} for submission`)}
                className="cursor-pointer rounded-xl border border-white/10 bg-[#071D1D] p-3.5 transition-all hover:border-[#C3F53C]/55 hover:shadow-[0_0_18px_rgba(195,245,60,0.18)]"
              >
                <div className="text-xs font-bold text-white">{item.name}</div>
                <div className="mt-0.5 text-[11px] text-teal-100/65">
                  {item.note}
                </div>
                <span className="mt-2 inline-block rounded-full bg-[#C3F53C] px-2.5 py-0.5 text-[10px] font-bold text-[#071D1D]">
                  {item.badge}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScreeningView({
  onOpenQuestionModal,
  notify,
}: {
  onOpenQuestionModal: () => void;
  notify: (msg: string) => void;
}) {
  const [selectedChatId, setSelectedChatId] = useState(SCREENING_CHATS[0].id);
  const activeChat =
    SCREENING_CHATS.find((c) => c.id === selectedChatId) ?? SCREENING_CHATS[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
            Multilingual AI assistant
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-white">
            AI Screening Workspace
          </h1>
          <p className="mt-1 text-xs text-teal-100/70">
            AI organizes replies &amp; certifications; human recruiters make all
            final decisions.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => notify("Screening question settings opened.")}
            className={GHOST_BTN}
          >
            Question Settings
          </button>
          <button
            type="button"
            onClick={() =>
              notify("Selected candidates queued for WhatsApp outreach.")
            }
            className={LIME_BTN}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Start Outreach
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className={`${CARD_CLASS} lg:col-span-5`}>
          <div className="flex items-center justify-between border-b border-white/10 p-4">
            <h3 className="text-sm font-bold text-white">
              Active Conversations
            </h3>
            <span className="rounded-full bg-[#C3F53C]/15 px-2.5 py-0.5 text-xs font-bold text-[#C3F53C]">
              12 active
            </span>
          </div>
          <div className="divide-y divide-white/10">
            {SCREENING_CHATS.map((chat) => {
              const active = chat.id === activeChat.id;
              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => setSelectedChatId(chat.id)}
                  className={`flex w-full items-center gap-3 p-4 text-left transition-colors ${
                    active ? "bg-[#C3F53C]/10" : "hover:bg-white/5"
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C3F53C]/35 bg-[#071D1D] font-mono text-xs font-bold text-[#C3F53C]">
                    {chat.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-white">
                      {chat.name}
                    </div>
                    <div className="truncate text-[11px] text-teal-100/65">
                      {chat.role} · {chat.summary}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-teal-200/60">
                    {chat.time}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`${CARD_CLASS} p-5 lg:col-span-7`}>
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white">
                Conversation Preview · {activeChat.name}
              </h3>
              <span className="text-[11px] text-teal-100/65">
                {activeChat.role} · {activeChat.summary}
              </span>
            </div>
            <span className="rounded-full bg-[#C3F53C] px-3 py-0.5 text-xs font-bold text-[#071D1D]">
              Live Log
            </span>
          </div>

          <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-[#051616] p-4">
            {activeChat.messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-xs ${
                  m.sender === "ai"
                    ? "rounded-tl-none border border-white/10 bg-[#0B2626] text-teal-50"
                    : "ml-auto rounded-tr-none bg-[#C3F53C] font-medium text-[#071D1D]"
                }`}
              >
                <p>{m.text}</p>
                <span
                  className={`mt-1 block text-[10px] ${
                    m.sender === "ai" ? "text-teal-200/60" : "text-[#071D1D]/70"
                  }`}
                >
                  {m.meta}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-[11px] text-teal-100/65">
              AI structures replies in the ATS; recruiters review and decide.
            </span>
            <button
              type="button"
              onClick={() =>
                notify(`Marked ${activeChat.name} for recruiter review.`)
              }
              className={LIME_BTN}
            >
              Review Answers
            </button>
          </div>
        </div>
      </div>

      <div className={`${CARD_CLASS} p-5`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-sm font-bold text-white">
            Recruiter-Defined Screening Questions
          </h3>
          <button
            type="button"
            onClick={onOpenQuestionModal}
            className={GHOST_BTN}
          >
            <Plus className="h-3.5 w-3.5" /> Add Question
          </button>
        </div>
        <div className="divide-y divide-white/10 text-xs">
          {[
            "1. How many years of TIG welding experience do you have?",
            "2. Is your welding certification current?",
            "3. Can you start by the proposed project date and accept the terms?",
          ].map((q) => (
            <div key={q} className="flex items-center justify-between py-3">
              <span className="font-medium text-teal-50">{q}</span>
              <span className="rounded-full bg-[#C3F53C]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#C3F53C]">
                Active
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ApprovalsView({ notify }: { notify: (msg: string) => void }) {
  const [approvedIds, setApprovedIds] = useState<string[]>([]);

  const handleApprove = (id: string, name: string) => {
    setApprovedIds((prev) => [...prev, id]);
    notify(`${name} approved for client submission.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
            Human-in-the-loop decision point
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-white">
            Review &amp; Client Submissions
          </h1>
          <p className="mt-1 text-xs text-teal-100/70">
            Recruiters retain final control over candidate suitability and
            profile sharing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => notify("Submission history exported.")}
          className={GHOST_BTN}
        >
          <Download className="h-3.5 w-3.5" /> Export History
        </button>
      </div>

      <div className={CARD_CLASS}>
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <h3 className="text-sm font-bold text-white">
            Candidate Approval Queue
          </h3>
          <span className="rounded-full bg-amber-500/20 px-3 py-0.5 text-xs font-bold text-amber-300">
            Recruiter action required
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#071D1D] text-[10px] uppercase tracking-wider text-teal-200/70">
              <tr>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Job</th>
                <th className="px-4 py-3">Match</th>
                <th className="px-4 py-3">Interest / Terms</th>
                <th className="px-4 py-3">Client Consent</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {[
                {
                  id: "q-1",
                  name: "Alexei Petrov",
                  role: "TIG Welder",
                  job: "TIG · Germany",
                  match: "96%",
                  terms: "Confirmed",
                  consent: "Approved",
                  canApprove: true,
                },
                {
                  id: "q-2",
                  name: "Marko Ivanov",
                  role: "TIG Welder",
                  job: "TIG · Germany",
                  match: "91%",
                  terms: "Confirmed",
                  consent: "Pending",
                  canApprove: false,
                },
                {
                  id: "q-3",
                  name: "Piotr Kowalski",
                  role: "TIG Welder",
                  job: "TIG · Germany",
                  match: "88%",
                  terms: "Clarify terms",
                  consent: "Approved",
                  canApprove: false,
                },
              ].map((row) => {
                const isApproved = approvedIds.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    className={
                      isApproved ? "bg-[#C3F53C]/10" : "hover:bg-white/5"
                    }
                  >
                    <td className="px-4 py-3">
                      <div className="font-bold text-white">{row.name}</div>
                      <div className="text-[11px] text-teal-100/65">
                        {row.role}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-teal-100/80">{row.job}</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#C3F53C]">
                      {row.match}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-[#C3F53C]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#C3F53C]">
                        {row.terms}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-teal-100">
                        {row.consent}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {row.canApprove ? (
                        <button
                          type="button"
                          disabled={isApproved}
                          onClick={() => handleApprove(row.id, row.name)}
                          className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all ${
                            isApproved
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-[#C3F53C] text-[#071D1D] shadow-[0_0_16px_rgba(195,245,60,0.35)] hover:bg-[#D4FA66]"
                          }`}
                        >
                          {isApproved ? "Approved ✓" : "Approve"}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            notify(`Opened review task for ${row.name}.`)
                          }
                          className="rounded-lg border border-white/15 bg-[#071D1D] px-3 py-1.5 text-[11px] font-bold text-white hover:border-[#C3F53C]/50 hover:text-[#C3F53C]"
                        >
                          Review
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function ChannelsConsentReportsSettingsView({
  tab,
  notify,
}: {
  tab: "channels" | "consent" | "reports" | "settings";
  notify: (msg: string) => void;
}) {
  if (tab === "channels") {
    return (
      <div className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
              Candidate communication
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-white">
              Messages &amp; Channels
            </h1>
          </div>
          <button
            type="button"
            onClick={() => notify("New outreach campaign opened.")}
            className={LIME_BTN}
          >
            <Send className="h-3.5 w-3.5" /> New Outreach
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "WhatsApp Business",
              status: "Planned integration",
              desc: "Official WhatsApp Cloud API for two-way candidate messaging.",
              metric: "76%",
              label: "Candidate replies",
              icon: MessageSquare,
            },
            {
              title: "Email",
              status: "Planned integration",
              desc: "Transactional outreach and application confirmations.",
              metric: "284",
              label: "Messages sent",
              icon: Mail,
            },
            {
              title: "SMS Fallback",
              status: "Optional",
              desc: "Fallback channel where SMS is appropriate and permitted.",
              metric: "—",
              label: "Fallback usage",
              icon: Smartphone,
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                whileHover={{ y: -4 }}
                className={`${CARD_CLASS} p-5`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold text-white">
                    <Icon className="h-4 w-4 text-[#C3F53C]" />
                    {c.title}
                  </div>
                  <span className="rounded-full bg-[#C3F53C]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#C3F53C]">
                    {c.status}
                  </span>
                </div>
                <p className="mt-2 text-xs text-teal-100/70">{c.desc}</p>
                <div className="mt-5 font-mono text-2xl font-extrabold text-[#C3F53C]">
                  {c.metric}
                </div>
                <div className="text-[11px] text-teal-200/60">{c.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  if (tab === "consent") {
    return (
      <div className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
              Privacy &amp; governance
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-white">
              GDPR &amp; Consent Centre
            </h1>
          </div>
          <button
            type="button"
            onClick={() => notify("Privacy audit log exported.")}
            className={GHOST_BTN}
          >
            Export Audit Log
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className={`${CARD_CLASS} p-5`}>
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-[#C3F53C]" />
              Candidate Consent Record · Alexei Petrov
            </h3>
            <div className="mt-4 divide-y divide-white/10 text-xs">
              {[
                "Recruitment processing legal basis",
                "Future job offers (separate opt-in)",
                "WhatsApp communication opt-in",
                "Share with client: NordBuild GmbH",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between py-3"
                >
                  <span className="font-medium text-teal-50">{item}</span>
                  <span className="rounded-full bg-[#C3F53C]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#C3F53C]">
                    Recorded
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-3">
                <span className="font-medium text-teal-50">
                  Stop future messages
                </span>
                <button
                  type="button"
                  onClick={() =>
                    notify("Candidate STOP / opt-out request recorded.")
                  }
                  className="rounded-lg border border-white/20 bg-[#071D1D] px-3 py-1 text-[11px] font-bold text-white hover:border-[#C3F53C]"
                >
                  Simulate STOP
                </button>
              </div>
            </div>
          </div>

          <div className={`${CARD_CLASS} p-5`}>
            <h3 className="text-sm font-bold text-white">
              Data Governance Controls
            </h3>
            <div className="mt-4 divide-y divide-white/10 text-xs">
              {[
                ["EU-region hosting preference", "Configured in plan"],
                ["Role-based recruiter access", "Enabled in design"],
                ["Audit trail for consent changes", "Enabled in design"],
                ["Retention & deletion workflow", "Policy-dependent"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-3">
                  <span className="font-medium text-teal-50">{k}</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-teal-100">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tab === "reports") {
    return (
      <div className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
              Operational visibility
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-white">
              Reports &amp; Activity
            </h1>
          </div>
          <button
            type="button"
            onClick={() => notify("Demo report exported.")}
            className={GHOST_BTN}
          >
            Export Report
          </button>
        </div>

        <div className={`${CARD_CLASS} p-6`}>
          <h3 className="text-sm font-bold text-white">Recruitment Funnel</h3>
          <div className="mt-5 space-y-4">
            {FUNNEL_METRICS.map((m) => (
              <div key={m.label}>
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-white">{m.label}</span>
                  <span className="font-mono text-[#C3F53C]">{m.count}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#C3F53C] to-emerald-400 shadow-[0_0_12px_rgba(195,245,60,0.45)]"
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C3F53C]">
            Platform configuration
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-white">
            Integrations &amp; Settings
          </h1>
        </div>
        <button
          type="button"
          onClick={() => notify("Integration settings saved in prototype.")}
          className={LIME_BTN}
        >
          Save Settings
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className={`${CARD_CLASS} p-5`}>
          <h3 className="text-sm font-bold text-white">
            Core Platform Connections
          </h3>
          <div className="mt-4 divide-y divide-white/10 text-xs">
            {[
              ["Zoho Recruit", "ATS · jobs, candidate records and applications"],
              ["n8n automation", "Workflow orchestration"],
              ["OpenAI API", "AI screening and structured extraction"],
              ["Meta WhatsApp Cloud API", "Candidate messaging and templates"],
              ["Azure Document Intelligence", "CV OCR and document extraction"],
            ].map(([name, desc]) => (
              <div
                key={name}
                className="flex items-center justify-between py-3"
              >
                <div>
                  <div className="font-bold text-white">{name}</div>
                  <div className="text-[11px] text-teal-100/65">{desc}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    notify(`Configure ${name} with client-owned credentials.`)
                  }
                  className="rounded-lg border border-white/15 bg-[#071D1D] px-3 py-1.5 text-[11px] font-bold text-[#C3F53C] hover:bg-[#C3F53C] hover:text-[#071D1D]"
                >
                  Configure
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className={`${CARD_CLASS} p-5`}>
          <h3 className="text-sm font-bold text-white">
            Reusable Integration Architecture
          </h3>
          <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-[#071D1D] p-5 text-center text-xs">
            <div className="font-bold text-white">ATS Connector Layer</div>
            <div className="text-[11px] text-teal-100/65">
              Zoho Recruit now · Other ATS APIs later
            </div>
            <ArrowUpDown className="mx-auto h-4 w-4 text-[#C3F53C]" />
            <div className="font-bold text-[#C3F53C]">
              Custom Recruitment API
            </div>
            <div className="text-[11px] text-teal-100/65">
              Candidate matching · Screening state · Consent · Audit trail
            </div>
            <ArrowUpDown className="mx-auto h-4 w-4 text-[#C3F53C]" />
            <div className="font-bold text-emerald-300">
              AI &amp; Messaging Services
            </div>
            <div className="text-[11px] text-teal-100/65">
              OpenAI · CV extraction · WhatsApp · Email
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
