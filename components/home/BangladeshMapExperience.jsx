"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, ExternalLink } from "lucide-react";
import Link from "next/link";
import { BANGLADESH_MAP_PATH } from "@/components/ui/BangladeshArt";

const HISTORICAL_LOCATIONS = [
  {
    id: "suhrawardy",
    name: "সোহরাওয়ার্দী উদ্যান (তৎকালীন রেসকোর্স ময়দান)",
    region: "ঢাকা",
    date: "৭ মার্চ ও ১৬ ডিসেম্বর ১৯৭১",
    x: 205,
    y: 235,
    summary:
      "১৯৭১ সালের ৭ মার্চ বঙ্গবন্ধু শেখ মুজিবুর রহমান এখানে ঐতিহাসিক ভাষণ দেন এবং ১৬ ডিসেম্বর ১৯৭১ বিকেলে পাকিস্তানি হানাদার বাহিনী যৌথ বাহিনীর কাছে আত্মসমর্পণ করে।",
  },
  {
    id: "mujibnagar",
    name: "মুজিবনগর (বৈদ্যনাথতলা)",
    region: "মেহেরপুর",
    date: "১৭ এপ্রিল ১৯৭১",
    x: 112,
    y: 232,
    summary:
      "১৯৭১ সালের ১০ এপ্রিল গঠিত স্বাধীন বাংলাদেশের প্রথম অস্থায়ী সরকার ১৭ এপ্রিল মেহেরপুরের বৈদ্যনাথতলায় (পরবর্তীতে মুজিবনগর) আনুষ্ঠানিকভাবে শপথ গ্রহণ করে।",
  },
  {
    id: "savar",
    name: "জাতীয় স্মৃতিসৌধ",
    region: "সাভার, ঢাকা",
    date: "১৬ ডিসেম্বর ১৯৭২ (ভিত্তিপ্রস্তর)",
    x: 185,
    y: 218,
    summary:
      "মুক্তিযুদ্ধের লাখো শহীদ ও বীর মুক্তিযোদ্ধাদের অমর স্মৃতির উদ্দেশ্যে নির্মিত জাতীয় স্মৃতিসৌধ। এর সাতটি স্তম্ভ বাংলাদেশের স্বাধীনতা আন্দোলনের সাতটি ঐতিহাসিক পর্যায়ের প্রতীক।",
  },
  {
    id: "kalurghat",
    name: "কালুরঘাট স্বাধীন বাংলা বেতার কেন্দ্র",
    region: "চট্টগ্রাম",
    date: "২৬–৩০ মার্চ ১৯৭১",
    x: 310,
    y: 335,
    summary:
      "১৯৭১ সালের ২৬ মার্চ প্রথম প্রহরে স্বাধীনতার ঘোষণার পর চট্টগ্রাম আওয়ামী লীগ নেতৃবৃন্দ ও মেজর জিয়াউর রহমানসহ সামরিক-বেসামরিক সংগঠকগণ কালুরঘাট বেতার কেন্দ্র থেকে স্বাধীনতার ঘোষণা প্রচার করেন।",
  },
  {
    id: "teliapara",
    name: "তেলিয়াপাড়া চা বাগান",
    region: "মাধবপুর, হবিগঞ্জ",
    date: "৪ এপ্রিল ১৯৭১",
    x: 274,
    y: 175,
    summary:
      "মুক্তিযুদ্ধের প্রাথমিক পর্যায়ে ৪ এপ্রিল ১৯৭১ তেলিয়াপাড়া চা বাগানের ডাকবাংলোতে কর্নেল এম এ জি ওসমানীসহ জ্যেষ্ঠ সামরিক কর্মকর্তাদের গুরুত্বপূর্ণ বৈঠক অনুষ্ঠিত হয়।",
  },
  {
    id: "shaheed-minar",
    name: "কেন্দ্রীয় শহীদ মিনার",
    region: "ঢাকা বিশ্ববিদ্যালয় এলাকা",
    date: "২১ ফেব্রুয়ারি ১৯৫২",
    x: 215,
    y: 252,
    summary:
      "১৯৫২ সালের মহান ভাষা আন্দোলনের শহীদদের স্মরণে নির্মিত শহীদ মিনার বাঙালির স্বাধিকার ও স্বাধীনতা সংগ্রামের প্রেরণার কেন্দ্রবিন্দু।",
  },
  {
    id: "rayerbazar",
    name: "রায়েরবাজার বধ্যভূমি স্মৃতিসৌধ",
    region: "মোহাম্মদপুর, ঢাকা",
    date: "১৪ ডিসেম্বর ১৯৭১",
    x: 192,
    y: 245,
    summary:
      "মুক্তিযুদ্ধের চূড়ান্ত বিজয়ের প্রাক্কালে ১৪ ডিসেম্বর পাকিস্তানি বাহিনী ও তাদের দোসররা দেশের বরেণ্য বুদ্ধিজীবীদের নির্মমভাবে হত্যা করে। রায়েরবাজার বধ্যভূমি তাঁদের স্মৃতি বহন করে।",
  },
];

export default function BangladeshMapExperience() {
  const [selected, setSelected] = useState(HISTORICAL_LOCATIONS[0]);

  return (
    <section id="bangladesh-map" className="py-16 sm:py-24 bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D32]">
            ঐতিহাসিক মানচিত্র • Interactive Map
          </span>
          <h2 className="font-display-bn text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            মুক্তিযুদ্ধের ঐতিহাসিক স্থানসমূহ
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            বাংলাদেশের মানচিত্রে চিহ্নিত ঐতিহাসিক স্থানগুলোতে ক্লিক করে ১৯৭১ সালের গুরুত্বপূর্ণ অধ্যায় সম্পর্কে জানুন।
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-center">
          {/* Interactive SVG Map */}
          <div className="lg:col-span-6 flex items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[#071A15] p-6 sm:p-10 relative overflow-hidden">
            <div className="w-full max-w-[360px] relative">
              <svg viewBox="0 0 400 470" className="w-full h-auto" role="img" aria-label="বাংলাদেশের ঐতিহাসিক মানচিত্র">
                <path
                  d={BANGLADESH_MAP_PATH}
                  fill="#006A4E"
                  fillOpacity="0.35"
                  stroke="#D6AD60"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {HISTORICAL_LOCATIONS.map((loc) => {
                  const isActive = selected.id === loc.id;
                  return (
                    <g
                      key={loc.id}
                      onClick={() => setSelected(loc)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelected(loc);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={loc.name}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isActive && (
                        <circle
                          cx={loc.x}
                          cy={loc.y}
                          r="18"
                          fill="#E11D32"
                          fillOpacity="0.28"
                          className="animate-ping"
                        />
                      )}
                      <circle
                        cx={loc.x}
                        cy={loc.y}
                        r={isActive ? 9 : 6.5}
                        fill={isActive ? "#E11D32" : "#D6AD60"}
                        stroke="#FFFDF7"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Location Selector & Detail Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              {HISTORICAL_LOCATIONS.map((loc) => {
                const isActive = selected.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelected(loc)}
                    className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#E11D32] text-[#FFFDF7] shadow-sm"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {loc.region}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006A4E]/15 px-3 py-1 text-xs font-semibold text-[#006A4E] dark:text-[#D6AD60]">
                  <MapPin className="h-3.5 w-3.5" />
                  {selected.region}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <Calendar className="h-3.5 w-3.5 text-[#E11D32]" />
                  {selected.date}
                </span>
              </div>

              <h3 className="font-display-bn text-2xl font-bold text-[var(--text-primary)]">
                {selected.name}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {selected.summary}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/history"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006A4E] dark:text-[#D6AD60] hover:underline"
                >
                  <span>সম্পূর্ণ ইতিহাস পড়ুন</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/infographics"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E11D32] hover:underline"
                >
                  <span>মুক্তিযুদ্ধ ইনফোগ্রাফিক দেখুন</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
