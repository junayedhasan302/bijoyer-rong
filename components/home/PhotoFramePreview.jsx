import Link from "next/link";
import { Camera, Frame, Sparkles } from "lucide-react";

const FRAME_TYPES = [
  {
    name: "বৃত্তাকার ফটো ফ্রেম",
    desc: "প্রোফাইল ছবি ও শুভেচ্ছা কার্ডের জন্য লাল-সবুজের বৃত্তাকার ফ্রেম।",
    badge: "Circular",
  },
  {
    name: "অলংকৃত বিজয় ফ্রেম",
    desc: "সোনালি বর্ডার ও শাপলা অলংকরণযুক্ত অভিজাত ফ্রেম।",
    badge: "Decorative",
  },
  {
    name: "জাতীয় পতাকা ফ্রেম",
    desc: "সবুজ ও লাল সূর্যের আবহে সাজানো দেশাত্মবোধক ফ্রেম।",
    badge: "Flag Theme",
  },
  {
    name: "বাংলা টাইপোগ্রাফি ফ্রেম",
    desc: "নিজের ছবি ও নামসহ বিজয়ের শুভেচ্ছা টাইপোগ্রাফি লেআউট।",
    badge: "Typography",
  },
];

export default function PhotoFramePreview() {
  return (
    <section className="py-16 sm:py-24 bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D32]">
              <Camera className="h-3.5 w-3.5" />
              ফটো ফ্রেম জেনারেটর • Photo Frame Studio
            </span>
            <h2 className="font-display-bn text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              নিজের ছবি দিয়ে বিজয় দিবসের ফ্রেম তৈরি করুন
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              আপনার নিজের ছবি আপলোড করে বৃত্তাকার, পতাকা-থিম বা ঐতিহাসিক পোস্টার ফ্রেমে বসিয়ে হাই-রেজোলিউশন ডাউনলোড করুন।
            </p>
          </div>
          <Link
            href="/studio?mode=photo-frame"
            className="inline-flex items-center gap-2 rounded-xl bg-[#006A4E] px-5 py-3 text-sm font-semibold text-[#FFFDF7] hover:bg-[#00553e] transition-colors shrink-0"
          >
            <Frame className="h-4 w-4" />
            <span>ফটো ফ্রেম স্টুডিও খুলুন</span>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FRAME_TYPES.map((item) => (
            <Link
              key={item.name}
              href="/templates?category=Photo%20Frames"
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 hover:border-[#E11D32]/50 transition-all hover:-translate-y-1"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#006A4E]/15 text-[#006A4E] dark:text-[#D6AD60] group-hover:bg-[#E11D32] group-hover:text-[#FFFDF7] transition-colors">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-sans-en text-[10px] font-semibold uppercase tracking-wider text-[#D6AD60]">
                {item.badge}
              </span>
              <h3 className="font-display-bn text-lg font-bold text-[var(--text-primary)] mt-1">
                {item.name}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
