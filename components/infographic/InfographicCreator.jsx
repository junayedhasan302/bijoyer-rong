"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Sparkles, Download, RotateCcw, Palette, Edit3 } from "lucide-react";
import { INFOGRAPHIC_PRESETS } from "@/data/infographic-presets/infographics";
import { loadInfographicIntoFabric } from "@/lib/canvas/templateToFabric";
import { exportFabricCanvas } from "@/lib/export/canvasExport";

export default function InfographicCreator() {
  const [selectedId, setSelectedId] = useState(INFOGRAPHIC_PRESETS[0].id);
  const [edits, setEdits] = useState({});
  const [exporting, setExporting] = useState(false);

  const base = INFOGRAPHIC_PRESETS.find((x) => x.id === selectedId) || INFOGRAPHIC_PRESETS[0];
  const current = edits[selectedId] || base;

  const updateField = (field, value) => {
    setEdits((prev) => ({
      ...prev,
      [selectedId]: { ...current, [field]: value },
    }));
  };

  const updateItem = (idx, field, value) => {
    const nextItems = current.items.map((it, i) =>
      i === idx ? { ...it, [field]: value } : it
    );
    updateField("items", nextItems);
  };

  const handleReset = () => {
    setEdits((prev) => {
      const copy = { ...prev };
      delete copy[selectedId];
      return copy;
    });
    toast.success("ইনফোগ্রাফিকের মূল তথ্য পুনরুদ্ধার করা হয়েছে।");
  };

  const handleDirectExport = async (format = "png-hd") => {
    setExporting(true);
    try {
      const fabricMod = await import("fabric");
      const tempCanvasEl = document.createElement("canvas");
      const canvas = new fabricMod.Canvas(tempCanvasEl, { width: 1200, height: 1600 });
      await loadInfographicIntoFabric(fabricMod, canvas, current);
      await exportFabricCanvas({
        canvas,
        width: 1200,
        height: 1600,
        format,
        fileName: `${current.id}-infographic`,
      });
      canvas.dispose();
      toast.success("ইনফোগ্রাফিক ডাউনলোড সম্পন্ন হয়েছে!");
    } catch {
      toast.error("ইনফোগ্রাফিক এক্সপোর্ট করা যায়নি।");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Selector & Inline Editor */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-3">
          <h2 className="text-sm font-bold text-[#D6AD60]">১২টি ঐতিহাসিক ইনফোগ্রাফিক</h2>
          <div className="grid gap-2 max-h-64 overflow-y-auto pr-1">
            {INFOGRAPHIC_PRESETS.map((info, idx) => (
              <button
                key={info.id}
                type="button"
                onClick={() => setSelectedId(info.id)}
                className={`rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  selectedId === info.id
                    ? "bg-[#006A4E] text-[#FFFDF7]"
                    : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {idx + 1}. {info.title}
              </button>
            ))}
          </div>
        </div>

        {/* Inline Editor Controls */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E11D32]">
              <Edit3 className="h-3.5 w-3.5" />
              তথ্য ও রঙ সম্পাদনা করুন
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              রিসেট
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1">মূল শিরোনাম</label>
              <input
                type="text"
                value={current.title}
                onChange={(e) => updateField("title", e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">উপ-শিরোনাম</label>
              <input
                type="text"
                value={current.subtitle}
                onChange={(e) => updateField("subtitle", e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">অ্যাকসেন্ট রঙ</label>
                <input
                  type="color"
                  value={current.accent}
                  onChange={(e) => updateField("accent", e.target.value)}
                  className="h-9 w-full rounded cursor-pointer bg-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">পটভূমির রঙ</label>
                <input
                  type="color"
                  value={current.bg}
                  onChange={(e) => updateField("bg", e.target.value)}
                  className="h-9 w-full rounded cursor-pointer bg-transparent"
                />
              </div>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1 pt-2 border-t border-[var(--border-subtle)]">
              {current.items.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={item.date}
                      onChange={(e) => updateItem(idx, "date", e.target.value)}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={item.heading}
                      onChange={(e) => updateItem(idx, "heading", e.target.value)}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-semibold"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={item.desc}
                    onChange={(e) => updateItem(idx, "desc", e.target.value)}
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Live Infographic Preview & Actions */}
      <div className="lg:col-span-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={exporting}
              onClick={() => handleDirectExport("png-hd")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#E11D32] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFDF7] hover:bg-[#c81629] transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>{exporting ? "তৈরি হচ্ছে..." : "হাই-রেজোলিউশন PNG ডাউনলোড"}</span>
            </button>
            <button
              type="button"
              disabled={exporting}
              onClick={() => handleDirectExport("pdf")}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-xs sm:text-sm font-semibold hover:border-[#D6AD60] transition-colors cursor-pointer"
            >
              <span>PDF ডাউনলোড</span>
            </button>
          </div>

          <Link
            href={`/studio?infographic=${selectedId}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#006A4E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFDF7] hover:bg-[#00553e] transition-colors"
          >
            <Palette className="h-4 w-4" />
            <span>স্টুডিওতে সম্পূর্ণ এডিট করুন</span>
          </Link>
        </div>

        {/* Live Poster Card Preview */}
        <div
          style={{
            background: `linear-gradient(155deg, ${current.bg} 0%, #003B2D 100%)`,
          }}
          className="rounded-2xl border border-[#D6AD60]/35 p-6 sm:p-10 text-[#FFFDF7] shadow-2xl space-y-8 relative overflow-hidden"
        >
          <div
            style={{ backgroundColor: current.accent }}
            className="absolute inset-x-0 top-0 h-2.5"
          />

          <div className="space-y-2 pt-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#D6AD60]">
              <Sparkles className="h-3.5 w-3.5" />
              প্রামাণ্য ঐতিহাসিক ইনফোগ্রাফিক
            </span>
            <h3 className="font-display-bn text-2xl sm:text-4xl font-bold leading-tight">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-[#D8E5DF]">{current.subtitle}</p>
          </div>

          <div className="relative border-l-2 border-[#D6AD60]/60 pl-6 space-y-5">
            {current.items.map((item, idx) => (
              <div
                key={idx}
                className="relative rounded-xl border border-white/15 bg-white/5 p-4 sm:p-5 backdrop-blur-sm"
              >
                <span
                  style={{ backgroundColor: current.accent }}
                  className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full ring-4 ring-[#071A15]"
                />
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="rounded bg-[#D6AD60]/20 px-2 py-0.5 text-xs font-bold text-[#D6AD60]">
                    {item.date}
                  </span>
                  <h4 className="font-display-bn text-lg font-bold">{item.heading}</h4>
                </div>
                <p className="text-xs sm:text-sm text-[#E2EFE9] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/15 pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B9CCC4]">
            <span>তথ্যসূত্র: {current.source}</span>
            <span className="text-[#D6AD60] font-semibold">বিজয়ের রঙে • ১৬ ডিসেম্বর ১৯৭১</span>
          </div>
        </div>
      </div>
    </div>
  );
}
