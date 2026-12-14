import InfographicCreator from "@/components/infographic/InfographicCreator";

export const metadata = {
  title: "ইনফোগ্রাফিক ক্রিয়েটর",
  description:
    "১৯৭১-এর মুক্তিযুদ্ধ, ৭ই মার্চের ভাষণ, ১১টি সেক্টর ও ১৬ই ডিসেম্বরের প্রামাণ্য ইনফোগ্রাফিক তৈরি ও ডাউনলোড করুন।",
};

export default function InfographicsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D32]">
            ইনফোগ্রাফিক স্টুডিও • 12 Verified Historical Infographics
          </span>
          <h1 className="font-display-bn text-3xl sm:text-5xl font-bold">
            মুক্তিযুদ্ধ ও বিজয়ের ইনফোগ্রাফিক ক্রিয়েটর
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            প্রামাণ্য ঐতিহাসিক তথ্যের ওপর ভিত্তি করে তৈরি ১২টি ইনফোগ্রাফিক। যেকোনো শিরোনাম, বিবরণ ও
            রঙ পরিবর্তন করে হাই-রেজোলিউশন PNG বা PDF হিসেবে ডাউনলোড করুন।
          </p>
        </div>

        <InfographicCreator />
      </div>
    </div>
  );
}
