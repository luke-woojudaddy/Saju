import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Changed to Inter
import "./globals.css";

export const dynamic = 'force-dynamic';

const inter = Inter({ subsets: ["latin"] }); // Inter font

import GoogleAnalytics from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
  title: "SAJU & Destiny: Discover Your Soul's Map & Compatibility",
  description: "Experience authentic Korean Saju analysis. Unlock your spirit guardian and deep relationship insights with SAJU & Destiny.",
  verification: {
    google: "a_FttBziivE7zt-_KTiJ-fUwsYcvKXYKy8p_mDR4NoM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  console.log("🔌 SAJU & Destiny initialized");
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-[#F8FAFC] text-slate-800 selection:bg-indigo-100 selection:text-indigo-900`}>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
