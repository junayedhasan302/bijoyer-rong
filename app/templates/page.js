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
          <span className="inline-block text-xs font-semibold text-[#E11D32]">
            ১২০+ প্রস্তুত বিজয় দিবস টেমপ্লেট
          </span>
          <h1 className="font-display-bn text-3xl sm:text-5xl font-bold">
            বিজয় দিবসের টেমপ্লেট গ্যালারি
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            ২০টি বিভাগে সাজানো ১২০টি প্রস্তুত ডিজাইন। পছন্দের টেমপ্লেটে ক্লিক করে নিজের ছবি যোগ করুন
            এবং সাথে সাথেই ডাউনলোড করুন।
          </p>
        </div>

        <Suspense fallback={<div className="py-12 text-center text-sm">টেমপ্লেট লোড হচ্ছে...</div>}>
          <TemplateExplorer />
        </Suspense>
      </div>
    </div>
  );
}
