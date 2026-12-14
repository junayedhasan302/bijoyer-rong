"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Copy, Share2, Sparkles, Search, Edit3, Check } from "lucide-react";
import { WISH_CATEGORIES, WISHES_LIST } from "@/data/wishes/wishes";

export default function WishesPage() {
  const router = useRouter();
  const [category, setCategory] = useState("সকল বাণী");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [customTexts, setCustomTexts] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  const filtered = useMemo(() => {
    return WISHES_LIST.filter((w) => {
      const matchCat = category === "সকল বাণী" || w.category === category;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.text.toLowerCase().includes(q) ||
        w.author.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [category, search]);

  const getText = (w) => customTexts[w.id] ?? w.text;

  const handleCopy = async (w) => {
    try {
      await navigator.clipboard.writeText(getText(w));
      setCopiedId(w.id);
      toast.success("শুভেচ্ছা বার্তাটি কপি করা হয়েছে!");
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      toast.error("কপি করা সম্ভব হয়নি।");
    }
  };

  const handleShare = async (w) => {
    const text = getText(w);
    if (navigator.share) {
      try {
        await navigator.share({ title: w.title, text });
      } catch {}
    } else {
      handleCopy(w);
    }
  };

  const handleUseInStudio = (w) => {
    const encoded = encodeURIComponent(getText(w));
    router.push(`/studio?wish=${encoded}`);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D32]">
            শুভেচ্ছা ও বাণী • Victory Day Wishes & Quotes
          </span>
          <h1 className="font-display-bn text-3xl sm:text-5xl font-bold">
            বিজয় দিবসের শুভেচ্ছা, বার্তা ও ঐতিহাসিক উদ্ধৃতি
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            যেকোনো বার্তা কপি করুন, নিজের মতো সম্পাদনা করুন অথবা সরাসরি ডিজাইন স্টুডিওর কার্ডে বসিয়ে নিন।
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="বার্তা বা উদ্ধৃতি খুঁজুন..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-10 pr-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[#006A4E]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {WISH_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#006A4E] text-[#FFFDF7]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Wishes Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12 text-center text-[var(--text-secondary)]">
            কোনো বার্তা পাওয়া যায়নি। অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন।
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((w) => {
              const isEditing = editingId === w.id;
              return (
                <article
                  key={w.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E11D32]/12 px-3 py-0.5 text-xs font-semibold text-[#E11D32]">
                        {w.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingId(isEditing ? null : w.id)}
                        className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>{isEditing ? "সম্পন্ন" : "সম্পাদনা"}</span>
                      </button>
                    </div>

                    <h2 className="font-display-bn text-xl font-bold">{w.title}</h2>

                    {isEditing ? (
                      <textarea
                        rows={4}
                        value={getText(w)}
                        onChange={(e) =>
                          setCustomTexts((prev) => ({ ...prev, [w.id]: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#006A4E] bg-[var(--bg-secondary)] p-3 text-sm leading-relaxed focus:outline-none"
                      />
                    ) : (
                      <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                        {getText(w)}
                      </p>
                    )}

                    <p className="text-xs font-medium text-[#D6AD60]">— {w.author}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => handleCopy(w)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium hover:border-[#006A4E] transition-colors cursor-pointer"
                    >
                      {copiedId === w.id ? <Check className="h-3.5 w-3.5 text-[#006A4E]" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedId === w.id ? "কপি হয়েছে" : "কপি"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(w)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium hover:border-[#006A4E] transition-colors cursor-pointer"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      <span>শেয়ার</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleUseInStudio(w)}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[#006A4E] px-3.5 py-1.5 text-xs font-semibold text-[#FFFDF7] hover:bg-[#00553e] transition-colors cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>স্টুডিওতে ব্যবহার করুন</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
