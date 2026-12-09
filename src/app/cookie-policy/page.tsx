"use client";

import { useState } from "react";
import { Cookie, CheckCircle2 } from "lucide-react";

export default function CookiePolicyPage() {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1320] p-8 text-white">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <Cookie className="h-4 w-4" />
            Transparency &amp; Control
          </div>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Cookie Policy</h1>
          <p className="mt-2 text-sm text-slate-300">
            How Nordxpert uses cookies and how you can manage your preferences.
          </p>
        </div>

        <div className="mt-8 space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <section>
            <h2 className="text-lg font-bold text-slate-900">
              1. What Cookies Are
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Cookies are small text files stored on your browser when you visit
              a website. They help websites function reliably, remember your
              application draft progress, and—where consented—measure site
              performance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              2. Essential Cookies
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Essential cookies and local storage entries are strictly necessary
              for core website functionality, including form navigation, saving
              in-progress application drafts, and security protections. These
              cannot be disabled.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              3. Analytics Cookies (If Used)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Analytics cookies help us understand which job categories and
              pages are most helpful to candidates so we can improve site
              usability. They are only activated with your explicit consent.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              4. Marketing Cookies (If Used)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Nordxpert does not use intrusive third-party advertising trackers.
              If recruitment campaign attribution cookies are introduced in the
              future, they remain disabled unless you opt in below.
            </p>
          </section>

          {/* 5. Cookie Preferences */}
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-bold text-slate-900">
              5. Cookie Preferences
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Manage your consent settings for this browser session.
            </p>

            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Essential Cookies
                  </div>
                  <div className="text-xs text-slate-500">
                    Required for navigation and application form drafts
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Always Active
                </span>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Analytics Cookies
                  </div>
                  <div className="text-xs text-slate-500">
                    Anonymous usage statistics to improve job discovery
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Marketing Cookies
                  </div>
                  <div className="text-xs text-slate-500">
                    Optional recruitment campaign attribution
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900"
                />
              </label>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={handleSave}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Save Preferences
              </button>
              {saved && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Preferences saved
                </span>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              6. Cookie Management
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              You can also clear or block cookies at any time through your web
              browser settings (Chrome, Firefox, Safari, Edge). Note that
              blocking essential storage may prevent in-progress application
              drafts from saving locally.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
