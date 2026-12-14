import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata = {
  title: {
    default: "বিজয়ের রঙে | বাংলাদেশের বিজয় দিবস ১৬ ডিসেম্বর",
    template: "%s | বিজয়ের রঙে",
  },
  description:
    "বাংলাদেশের মহান বিজয় দিবস উদযাপন করুন নিজের মতো করে। তৈরি করুন সুন্দর বিজয় দিবসের শুভেচ্ছা কার্ড, পোস্টার ও ইনফোগ্রাফিক।",
  keywords: [
    "বিজয় দিবস",
    "১৬ ডিসেম্বর",
    "বিজয়ের রঙে",
    "Bijoyer Rong",
    "Bangladesh Victory Day",
    "Victory Day Card Maker",
    "16 December 1971",
    "মুক্তিযুদ্ধ ইনফোগ্রাফিক",
  ],
  openGraph: {
    title: "বিজয়ের রঙে | বাংলাদেশের বিজয় দিবস ১৬ ডিসেম্বর",
    description:
      "বাংলাদেশের মহান বিজয় দিবস উদযাপন করুন নিজের মতো করে। তৈরি করুন সুন্দর বিজয় দিবসের শুভেচ্ছা কার্ড, পোস্টার ও ইনফোগ্রাফিক।",
    type: "website",
    locale: "bn_BD",
    siteName: "বিজয়ের রঙে — Bijoyer Rong",
  },
  twitter: {
    card: "summary_large_image",
    title: "বিজয়ের রঙে | বাংলাদেশের বিজয় দিবস ১৬ ডিসেম্বর",
    description:
      "বাংলাদেশের মহান বিজয় দিবস উদযাপন করুন নিজের মতো করে। তৈরি করুন শুভেচ্ছা কার্ড, পোস্টার ও ইনফোগ্রাফিক।",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#E11D32] selection:text-[#FFFDF7]">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
