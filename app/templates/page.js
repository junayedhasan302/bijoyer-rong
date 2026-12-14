import { Suspense } from "react";
import TemplateExplorer from "@/components/templates/TemplateExplorer";

export const metadata = {
  title: "টেমপ্লেট গ্যালারি (১২০+ ডিজাইন)",
  description:
    "বিজয় দিবসের শুভেচ্ছা কার্ড, পোস্টার, ফটো ফ্রেম, ফেসবুক কভার ও ইনফোগ্রাফিকের ১২০টিরও বেশি কাস্টমাইজেবল টেমপ্লেট।",
};

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D32]">
            টেমপ্লেট লাইব্রেরি • 120+ Templates
          </span>
          <h1 className="font-display-bn text-3xl sm:text-5xl font-bold">
            বিজয় দিবসের সৃজনশীল টেমপ্লেট গ্যালারি
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            ২০টি ক্যাটাগরি ও ৬টি ফরম্যাটে সাজানো ১২০টি ভিন্ন ভিন্ন ডিজাইন। পছন্দের টেমপ্লেট বেছে নিয়ে
            সরাসরি আপনার ছবি ও লেখা দিয়ে কাস্টমাইজ করুন।
          </p>
        </div>

        <Suspense fallback={<div className="py-12 text-center text-sm">টেমপ্লেট লোড হচ্ছে...</div>}>
          <TemplateExplorer />
        </Suspense>
      </div>
    </div>
  );
}
