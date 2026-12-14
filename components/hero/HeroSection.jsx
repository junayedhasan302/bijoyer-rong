"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BookOpen, ChevronDown, Sparkles } from "lucide-react";
import { BangladeshFlagSvg, BangladeshMapSvg } from "@/components/ui/BangladeshArt";

const PARTICLES = [
  { top: "14%", left: "12%", size: 5, delay: "0s", color: "#D6AD60" },
  { top: "24%", left: "82%", size: 7, delay: "1.2s", color: "#E11D32" },
  { top: "48%", left: "18%", size: 4, delay: "2.4s", color: "#FFFDF7" },
  { top: "62%", left: "76%", size: 6, delay: "0.7s", color: "#D6AD60" },
  { top: "78%", left: "26%", size: 5, delay: "1.9s", color: "#E11D32" },
  { top: "32%", left: "48%", size: 4, delay: "3.1s", color: "#FFFDF7" },
  { top: "72%", left: "60%", size: 5, delay: "2.1s", color: "#D6AD60" },
];

export default function HeroSection() {
  const { scrollY } = useScroll();
  const mapY = useTransform(scrollY, [0, 600], [0, 90]);
  const sunY = useTransform(scrollY, [0, 600], [0, 50]);

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#071A15] text-[#FFFDF7]">
      {/* Deep Green Atmospheric Background & Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,106,78,0.42),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(0,59,45,0.65),transparent_60%)]"
      />

      {/* Glowing Red Sun */}
      <motion.div
        style={{ y: sunY }}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] rounded-full bg-[radial-gradient(circle,rgba(225,29,50,0.45)_0%,rgba(225,29,50,0.16)_48%,transparent_74%)] blur-2xl animate-sun-pulse" />
      </motion.div>

      {/* Large Artistic Bangladesh Map Silhouette */}
      <motion.div
        style={{ y: mapY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4%] top-8 h-[460px] w-[390px] sm:h-[600px] sm:w-[510px] opacity-[0.14] text-[#D6AD60]"
      >
        <BangladeshMapSvg fill="currentColor" stroke="#E11D32" strokeWidth={1.2} />
      </motion.div>

      {/* Floating Atmospheric Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animationDelay: p.delay,
            }}
            className="absolute rounded-full animate-particle"
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D6AD60]/35 bg-[#003B2D]/70 px-4 py-1.5 text-xs sm:text-sm text-[#D6AD60]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E11D32]" />
            <span>১৬ ডিসেম্বর ১৯৭১ • মহান বিজয় দিবস ডিজিটাল স্টুডিও</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-display-bn text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.16] tracking-tight animate-light-sweep"
          >
            বিজয় আমাদের অহংকার
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="space-y-3"
          >
            <p className="text-lg sm:text-2xl font-medium leading-relaxed text-[#E7F0EC]">
              একটি পতাকা, একটি মানচিত্র, অগণিত আত্মত্যাগ — আমাদের বিজয়, আমাদের বাংলাদেশ।
            </p>
            <p className="font-sans-en text-sm sm:text-base tracking-wide text-[#B9CCC4]">
              Celebrating the spirit, sacrifice, and triumph of Bangladesh.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link
              href="/studio"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#E11D32] px-6 py-3.5 text-base font-semibold text-[#FFFDF7] shadow-lg shadow-[#E11D32]/25 hover:bg-[#c81629] transition-all hover:-translate-y-0.5"
            >
              <span>নিজের বিজয় কার্ড তৈরি করুন</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/history"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#D6AD60]/45 bg-[#003B2D]/60 px-6 py-3.5 text-base font-medium text-[#FFFDF7] hover:bg-[#006A4E]/50 transition-all"
            >
              <BookOpen className="h-4 w-4 text-[#D6AD60]" />
              <span>বিজয়ের ইতিহাস জানুন</span>
            </Link>
          </motion.div>

          {/* Quick Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 max-w-lg"
          >
            <div>
              <div className="font-display-bn text-2xl font-bold text-[#D6AD60]">১২০+</div>
              <div className="text-xs text-[#B9CCC4]">সৃজনশীল টেমপ্লেট</div>
            </div>
            <div>
              <div className="font-display-bn text-2xl font-bold text-[#FFFDF7]">১২টি</div>
              <div className="text-xs text-[#B9CCC4]">ঐতিহাসিক ইনফোগ্রাফিক</div>
            </div>
            <div>
              <div className="font-display-bn text-2xl font-bold text-[#E11D32]">১০০%</div>
              <div className="text-xs text-[#B9CCC4]">ব্রাউজারেই প্রাইভেট এডিটিং</div>
            </div>
          </motion.div>
        </div>

        {/* Right Visual Column — Waving Flag & Sun Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col items-center justify-center"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-[#D6AD60]/25 bg-[#003B2D]/40 p-6 sm:p-8 backdrop-blur-sm">
            <div className="absolute -top-3 left-6 rounded-full bg-[#E11D32] px-3 py-0.5 text-xs font-semibold text-[#FFFDF7] shadow">
              ১৬ ডিসেম্বর • ১৯৭১
            </div>

            <div className="relative flex items-center justify-center py-4">
              <div className="w-full max-w-[320px] shadow-2xl shadow-black/40 rounded overflow-hidden">
                <BangladeshFlagSvg animated={true} />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#B9CCC4]">
              <span>লাল-সবুজের গৌরবময় পতাকা</span>
              <Link href="/templates" className="text-[#D6AD60] hover:underline font-medium">
                টেমপ্লেট দেখুন →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#countdown"
        aria-label="নিচে স্ক্রল করুন"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs text-[#B9CCC4] hover:text-[#FFFDF7] transition-colors"
      >
        <span className="font-sans-en tracking-widest uppercase text-[10px]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#D6AD60]" />
      </a>
    </section>
  );
}
