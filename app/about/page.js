import Link from "next/link";
import { Shield, Lock, Keyboard, Palette, ArrowRight } from "lucide-react";

export const metadata = {
  title: "আমাদের কথা | বিজয়ের রঙে",
  description: "বিজয়ের রঙে ডিজিটাল সৃজনশীল প্ল্যাটফর্ম সম্পর্কে বিস্তারিত তথ্য।",
};

export default function AboutPage() {
  const shortcuts = [
    { key: "Ctrl + Z", action: "পূর্বের ধাপে ফিরে যান (Undo)" },
    { key: "Ctrl + Y / Ctrl + Shift + Z", action: "পরের ধাপে যান (Redo)" },
    { key: "Ctrl + D", action: "নির্বাচিত লেয়ার ডুপ্লিকেট করুন" },
    { key: "Delete / Backspace", action: "নির্বাচিত লেয়ার মুছে ফেলুন" },
    { key: "Arrow Keys", action: "লেয়ার সূক্ষ্মভাবে সরান" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D32]">
            প্ল্যাটফর্ম পরিচিতি • About Bijoyer Rong
          </span>
          <h1 className="font-display-bn text-4xl sm:text-5xl font-bold">
            বিজয়ের রঙে — বাংলাদেশের বিজয় দিবস ক্রিয়েটিভ স্টুডিও
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            “বিজয়ের রঙে” হলো বাংলাদেশের মহান বিজয় দিবস (১৬ ডিসেম্বর) উদযাপনের জন্য নির্মিত একটি সম্পূর্ণ
            ব্রাউজার-ভিত্তিক ডিজিটাল ক্রিয়েটিভ স্টুডিও। এখানে কোনো নিবন্ধন বা লগইন ছাড়াই যে কেউ শুভেচ্ছা
            কার্ড, সোশ্যাল মিডিয়া পোস্টার, ফটো ফ্রেম এবং ঐতিহাসিক ইনফোগ্রাফিক তৈরি ও ডাউনলোড করতে পারেন।
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3">
            <Lock className="h-6 w-6 text-[#006A4E] dark:text-[#D6AD60]" />
            <h2 className="font-display-bn text-xl font-bold">সম্পূর্ণ গোপনীয়তা (Client-Side)</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              আপনার আপলোড করা ব্যক্তিগত ছবি ও ডিজাইন কখনোই কোনো বাহ্যিক সার্ভারে পাঠানো হয় না। সব কাজ
              আপনার নিজস্ব ব্রাউজারে সম্পন্ন হয় এবং অস্থায়ীভাবে লোকাল স্টোরেজে সংরক্ষিত থাকে।
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3">
            <Shield className="h-6 w-6 text-[#E11D32]" />
            <h2 className="font-display-bn text-xl font-bold">ঐতিহাসিক নির্ভুলতা</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              আমাদের ইতিহাস ও ইনফোগ্রাফিক অংশের প্রতিটি তথ্য প্রামাণ্য সূত্র থেকে যাচাইকৃত। কোনো
              অনির্ভরযোগ্য পরিসংখ্যান বা কল্পিত উদ্ধৃতি ব্যবহার করা হয়নি।
            </p>
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <Keyboard className="h-5 w-5 text-[#D6AD60]" />
            <h2 className="font-display-bn text-2xl font-bold">ডিজাইন স্টুডিও কীবোর্ড শর্টকাট</h2>
          </div>
          <div className="divide-y divide-[var(--border-subtle)]">
            {shortcuts.map((s) => (
              <div key={s.key} className="flex items-center justify-between py-3 text-sm">
                <span className="text-[var(--text-secondary)]">{s.action}</span>
                <kbd className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs font-semibold">
                  {s.key}
                </kbd>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E11D32] px-6 py-3 text-sm font-semibold text-[#FFFDF7] hover:bg-[#c81629] transition-colors"
          >
            <Palette className="h-4 w-4" />
            <span>ডিজাইন স্টুডিওতে যান</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3 text-sm font-semibold hover:border-[#D6AD60] transition-colors"
          >
            <span>১২০+ টেমপ্লেট দেখুন</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
