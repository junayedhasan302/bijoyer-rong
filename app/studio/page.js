import { Suspense } from "react";
import DesignStudio from "@/components/editor/DesignStudio";

export const metadata = {
  title: "ডিজাইন স্টুডিও",
  description:
    "নিজের ছবি, বাংলা লেখা, পতাকা ও গ্রাফিক্স দিয়ে বিজয় দিবসের শুভেচ্ছা কার্ড ও পোস্টার তৈরি করুন।",
};

export default function StudioPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-[80vh] items-center justify-center text-sm text-[#D6AD60]">
          ডিজাইন স্টুডিও লোড হচ্ছে...
        </div>
      }
    >
      <DesignStudio />
    </Suspense>
  );
}
