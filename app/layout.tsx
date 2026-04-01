import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "GaMi — Live Trading Dashboard",
  description: "Real-time quantitative trading performance dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-[#0a0a0a] text-[#e8e8e8] antialiased min-h-screen">
        <Navbar />
        <main className="max-w-[1400px] mx-auto px-4 py-6 md:px-6">
          {children}
        </main>
      </body>
    </html>
  );
}
