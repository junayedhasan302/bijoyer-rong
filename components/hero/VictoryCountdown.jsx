"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Flag, Sparkles } from "lucide-react";
import { getVictoryDayStatus, toBengaliDigits } from "@/lib/utils/bengali";

export default function VictoryCountdown() {
  const [status, setStatus] = useState(() => getVictoryDayStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getVictoryDayStatus(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => toBengaliDigits(String(n).padStart(2, "0"));

  return (
    <section
      id="countdown"
      className="scroll-mt-20 relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl border border-[#006A4E]/30 bg-gradient-to-br from-[#003B2D] via-[#071A15] to-[#1A0B0E] p-6 sm:p-10 text-[#FFFDF7] shadow-xl overflow-hidden">
          {/* Animated subtle red-green glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#E11D32]/25 blur-3xl animate-sun-pulse"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-[#006A4E]/30 blur-3xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D6AD60]">
                <Clock className="h-4 w-4 text-[#E11D32]" />
                <span>বাংলাদেশ সময় (Asia/Dhaka) • ১৬ ডিসেম্বর</span>
              </div>

              {status.mode === "victory_day" ? (
                <>
                  <h2 className="font-display-bn text-3xl sm:text-5xl font-bold text-[#FFFDF7]">
                    শুভ বিজয় দিবস
                  </h2>
                  <p className="text-sm sm:text-base text-[#D8E5DF]">
                    আজ ১৬ ডিসেম্বর — বাংলাদেশের {toBengaliDigits(status.anniversaryYears)}তম মহান বিজয় দিবস।
                    বিনম্র শ্রদ্ধা সকল শহীদ ও বীর মুক্তিযোদ্ধাদের প্রতি।
                  </p>
                </>
              ) : status.mode === "commemorative" ? (
                <>
                  <h2 className="font-display-bn text-2xl sm:text-4xl font-bold text-[#FFFDF7]">
                    চিরন্তন বিজয়ের চেতনায় বাংলাদেশ
                  </h2>
                  <p className="text-sm sm:text-base text-[#D8E5DF]">
                    ১৬ ডিসেম্বর ১৯৭১ — {toBengaliDigits(status.anniversaryYears)}তম বিজয় দিবসের গৌরবময় স্মরণ।
                    মুক্তিযুদ্ধের চেতনা আমাদের প্রতিদিনের পথপ্রদর্শক।
                  </p>
                </>
              ) : (
                <>
                  <h2 className="font-display-bn text-2xl sm:text-4xl font-bold text-[#FFFDF7]">
                    মহান বিজয় দিবসের ক্ষণগণনা
                  </h2>
                  <p className="text-sm sm:text-base text-[#D8E5DF]">
                    ১৬ ডিসেম্বর {toBengaliDigits(status.dhakaYear)} ({toBengaliDigits(status.anniversaryYears)}তম বিজয় দিবস) উদযাপনের আর মাত্র বাকি:
                  </p>
                </>
              )}
            </div>

            {/* Right Display */}
            {status.mode === "countdown" ? (
              <div className="grid grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: "দিন", en: "Days", value: pad(status.days) },
                  { label: "ঘণ্টা", en: "Hours", value: pad(status.hours) },
                  { label: "মিনিট", en: "Mins", value: pad(status.minutes) },
                  { label: "সেকেন্ড", en: "Secs", value: pad(status.seconds) },
                ].map((unit) => (
                  <motion.div
                    key={unit.en}
                    whileHover={{ y: -2 }}
                    className="flex flex-col items-center justify-center rounded-xl border border-[#D6AD60]/30 bg-[#006A4E]/25 px-3 py-4 sm:px-5 sm:py-5 backdrop-blur-sm min-w-[70px] sm:min-w-[92px]"
                  >
                    <span
                      suppressHydrationWarning
                      className="font-display-bn text-2xl sm:text-4xl font-bold text-[#FFFDF7] tabular-nums"
                    >
                      {unit.value}
                    </span>
                    <span className="mt-1 text-xs sm:text-sm font-medium text-[#D6AD60]">
                      {unit.label}
                    </span>
                    <span className="font-sans-en text-[10px] text-[#B9CCC4]">
                      {unit.en}
                    </span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-4 rounded-xl border border-[#D6AD60]/40 bg-[#006A4E]/30 px-6 py-5">
                {status.mode === "victory_day" ? (
                  <Sparkles className="h-9 w-9 text-[#E11D32] shrink-0" />
                ) : (
                  <Flag className="h-9 w-9 text-[#D6AD60] shrink-0" />
                )}
                <div>
                  <div className="font-display-bn text-xl font-bold text-[#D6AD60]">
                    ১৬ ডিসেম্বর ১৯৭১
                  </div>
                  <div className="text-xs sm:text-sm text-[#E7F0EC]">
                    বাঙালি জাতির চিরন্তন গৌরবের দিন
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
