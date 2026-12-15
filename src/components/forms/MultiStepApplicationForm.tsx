"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ArrowLeft,
  ArrowRight,
  UploadCloud,
  FileText,
  Trash2,
  Save,
  ShieldCheck,
  AlertCircle,
  User,
  Briefcase,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";
import { ApplicationFormData, Job } from "@/types";
import { TRADE_CATEGORIES } from "@/data/jobs";

const STEPS = [
  { id: 1, label: "Personal", icon: User },
  { id: 2, label: "Professional", icon: Briefcase },
  { id: 3, label: "Screening", icon: HelpCircle },
  { id: 4, label: "CV Upload", icon: UploadCloud },
  { id: 5, label: "Consent", icon: CheckCircle2 },
];

const INITIAL_FORM: ApplicationFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  whatsapp: "",
  country: "",
  trade: "",
  yearsExperience: "",
  skills: "",
  certifications: "",
  availability: "2 Weeks Notice",
  screeningAnswers: {},
  cvFileName: "",
  cvFileSize: 0,
  cvFileType: "",
  consentPrivacyAndApplication: false,
  consentFutureOpportunities: false,
};

const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function MultiStepApplicationForm({ job }: { job: Job }) {
  const router = useRouter();
  const storageKey = `nordxpert_draft_${job.slug}`;

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<ApplicationFormData>({
    ...INITIAL_FORM,
    trade: job.category,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ApplicationFormData>;
        setForm((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore storage errors
    }
  }, [storageKey]);

  const handleSaveDraft = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(form));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    } catch {
      // Ignore storage errors
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!form.firstName.trim())
        newErrors.firstName = "First name is required.";
      if (!form.lastName.trim()) newErrors.lastName = "Last name is required.";
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        newErrors.email = "A valid email address is required.";
      if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
      if (!form.country.trim())
        newErrors.country = "Current country of residence is required.";
    }

    if (currentStep === 2) {
      if (!form.trade.trim()) newErrors.trade = "Primary trade is required.";
      if (!form.yearsExperience.trim())
        newErrors.yearsExperience = "Years of experience is required.";
      if (!form.skills.trim())
        newErrors.skills = "Please list your core technical skills.";
      if (!form.availability.trim())
        newErrors.availability = "Please select your availability.";
    }

    if (currentStep === 3) {
      job.screeningQuestions.forEach((q) => {
        if (q.required && !form.screeningAnswers[q.id]?.trim()) {
          newErrors[`sq_${q.id}`] = "Please answer this screening question.";
        }
      });
    }

    if (currentStep === 4) {
      if (!form.cvFileName) {
        newErrors.cv = "Please upload your CV (PDF, DOC, or DOCX).";
      }
    }

    if (currentStep === 5) {
      if (!form.consentPrivacyAndApplication) {
        newErrors.consentPrivacyAndApplication =
          "You must accept the Privacy Notice and Application Consent to submit.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      handleSaveDraft();
      setStep((s) => Math.min(5, s + 1));
      window.scrollTo({ top: 180, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setErrors({
        cv: "Unsupported file format. Please upload a PDF, DOC, or DOCX file.",
      });
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrors({
        cv: "File exceeds the 10 MB size limit. Please upload a smaller file.",
      });
      return;
    }

    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.cv;
      return copy;
    });

    setForm((prev) => ({
      ...prev,
      cvFileName: file.name,
      cvFileSize: file.size,
      cvFileType: file.type || "Document",
    }));
  };

  const handleSubmit = () => {
    if (!validateStep(5)) return;

    const refNumber = `APP-NX-${Math.floor(10000 + Math.random() * 89999)}`;
    try {
      sessionStorage.setItem(
        "nordxpert_last_application",
        JSON.stringify({
          reference: refNumber,
          jobTitle: job.title,
          jobRef: job.reference,
          jobSlug: job.slug,
          applicantName: `${form.firstName} ${form.lastName}`,
          email: form.email,
          submittedAt: new Date().toISOString(),
        })
      );
      localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors
    }

    router.push(
      `/application-success?ref=${encodeURIComponent(
        refNumber
      )}&job=${encodeURIComponent(job.title)}`
    );
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-all focus:border-[#071D1D] focus:ring-2 focus:ring-[#C3F53C]/50";

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-[#071D1D]/5">
      {/* Premium Dark-Teal Stepper Header */}
      <div className="border-b border-white/10 bg-[#071D1D] px-6 py-6 text-white sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[#C3F53C] px-3 py-0.5 font-mono text-xs font-extrabold text-[#071D1D]">
              STEP 0{step} / 05
            </span>
            <span className="text-xs font-semibold text-teal-100/80">
              {STEPS[step - 1].label}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#C3F53C] transition-colors hover:border-[#C3F53C]/50 hover:bg-white/10"
          >
            <Save className="h-3.5 w-3.5" />
            {savedNotice ? "Progress Saved!" : "Save & Continue Later"}
          </button>
        </div>

        {/* Visual Step Nodes */}
        <div className="mt-6 grid grid-cols-5 gap-2">
          {STEPS.map((s) => {
            const Icon = s.icon;
            const done = step > s.id;
            const active = step === s.id;
            return (
              <div key={s.id} className="flex flex-col items-center text-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-bold transition-all duration-300 ${
                    done
                      ? "border-emerald-400 bg-emerald-500 text-white"
                      : active
                      ? "border-[#C3F53C] bg-[#C3F53C] text-[#071D1D] shadow-[0_0_20px_rgba(195,245,60,0.4)]"
                      : "border-white/15 bg-[#0B2626] text-teal-200/50"
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </div>
                <span
                  className={`mt-2 hidden text-[11px] font-semibold sm:block ${
                    active
                      ? "text-[#C3F53C]"
                      : done
                      ? "text-emerald-300"
                      : "text-teal-200/50"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Body */}
      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#071D1D]">
                  Personal Details
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Tell us how our recruitment team can reach you.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) =>
                      setForm({ ...form, firstName: e.target.value })
                    }
                    placeholder="e.g., Marek"
                    className={inputClass}
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) =>
                      setForm({ ...form, lastName: e.target.value })
                    }
                    placeholder="e.g., Kowalski"
                    className={inputClass}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="marek@example.eu"
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Country of Residence *
                  </label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) =>
                      setForm({ ...form, country: e.target.value })
                    }
                    placeholder="e.g., Poland, Germany, Denmark"
                    className={inputClass}
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.country}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+48 600 123 456"
                    className={inputClass}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    WhatsApp Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) =>
                      setForm({ ...form, whatsapp: e.target.value })
                    }
                    placeholder="Same as phone or alternate"
                    className={inputClass}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#071D1D]">
                  Professional Details
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Share your trade background, certifications, and availability.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Primary Trade *
                  </label>
                  <select
                    value={form.trade}
                    onChange={(e) =>
                      setForm({ ...form, trade: e.target.value })
                    }
                    className={inputClass}
                  >
                    {TRADE_CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {errors.trade && (
                    <p className="mt-1 text-xs text-rose-600">{errors.trade}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Years of Experience *
                  </label>
                  <select
                    value={form.yearsExperience}
                    onChange={(e) =>
                      setForm({ ...form, yearsExperience: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select experience...</option>
                    <option value="1-2 years">1–2 years</option>
                    <option value="3-5 years">3–5 years</option>
                    <option value="5-10 years">5–10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                  {errors.yearsExperience && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.yearsExperience}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Key Technical Skills *
                </label>
                <textarea
                  rows={3}
                  value={form.skills}
                  onChange={(e) => setForm({ ...form, skills: e.target.value })}
                  placeholder="e.g., Hydraulic bolt torqueing, nacelle assembly, crane rigging"
                  className={inputClass}
                />
                {errors.skills && (
                  <p className="mt-1 text-xs text-rose-600">{errors.skills}</p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Certifications &amp; Licenses
                  </label>
                  <input
                    type="text"
                    value={form.certifications}
                    onChange={(e) =>
                      setForm({ ...form, certifications: e.target.value })
                    }
                    placeholder="e.g., GWO BST, VCA, EN ISO 9606-1"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Current Availability *
                  </label>
                  <select
                    value={form.availability}
                    onChange={(e) =>
                      setForm({ ...form, availability: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="Immediately Available">
                      Immediately Available
                    </option>
                    <option value="1 Week Notice">1 Week Notice</option>
                    <option value="2 Weeks Notice">2 Weeks Notice</option>
                    <option value="1 Month Notice">1 Month Notice</option>
                  </select>
                  {errors.availability && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.availability}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#071D1D]">
                  Role-Specific Screening Questions
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Configured by the Nordxpert recruiter for{" "}
                  <span className="font-bold text-[#071D1D]">{job.title}</span>.
                </p>
              </div>

              <div className="space-y-4">
                {job.screeningQuestions.map((q, index) => (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-200 bg-[#F4F6F5] p-5"
                  >
                    <label className="block text-sm font-bold text-[#071D1D]">
                      {index + 1}. {q.question} {q.required && "*"}
                    </label>

                    {q.type === "yesno" && (
                      <div className="mt-3 flex gap-3">
                        {["Yes", "No"].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setForm({
                                ...form,
                                screeningAnswers: {
                                  ...form.screeningAnswers,
                                  [q.id]: opt,
                                },
                              })
                            }
                            className={`rounded-xl border px-5 py-2 text-sm font-bold transition-all ${
                              form.screeningAnswers[q.id] === opt
                                ? "border-[#071D1D] bg-[#071D1D] text-[#C3F53C] shadow-sm"
                                : "border-slate-300 bg-white text-slate-700 hover:border-[#071D1D]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {q.type === "select" && (
                      <select
                        value={form.screeningAnswers[q.id] ?? ""}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            screeningAnswers: {
                              ...form.screeningAnswers,
                              [q.id]: e.target.value,
                            },
                          })
                        }
                        className={inputClass}
                      >
                        <option value="">Select an option...</option>
                        {q.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}

                    {q.type === "text" && (
                      <input
                        type="text"
                        value={form.screeningAnswers[q.id] ?? ""}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            screeningAnswers: {
                              ...form.screeningAnswers,
                              [q.id]: e.target.value,
                            },
                          })
                        }
                        placeholder={q.placeholder ?? "Type your answer..."}
                        className={inputClass}
                      />
                    )}

                    {errors[`sq_${q.id}`] && (
                      <p className="mt-1.5 text-xs text-rose-600">
                        {errors[`sq_${q.id}`]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#071D1D]">
                  Upload Your CV
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Accepted formats: PDF, DOC, or DOCX (maximum 10 MB).
                </p>
              </div>

              {!form.cvFileName ? (
                <label className="group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-[#F4F6F5] px-6 py-14 text-center transition-all hover:border-[#071D1D] hover:bg-[#ECFCCB]/25">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#071D1D] text-[#C3F53C] shadow-md transition-transform duration-300 group-hover:scale-110">
                    <UploadCloud className="h-8 w-8" />
                  </div>
                  <span className="mt-4 text-sm font-extrabold text-[#071D1D]">
                    Tap or click to choose your CV file
                  </span>
                  <span className="mt-1 text-xs text-slate-500">
                    PDF, DOC, DOCX up to 10 MB
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between rounded-2xl border border-emerald-300 bg-[#ECFCCB]/45 p-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071D1D] text-[#C3F53C]">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#071D1D]">
                        {form.cvFileName}
                      </div>
                      <div className="text-xs text-slate-600">
                        {formatFileSize(form.cvFileSize)} · Ready for submission
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        cvFileName: "",
                        cvFileSize: 0,
                        cvFileType: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              )}

              {errors.cv && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {errors.cv}
                </div>
              )}
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#071D1D]">
                  Review, Consent &amp; Submit
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Please review your summary and confirm your privacy consent.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F4F6F5] p-5">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Application Summary
                </h3>
                <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">Position</dt>
                    <dd className="font-bold text-[#071D1D]">
                      {job.title} ({job.reference})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Applicant</dt>
                    <dd className="font-bold text-[#071D1D]">
                      {form.firstName} {form.lastName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Email &amp; Phone</dt>
                    <dd className="font-medium text-slate-800">
                      {form.email} · {form.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      Trade &amp; Experience
                    </dt>
                    <dd className="font-medium text-slate-800">
                      {form.trade} ({form.yearsExperience})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Availability</dt>
                    <dd className="font-medium text-slate-800">
                      {form.availability}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Attached CV</dt>
                    <dd className="font-bold text-emerald-700">
                      {form.cvFileName}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-[#071D1D]/15 bg-[#071D1D] p-5 text-xs leading-relaxed text-teal-100/85">
                <div className="flex items-center gap-2 font-bold text-[#C3F53C]">
                  <ShieldCheck className="h-4 w-4" />
                  Privacy Notice &amp; AI-Assisted Screening Disclosure
                </div>
                <p className="mt-1.5">
                  Nordxpert processes your personal data solely for recruitment
                  purposes under GDPR. AI-assisted tools help organize your
                  submitted qualifications, while all candidate approvals and
                  hiring decisions are made by human recruiters. Read our{" "}
                  <Link
                    href="/privacy-policy"
                    target="_blank"
                    className="font-bold text-[#C3F53C] underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="space-y-3">
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 transition-colors hover:bg-[#F4F6F5]">
                  <input
                    type="checkbox"
                    checked={form.consentPrivacyAndApplication}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        consentPrivacyAndApplication: e.target.checked,
                      })
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#071D1D]"
                  />
                  <span className="text-sm text-slate-700">
                    <strong className="text-[#071D1D]">
                      Application Consent (Required):
                    </strong>{" "}
                    I consent to Nordxpert processing my personal data and CV
                    for evaluating my application for{" "}
                    <span className="font-semibold">{job.title}</span>.
                  </span>
                </label>
                {errors.consentPrivacyAndApplication && (
                  <p className="text-xs font-medium text-rose-600">
                    {errors.consentPrivacyAndApplication}
                  </p>
                )}

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 transition-colors hover:bg-[#F4F6F5]">
                  <input
                    type="checkbox"
                    checked={form.consentFutureOpportunities}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        consentFutureOpportunities: e.target.checked,
                      })
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#071D1D]"
                  />
                  <span className="text-sm text-slate-700">
                    <strong className="text-[#071D1D]">
                      Future Job Opportunities (Optional):
                    </strong>{" "}
                    I agree that Nordxpert may retain my profile to contact me
                    about similar European industrial opportunities in the
                    future.
                  </span>
                </label>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Footer */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-[#071D1D] transition-colors hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>
          ) : (
            <Link
              href={`/jobs/${job.slug}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#071D1D]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Job
            </Link>
          )}

          {step < 5 ? (
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleNext}
              className="group inline-flex items-center gap-2 rounded-xl bg-[#071D1D] px-6 py-3 text-sm font-bold text-[#C3F53C] shadow-md transition-all hover:bg-[#0D3333]"
            >
              Next Step
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          ) : (
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C3F53C] px-7 py-3 text-sm font-extrabold text-[#071D1D] shadow-lg shadow-[#C3F53C]/25 transition-all hover:bg-[#D4FA66]"
            >
              <Check className="h-4 w-4" />
              Submit Application
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
