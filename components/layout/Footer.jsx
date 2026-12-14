import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#071A15] text-[#FFFDF7]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#006A4E]">
                <span className="h-4 w-4 rounded-full bg-[#E11D32]" />
              </span>
              <div>
                <h2 className="font-display-bn text-xl font-bold">বিজয়ের রঙে — BIJOYER RONG</h2>
                <p className="font-sans-en text-xs uppercase tracking-[0.18em] text-[#D6AD60]">
                  16 December 1971 • Digital Victory Studio
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B9CCC4]">
              একটি পতাকা, একটি মানচিত্র, অগণিত আত্মত্যাগ — মহান বিজয় দিবস উপলক্ষে বাংলাদেশের ইতিহাস,
              শিল্প ও চেতনাকে ডিজিটাল মাধ্যমে উদযাপনের একটি উন্মুক্ত সৃজনশীল প্ল্যাটফর্ম।
            </p>
            <p className="text-xs text-[#D6AD60]/90">
              সকল ব্যক্তিগত ছবি সম্পূর্ণভাবে আপনার ব্রাউজারেই প্রসেস হয় — কোনো সার্ভারে আপলোড করা হয় না।
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D6AD60] mb-4">
              স্টুডিও ও রিসোর্স
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B9CCC4]">
              <li><Link href="/templates" className="hover:text-[#FFFDF7] transition-colors">টেমপ্লেট গ্যালারি (১০০+)</Link></li>
              <li><Link href="/studio" className="hover:text-[#FFFDF7] transition-colors">ডিজাইন স্টুডিও</Link></li>
              <li><Link href="/infographics" className="hover:text-[#FFFDF7] transition-colors">ইনফোগ্রাফিক ক্রিয়েটর</Link></li>
              <li><Link href="/wishes" className="hover:text-[#FFFDF7] transition-colors">শুভেচ্ছা ও বাণী</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D6AD60] mb-4">
              ইতিহাস ও তথ্য
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B9CCC4]">
              <li><Link href="/history" className="hover:text-[#FFFDF7] transition-colors">মুক্তিযুদ্ধের ইতিহাস</Link></li>
              <li><Link href="/#bangladesh-map" className="hover:text-[#FFFDF7] transition-colors">ঐতিহাসিক মানচিত্র</Link></li>
              <li><Link href="/#tribute-wall" className="hover:text-[#FFFDF7] transition-colors">শহীদ শ্রদ্ধাঞ্জলি</Link></li>
              <li><Link href="/about" className="hover:text-[#FFFDF7] transition-colors">প্ল্যাটফর্ম পরিচিতি</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#B9CCC4]">
          <p>
            © {new Date().getFullYear()} বিজয়ের রঙে (Bijoyer Rong) — বাংলাদেশের মহান বিজয় দিবসের ডিজিটাল উদযাপন।
          </p>
          <p className="font-display-bn text-sm text-[#D6AD60]">
            স্বাধীন বাংলাদেশ • ১৬ ডিসেম্বর ১৯৭১
          </p>
        </div>
      </div>
    </footer>
  );
}
