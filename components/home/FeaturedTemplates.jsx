import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { TEMPLATES_DATA } from "@/data/templates/templates";
import TemplateThumbnail from "@/components/templates/TemplateThumbnail";

export default function FeaturedTemplates() {
  const featured = TEMPLATES_DATA.filter((t) => t.featured).slice(0, 8);

  return (
    <section className="py-16 sm:py-24 bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D32]">
              <Sparkles className="h-3.5 w-3.5" />
              নির্বাচিত ডিজাইন • Featured Templates
            </span>
            <h2 className="font-display-bn text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              ১২০+ কাস্টমাইজেবল বিজয় দিবস টেমপ্লেট
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              শুভেচ্ছা কার্ড, পোস্টার, ফেসবুক কভার, স্টোরি ও ইনফোগ্রাফিক — যেকোনো ডিজাইন বেছে নিয়ে
              স্টুডিওতে নিজের মতো সাজিয়ে নিন।
            </p>
          </div>
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[#D6AD60] transition-colors shrink-0"
          >
            <span>সকল টেমপ্লেট দেখুন</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((t) => (
            <Link
              key={t.id}
              href={`/studio?template=${t.id}`}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden hover:border-[#E11D32]/50 transition-all hover:-translate-y-1 shadow-sm"
            >
              <div className="aspect-[4/3] bg-[#071A15] p-3 flex items-center justify-center overflow-hidden">
                <TemplateThumbnail
                  template={t}
                  className="max-w-full max-h-full rounded transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <div className="text-[11px] font-medium text-[#D6AD60] truncate">
                  {t.category}
                </div>
                <h3 className="font-display-bn text-base font-bold mt-0.5 line-clamp-1">
                  {t.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
