import Link from "next/link";

export default function TributeWall() {
  const tributes = [
    {
      title: "লাখো শহীদের আত্মত্যাগ",
      body: "১৯৭১ সালের মহান মুক্তিযুদ্ধে যাঁরা দেশের স্বাধীনতার জন্য অকাতরে প্রাণ দিয়েছেন, তাঁদের আত্মত্যাগেই রচিত হয়েছে আমাদের লাল-সবুজের মানচিত্র।",
    },
    {
      title: "বীর মুক্তিযোদ্ধাদের সাহস",
      body: "দেশের সর্বস্তরের মানুষ — ছাত্র, কৃষক, শ্রমিক, নারী ও সশস্ত্র বাহিনীর অকুতোভয় যোদ্ধাদের সম্মিলিত প্রতিরোধে অর্জিত হয়েছে চূড়ান্ত বিজয়।",
    },
    {
      title: "বুদ্ধিজীবী ও মা-বোনদের অবদান",
      body: "মুক্তিযুদ্ধে দেশের বরেণ্য বুদ্ধিজীবী ও অগণিত মা-বোনের অপরিসীম ত্যাগ বাঙালি জাতি চিরদিন গভীর শ্রদ্ধার সাথে স্মরণ করবে।",
    },
  ];

  return (
    <section id="tribute-wall" className="py-16 sm:py-24 bg-[#071A15] text-[#FFFDF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D6AD60]">
              শহীদ শ্রদ্ধাঞ্জলি • Memorial Tribute
            </span>
            <h2 className="font-display-bn text-3xl sm:text-4xl font-bold">
              বিনম্র শ্রদ্ধায় ১৯৭১-এর অমর শহীদগণ
            </h2>
            <p className="text-sm sm:text-base text-[#B9CCC4]">
              স্বাধীনতার সূর্যোদয়ের পেছনে যে অগণিত প্রাণ ও ত্যাগ রয়েছে, তাঁদের স্মৃতির প্রতি গভীর শ্রদ্ধা।
            </p>
          </div>

          {/* Dignified National Martyrs' Memorial Geometric Silhouette */}
          <svg
            viewBox="0 0 180 90"
            className="h-20 w-40 text-[#D6AD60]/80 shrink-0"
            aria-hidden="true"
          >
            <polygon points="90,8 78,86 102,86" fill="currentColor" opacity="0.95" />
            <polygon points="75,18 65,86 82,86" fill="currentColor" opacity="0.75" />
            <polygon points="105,18 98,86 115,86" fill="currentColor" opacity="0.75" />
            <polygon points="60,30 50,86 67,86" fill="currentColor" opacity="0.55" />
            <polygon points="120,30 113,86 130,86" fill="currentColor" opacity="0.55" />
            <polygon points="44,44 35,86 52,86" fill="currentColor" opacity="0.38" />
            <polygon points="136,44 128,86 145,86" fill="currentColor" opacity="0.38" />
            <rect x="20" y="86" width="140" height="3" fill="#E11D32" />
          </svg>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {tributes.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-[#D6AD60]/20 bg-[#003B2D]/35 p-6 sm:p-7 space-y-3"
            >
              <div className="h-1 w-10 rounded-full bg-[#E11D32]" />
              <h3 className="font-display-bn text-xl font-bold text-[#FFFDF7]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#B9CCC4]">{item.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-sm text-[#D6AD60]">
            শ্রদ্ধাঞ্জলি ও শুভেচ্ছা বার্তা দিয়ে নিজের কার্ড তৈরি করতে চাইলে স্টুডিও ব্যবহার করুন।
          </p>
          <Link
            href="/templates?category=%E0%A6%B6%E0%A6%B9%E0%A7%80%E0%A6%A6%E0%A6%A6%E0%A7%87%E0%A6%B0%20%E0%A6%B6%E0%A7%8D%E0%A6%B0%E0%A6%A6%E0%A7%8D%E0%A6%A7%E0%A6%BE%E0%A6%9E%E0%A7%8D%E0%A6%9C%E0%A6%B2%E0%A6%BF"
            className="rounded-xl border border-[#D6AD60]/40 px-5 py-2.5 text-sm font-medium text-[#FFFDF7] hover:bg-[#006A4E]/40 transition-colors"
          >
            শ্রদ্ধাঞ্জলি টেমপ্লেট দেখুন →
          </Link>
        </div>
      </div>
    </section>
  );
}
