"use client";

import React, { createContext, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const IndustryContext = createContext({ industry: "All", setIndustry: (s: string) => {} });

const INDUSTRIES = ["All", "Retail", "Finance", "Healthcare", "Tech"];

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  const [industry, setIndustry] = useState("All");

  return (
    <IndustryContext.Provider value={{ industry, setIndustry }}>
      <div className="min-h-screen flex flex-col bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Brand Intelligence</h2>

            <div className="flex items-center gap-3">
              <nav className="flex items-center gap-2">
                <Link className="px-3 py-2 rounded-lg bg-white/5" href="/products/volume">
                  Volume
                </Link>
                <Link className="px-3 py-2 rounded-lg bg-white/5" href="/products/bass">
                  BASS
                </Link>
                <Link className="px-3 py-2 rounded-lg bg-white/5" href="/products/compare">
                  Compare
                </Link>
                <Link className="px-3 py-2 rounded-lg bg-white/5" href="/products/insights">
                  Insights
                </Link>
              </nav>

              <div className="ml-4">
                <label className="text-xs text-white/60 mr-2">行业</label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="rounded-md bg-white/5 px-3 py-1 text-sm"
                >
                  {INDUSTRIES.map((i) => (
                    <option key={i} value={i} className="bg-slate-900">
                      {i}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <main className="mx-auto max-w-6xl px-6 pb-12 flex-1">{children}</main>

        <Footer />
      </div>
    </IndustryContext.Provider>
  );
}
