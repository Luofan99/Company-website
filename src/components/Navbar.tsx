"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import NextImage from "next/image";

type NavItemProps = {
  href: string;
  en: string;
  zh: string;
  className?: string;
};

function NavItem({ href, en, zh, className = "" }: NavItemProps) {
  return (
    <Link
      href={href}
      className={[
        "group flex flex-col items-center gap-[2px]",
        "transition-colors hover:text-cyan-400",
        className,
      ].join(" ")}
    >
      {/* English (top) */}
      <span
        className={[
          "text-[11px] font-medium uppercase",
          "tracking-[0.2em]",
          "text-zinc-400 group-hover:text-cyan-400",
        ].join(" ")}
      >
        {en}
      </span>

      {/* Chinese (bottom) */}
      <span className="text-sm font-normal text-zinc-100 tracking-wide">{zh}</span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-slate-950/80 backdrop-blur-md border-slate-800 py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <NextImage
            src="/ZingNEX-logo-name.svg"
            alt="响指智能"
            width={120}
            height={40}
            priority
            className="object-contain"
            style={{ width: 120, height: 40 }}
          />
        </Link>
        <div className="hidden md:flex gap-8 items-center text-slate-300">
          {/* <Link href="/#features" className="hover:text-cyan-400 transition-colors">GEO优势</Link>
          <Link href="/news" className="hover:text-cyan-400 transition-colors">行业资讯</Link>
          <Link href="/monitor" className="hover:text-cyan-400 transition-colors">信息监测</Link>
          <Link href="/#founders" className="hover:text-cyan-400 transition-colors">核心团队</Link> */}
          {/* <Link href="/" className="hover:text-cyan-400 transition-colors">GEO优势</Link> */}
          <nav className="flex items-center gap-8">
            <NavItem href="/" en="ZingNEX" zh="响指智能" />
            <NavItem href="/products" en="Services & Products" zh="服务 · 产品" />
            <NavItem href="/news" en="Industry" zh="行业资讯" />
            <NavItem href="/#case" en="Case Studies" zh="用户案例" />
            <NavItem href="/about" en="About Us" zh="关于我们" />

            {/* CTA */}
            <Link
              href="/products"
              className={[
                "group relative px-6 py-2 rounded-full",
                "bg-gradient-to-r from-cyan-500 to-blue-600",
                "text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all",
                "flex flex-col items-center",
              ].join(" ")}
            >
              {/* <span className="text-[10px] tracking-[0.25em] uppercase opacity-80">
                Proof of Concept
              </span> */}
              <span className="text-sm font-medium">试试 ZingLens</span>
            </Link>
          </nav>
        </div>
      </div>
    </motion.nav>
  );
}
