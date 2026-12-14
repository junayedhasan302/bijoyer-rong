"use client";

import { useState } from "react";
import { BangladeshFlagSvg } from "@/components/ui/BangladeshArt";
import { Eye, EyeOff } from "lucide-react";

export default function NationalFlagExperience() {
  const [showProportions, setShowProportions] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-[var(--bg-secondary)] border-y border-[var(--border-subtle)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#006A4E] dark:text-[#D6AD60]">
              জাতীয় পতাকা • National Flag
            </span>
            <h2 className="font-display-bn text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              সবুজের বুকে লাল সূর্য
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              বাংলাদেশের জাতীয় পতাকার গাঢ় সবুজ রঙ আমাদের শ্যামল প্রকৃতি ও তারুণ্যের প্রতীক, আর মাঝের
              উদীয়মান লাল বৃত্ত স্বাধীনতার সূর্য ও মুক্তিযুদ্ধে শহীদদের আত্মত্যাগের স্মারক।
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                <div className="text-xs text-[var(--text-secondary)]">দৈর্ঘ্য ও প্রস্থের অনুপাত</div>
                <div className="font-display-bn text-2xl font-bold text-[#006A4E] dark:text-[#D6AD60] mt-1">
                  ১০ : ৬
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                <div className="text-xs text-[var(--text-secondary)]">লাল বৃত্তের ব্যাসার্ধ</div>
                <div className="font-display-bn text-2xl font-bold text-[#E11D32] mt-1">
                  দৈর্ঘ্যের ১/৫ অংশ
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowProportions(!showProportions)}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[#D6AD60] transition-colors cursor-pointer"
            >
              {showProportions ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{showProportions ? "পরিমাপ গাইড লুকান" : "পতাকার সঠিক পরিমাপ দেখুন"}</span>
            </button>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[#071A15] p-6 sm:p-10 shadow-lg">
              <div className="relative">
                <BangladeshFlagSvg animated={!showProportions} className="w-full h-auto rounded shadow-xl" />
                {showProportions && (
                  <svg
                    viewBox="0 0 200 120"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <line x1="90" y1="0" x2="90" y2="120" stroke="#D6AD60" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="0" y1="60" x2="200" y2="60" stroke="#D6AD60" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="90" y1="60" x2="130" y2="60" stroke="#FFFDF7" strokeWidth="1.2" />
                    <text x="94" y="14" fill="#D6AD60" fontSize="7" fontFamily="sans-serif">9/20 L</text>
                    <text x="96" y="56" fill="#FFFDF7" fontSize="7" fontFamily="sans-serif">r = 1/5 L</text>
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
