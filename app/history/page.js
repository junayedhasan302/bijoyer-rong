"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, Calendar, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { HISTORICAL_EVENTS, HISTORICAL_SOURCES } from "@/data/historical-events/events";

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-[#071A15] text-[#FFFDF7] py-16 sm:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(225,29,50,0.22),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(0,106,78,0.35),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6AD60]/35 bg-[#003B2D]/70 px-3.5 py-1 text-xs font-medium text-[#D6AD60]">
            <BookOpen className="h-3.5 w-3.5 text-[#E11D32]" />
            প্রামাণ্য ঐতিহাসিক আখ্যান • ১৯৫২ – ১৯৭১
          </span>
          <h1 className="font-display-bn text-4xl sm:text-5xl font-bold leading-tight">
            স্বাধীনতা ও বিজয়ের ইতিহাস
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#B9CCC4] leading-relaxed">
            ১৯৫২ সালের ভাষা আন্দোলন থেকে শুরু করে ১৯৭১ সালের ১৬ ডিসেম্বরের চূড়ান্ত বিজয় — বাঙালি জাতির
            স্বাধিকার, ত্যাগ ও মুক্তিযুদ্ধের ধারাবাহিক প্রামাণ্য কালপঞ্জি।
          </p>
        </div>
      </section>

      {/* Vertical Timeline */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="relative border-l-2 border-[#006A4E]/40 pl-6 sm:pl-10 space-y-10">
          {HISTORICAL_EVENTS.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2) }}
              className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-sm"
            >
              {/* Timeline Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[49px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-[#E11D32] ring-4 ring-[var(--bg-primary)]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#006A4E]/15 px-3 py-1 text-xs font-semibold text-[#006A4E] dark:text-[#D6AD60]">
                  <Calendar className="h-3.5 w-3.5" />
                  {event.date}
                </span>
                <span className="font-display-bn text-sm font-bold text-[#E11D32]">
                  {event.year}
                </span>
              </div>

              <h2 className="font-display-bn text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {event.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#D6AD60]">{event.subtitle}</p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {event.summary}
              </p>

              <div className="mt-5 rounded-xl border border-[#006A4E]/20 bg-[var(--bg-secondary)] p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#006A4E] dark:text-[#D6AD60] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs sm:text-sm">
                  <p className="font-medium text-[var(--text-primary)]">{event.keyFact}</p>
                  <p className="text-[var(--text-secondary)]">তথ্যসূত্র: {event.source}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Source References & Ethics */}
        <div className="mt-16 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#006A4E] dark:text-[#D6AD60]" />
            <h2 className="font-display-bn text-2xl font-bold">তথ্যসূত্র ও ঐতিহাসিক দায়বদ্ধতা</h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            এই পাতায় উপস্থাপিত সকল তারিখ, ঘটনা ও বিবরণ প্রামাণ্য ঐতিহাসিক নথিপত্র থেকে সংকলিত। কোনো
            অনির্ভরযোগ্য বা কল্পিত তথ্য, উক্তি বা কৃত্রিম ঐতিহাসিক আলোকচিত্র এখানে ব্যবহার করা হয়নি।
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {HISTORICAL_SOURCES.map((src) => (
              <div
                key={src.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
              >
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">{src.title}</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{src.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/infographics"
              className="inline-flex items-center gap-2 rounded-xl bg-[#006A4E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF7] hover:bg-[#00553e] transition-colors"
            >
              <span>মুক্তিযুদ্ধ ইনফোগ্রাফিক দেখুন</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[#D6AD60] transition-colors"
            >
              <span>ডিজাইন স্টুডিও খুলুন</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
