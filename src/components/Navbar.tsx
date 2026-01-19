'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        scrolled ? 'bg-slate-950/80 backdrop-blur-md border-slate-800 py-4' : 'bg-transparent py-6',
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link
          href="/"
          className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600"
        >
          响指智能
        </Link>
        <div className="hidden md:flex gap-8 items-center text-slate-300">
          {/* <Link href="/#features" className="hover:text-cyan-400 transition-colors">GEO优势</Link>
          <Link href="/news" className="hover:text-cyan-400 transition-colors">行业资讯</Link>
          <Link href="/monitor" className="hover:text-cyan-400 transition-colors">信息监测</Link>
          <Link href="/#founders" className="hover:text-cyan-400 transition-colors">核心团队</Link> */}
          {/* <Link href="/" className="hover:text-cyan-400 transition-colors">GEO优势</Link> */}
          <Link href="/" className="hover:text-cyan-400 transition-colors">
            服务&产品
          </Link>
          <Link href="/news" className="hover:text-cyan-400 transition-colors">
            行业资讯
          </Link>
          <Link href="/monitor" className="hover:text-cyan-400 transition-colors">
            信息监测
          </Link>
          <Link href="/about" className="hover:text-cyan-400 transition-colors">
            关于我们
          </Link>
          <Link
            href="/#calculator"
            className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            POC测算
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
