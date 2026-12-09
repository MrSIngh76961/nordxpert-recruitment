"use client";

import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!subject.trim()) newErrors.subject = "Please enter a subject.";
    if (message.trim().length < 10) {
      newErrors.message = "Please enter a message (at least 10 characters).";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C3F53C] text-[#071D1D] shadow-sm">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-xl font-extrabold text-[#071D1D]">
          Message Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you,{" "}
          <span className="font-bold text-[#071D1D]">{name}</span>. Your
          inquiry has been logged for our recruitment team. We typically respond
          within 1 business day.
        </p>
        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
          }}
          className="mt-6 rounded-xl bg-[#071D1D] px-5 py-2.5 text-sm font-bold text-[#C3F53C] hover:bg-[#0D3333]"
        >
          Send Another Message
        </motion.button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Jan Novak"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jan.novak@example.eu"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700"
        >
          Subject *
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g., Question about TIG Welder role NX-2026-104"
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how our recruitment team can help you..."
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#071D1D] outline-none transition-colors focus:border-[#071D1D] focus:ring-2 focus:ring-[#071D1D]/10"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
        )}
      </div>

      <motion.button
        type="submit"
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.97 }}
        className="group inline-flex items-center gap-2 rounded-xl bg-[#C3F53C] px-6 py-3.5 text-sm font-bold text-[#071D1D] shadow-md transition-all hover:bg-[#D4FA66]"
      >
        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        Send Message
      </motion.button>
    </form>
  );
}
