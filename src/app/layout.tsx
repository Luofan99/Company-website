import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "响指智能 - 让品牌被AI理解、记忆与推荐",
  description:
    "专业的 GEO (Generative Engine Optimization) 服务商，助您在 DeepSeek、豆包、腾讯元宝等 AI 搜索引擎中抢占首位推荐。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-50 selection:bg-cyan-500/30 selection:text-cyan-200`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
