"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Heart,
  Eye,
  Sparkles,
  X,
  SlidersHorizontal,
  ArrowUpRight,
} from "lucide-react";
import { TEMPLATES_DATA } from "@/data/templates/templates";
import { TEMPLATE_CATEGORIES, CANVAS_FORMATS } from "@/data/categories/categories";
import TemplateThumbnail from "./TemplateThumbnail";
import {
  getFavoriteTemplateIds,
  toggleFavoriteTemplateId,
  getRecentTemplateIds,
  addRecentTemplateId,
} from "@/lib/storage/localStore";
import { toBengaliDigits } from "@/lib/utils/bengali";

export default function TemplateExplorer() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [format, setFormat] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState(() => getFavoriteTemplateIds());
  const [recentIds, setRecentIds] = useState(() => getRecentTemplateIds());
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const filteredTemplates = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = TEMPLATES_DATA.filter((t) => {
      if (category !== "All" && t.category !== category) return false;
      if (format !== "All" && t.format !== format) return false;
      if (onlyFeatured && !t.featured) return false;
      if (onlyFavorites && !favorites.includes(t.id)) return false;
      if (q) {
        const match =
          t.title.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.format.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === "newest") {
      return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return [...list].sort((a, b) => b.popularity - a.popularity);
  }, [search, category, format, sortBy, onlyFeatured, onlyFavorites, favorites]);

  const recentTemplates = useMemo(() => {
    return recentIds
      .map((id) => TEMPLATES_DATA.find((t) => t.id === id))
      .filter(Boolean);
  }, [recentIds]);

  const handleToggleFav = (id) => {
    const updated = toggleFavoriteTemplateId(id);
    setFavorites(updated);
  };

  const handleOpenPreview = (t) => {
    addRecentTemplateId(t.id);
    setRecentIds(getRecentTemplateIds());
    setPreviewTemplate(t);
  };

  return (
    <div className="space-y-8">
      {/* Search & Controls Bar */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-6 space-y-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-12 items-center">
          <div className="relative md:col-span-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="টেমপ্লেট খুঁজুন (যেমন: পতাকা, ফটো ফ্রেম, ৭ই মার্চ)..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#006A4E]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="মাপ অনুযায়ী বাছাই"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2.5 text-sm focus:outline-none focus:border-[#006A4E]"
            >
              <option value="All">সকল মাপ</option>
              {Object.values(CANVAS_FORMATS).map((f) => (
                <option key={f.key} value={f.key}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="সাজানোর ধরন"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2.5 text-sm focus:outline-none focus:border-[#006A4E]"
            >
              <option value="popular">জনপ্রিয়</option>
              <option value="newest">সর্বশেষ</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyFeatured(!onlyFeatured)}
              className={`flex-1 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                onlyFeatured
                  ? "bg-[#E11D32] text-[#FFFDF7]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
              }`}
            >
              ফিচার্ড
            </button>
            <button
              type="button"
              onClick={() => setOnlyFavorites(!onlyFavorites)}
              aria-label="পছন্দের তালিকা"
              className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                onlyFavorites
                  ? "bg-[#006A4E] text-[#FFFDF7]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              <span>{toBengaliDigits(favorites.length)}</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <SlidersHorizontal className="h-4 w-4 text-[#D6AD60] shrink-0" />
          <button
            type="button"
            onClick={() => setCategory("All")}
            className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              category === "All"
                ? "bg-[#006A4E] text-[#FFFDF7]"
                : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            সকল ({toBengaliDigits(TEMPLATES_DATA.length)})
          </button>
          {TEMPLATE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                category === cat
                  ? "bg-[#006A4E] text-[#FFFDF7]"
                  : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Recently Viewed Strip */}
      {recentTemplates.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-[#D6AD60]">সম্প্রতি দেখা টেমপ্লেট</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {recentTemplates.map((t) => (
              <Link
                key={t.id}
                href={`/studio?template=${t.id}`}
                className="shrink-0 w-36 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 hover:border-[#D6AD60] transition-colors"
              >
                <div className="aspect-square rounded-lg overflow-hidden bg-[#071A15]">
                  <TemplateThumbnail template={t} />
                </div>
                <p className="mt-1.5 truncate text-xs font-medium">{t.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
        <span>
          মোট <strong className="text-[var(--text-primary)]">{toBengaliDigits(filteredTemplates.length)}</strong>টি টেমপ্লেট পাওয়া গেছে
        </span>
        {(category !== "All" || format !== "All" || search || onlyFeatured || onlyFavorites) && (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setFormat("All");
              setSearch("");
              setOnlyFeatured(false);
              setOnlyFavorites(false);
            }}
            className="text-xs font-semibold text-[#E11D32] hover:underline cursor-pointer"
          >
            ফিল্টার রিসেট করুন
          </button>
        )}
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12 text-center space-y-3">
          <p className="text-base font-medium">কোনো টেমপ্লেট পাওয়া যায়নি।</p>
          <p className="text-sm text-[var(--text-secondary)]">
            অন্য ক্যাটাগরি বা ফরম্যাট নির্বাচন করে দেখুন।
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTemplates.map((t) => {
            const isFav = favorites.includes(t.id);
            return (
              <article
                key={t.id}
                className="group flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden shadow-sm hover:border-[#D6AD60]/60 transition-all"
              >
                {/* Thumbnail Preview */}
                <div className="relative aspect-[4/3] bg-[#071A15] p-3 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
                    <TemplateThumbnail template={t} className="max-w-full max-h-full rounded shadow-md" />
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#071A15]/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
                    <button
                      type="button"
                      onClick={() => handleOpenPreview(t)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFDF7] px-3 py-2 text-xs font-semibold text-[#071A15] hover:bg-[#F5F0E6] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>প্রিভিউ</span>
                    </button>
                    <Link
                      href={`/studio?template=${t.id}`}
                      onClick={() => addRecentTemplateId(t.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D32] px-3 py-2 text-xs font-semibold text-[#FFFDF7] hover:bg-[#c81629]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>ছবি যোগ করুন</span>
                    </Link>
                  </div>

                  {/* Favorite Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleFav(t.id)}
                    aria-label="পছন্দের তালিকায় যোগ করুন"
                    className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#071A15]/75 text-[#FFFDF7] hover:bg-[#E11D32] transition-colors cursor-pointer"
                  >
                    <Heart className={`h-4 w-4 ${isFav ? "fill-[#E11D32] text-[#E11D32]" : ""}`} />
                  </button>
                </div>

                {/* Meta */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#D6AD60] font-medium">
                      <span className="truncate">{t.category}</span>
                      <span className="shrink-0">
                        {toBengaliDigits(t.width)}×{toBengaliDigits(t.height)}
                      </span>
                    </div>
                    <h3 className="font-display-bn text-base font-bold mt-1 line-clamp-1">
                      {t.title}
                    </h3>
                  </div>

                  <Link
                    href={`/studio?template=${t.id}`}
                    onClick={() => addRecentTemplateId(t.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-semibold hover:bg-[#006A4E] hover:text-[#FFFDF7] transition-colors"
                  >
                    <span>ছবি যোগ ও ডাউনলোড</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Preview Modal */}
      {previewTemplate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={previewTemplate.title}
        >
          <div className="relative w-full max-w-3xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 shadow-2xl space-y-5">
            <button
              type="button"
              onClick={() => setPreviewTemplate(null)}
              aria-label="বন্ধ করুন"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-secondary)] hover:bg-[#E11D32] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid gap-6 md:grid-cols-12 items-center">
              <div className="md:col-span-7 rounded-xl bg-[#071A15] p-4 flex items-center justify-center max-h-[60vh]">
                <TemplateThumbnail template={previewTemplate} className="max-h-[52vh] w-auto rounded" />
              </div>

              <div className="md:col-span-5 space-y-4">
                <span className="inline-block rounded-full bg-[#006A4E]/15 px-3 py-1 text-xs font-semibold text-[#006A4E] dark:text-[#D6AD60]">
                  {previewTemplate.category}
                </span>
                <h2 className="font-display-bn text-2xl font-bold">{previewTemplate.title}</h2>
                <p className="text-sm text-[var(--text-secondary)]">{previewTemplate.subtitle}</p>
                <div className="text-xs text-[var(--text-secondary)] space-y-1">
                  <div>ফরম্যাট: {previewTemplate.format}</div>
                  <div>মাপ: {previewTemplate.width} × {previewTemplate.height} px</div>
                </div>
                <Link
                  href={`/studio?template=${previewTemplate.id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D32] px-5 py-3 text-sm font-semibold text-[#FFFDF7] hover:bg-[#c81629] transition-colors"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>এই টেমপ্লেট কাস্টমাইজ করুন</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
