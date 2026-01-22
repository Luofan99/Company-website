"use client";

import React, { useMemo, useState, useContext } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";
import { IndustryContext } from "@/app/products/layout";

type BrandRow = {
  rank: number;
  brand: string;
  volumeIndex: number;
  mentionRate: number;
  firstPosRate: number;
  positiveRate: number;
};

const MOCK_BRANDS: BrandRow[] = [
  { rank: 1, brand: "ZingNEX", volumeIndex: 92, mentionRate: 0.34, firstPosRate: 0.28, positiveRate: 0.71 },
  { rank: 2, brand: "BrandCo", volumeIndex: 78, mentionRate: 0.22, firstPosRate: 0.18, positiveRate: 0.62 },
  { rank: 3, brand: "Acme", volumeIndex: 55, mentionRate: 0.14, firstPosRate: 0.09, positiveRate: 0.48 },
  { rank: 4, brand: "NovaLabs", volumeIndex: 41, mentionRate: 0.09, firstPosRate: 0.06, positiveRate: 0.36 },
  { rank: 5, brand: "Krypton", volumeIndex: 29, mentionRate: 0.05, firstPosRate: 0.03, positiveRate: 0.22 },
];

const MOCK_TREND = Array.from({ length: 14 }).map((_, i) => ({
  day: `D${i + 1}`,
  volume: Math.round(40 + Math.sin(i / 2) * 18 + Math.random() * 10),
}));

export default function VolumePage() {
  const { industry } = useContext(IndustryContext);

  const [data] = useState<BrandRow[]>(MOCK_BRANDS);
  const [sortBy, setSortBy] = useState<keyof BrandRow | null>("volumeIndex");
  const [ascending, setAscending] = useState(false);
  const [selected, setSelected] = useState<BrandRow | null>(data[0]);

  const sorted = useMemo(() => {
    if (!sortBy) return data;
    const arr = [...data].sort((a, b) => {
      const av = a[sortBy] as never;
      const bv = b[sortBy] as never;
      if (av === bv) return 0;
      return ascending ? (av < bv ? -1 : 1) : av > bv ? -1 : 1;
    });
    return arr;
  }, [data, sortBy, ascending]);

  const toggleSort = (key: keyof BrandRow) => {
    if (sortBy === key) setAscending((s) => !s);
    else {
      setSortBy(key);
      setAscending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">声量排名榜 — 行业: {industry}</h3>
        <div className="text-xs text-white/60">Topic / Platform: 示例</div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-white/60">
                    <th className="py-2">#</th>
                    <th className="py-2">Brand</th>
                    <th className="py-2 cursor-pointer" onClick={() => toggleSort("volumeIndex")}>
                      声量指数 {sortBy === "volumeIndex" ? (ascending ? "↑" : "↓") : ""}
                    </th>
                    <th className="py-2 cursor-pointer" onClick={() => toggleSort("mentionRate")}>
                      提及率 {sortBy === "mentionRate" ? (ascending ? "↑" : "↓") : ""}
                    </th>
                    <th className="py-2 cursor-pointer" onClick={() => toggleSort("firstPosRate")}>
                      首位率 {sortBy === "firstPosRate" ? (ascending ? "↑" : "↓") : ""}
                    </th>
                    <th className="py-2 cursor-pointer" onClick={() => toggleSort("positiveRate")}>
                      正向率 {sortBy === "positiveRate" ? (ascending ? "↑" : "↓") : ""}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((r) => (
                    <tr
                      key={r.brand}
                      onClick={() => setSelected(r)}
                      className={cn(
                        "border-t border-white/6 hover:bg-white/3 cursor-pointer",
                        selected?.brand === r.brand ? "bg-white/5" : ""
                      )}
                    >
                      <td className="py-3">{r.rank}</td>
                      <td className="py-3">{r.brand}</td>
                      <td className="py-3">{r.volumeIndex}</td>
                      <td className="py-3">{(r.mentionRate * 100).toFixed(1)}%</td>
                      <td className="py-3">{(r.firstPosRate * 100).toFixed(1)}%</td>
                      <td className="py-3">{(r.positiveRate * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <div className="text-sm text-white/70 mb-3">声量趋势（示例）</div>
            <div style={{ width: "100%", height: 200 }}>
              <ResponsiveContainer>
                <AreaChart data={MOCK_TREND}>
                  <defs>
                    <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="day" tick={{ fill: "#fff" }} />
                  <YAxis tick={{ fill: "#fff" }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="volume" stroke="#06b6d4" fillOpacity={1} fill="url(#grad1)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-4">
            <div className="text-sm text-white/70">品牌声量概览</div>
            {selected ? (
              <div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/8 bg-black/30 p-4">
                    <div className="text-xs text-white/60">声量指数</div>
                    <div className="mt-2 text-2xl font-semibold text-white/90">{selected.volumeIndex}</div>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-black/30 p-4">
                    <div className="text-xs text-white/60">品牌提及率</div>
                    <div className="mt-2 text-2xl font-semibold text-white/90">
                      {(selected.mentionRate * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-black/30 p-4">
                    <div className="text-xs text-white/60">首位排行率</div>
                    <div className="mt-2 text-2xl font-semibold text-white/90">
                      {(selected.firstPosRate * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-black/30 p-4">
                    <div className="text-xs text-white/60">正向提及率</div>
                    <div className="mt-2 text-2xl font-semibold text-white/90">
                      {(selected.positiveRate * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>

                <div className="mt-4 text-sm text-white/70">
                  {selected.brand} 在 AI 回答中的概览：在指定话题与平台下，{selected.brand} 出现频率为{" "}
                  {(selected.mentionRate * 100).toFixed(1)}%，被排在首位的概率为{" "}
                  {(selected.firstPosRate * 100).toFixed(1)}%。 情绪倾向为正向{" "}
                  {(selected.positiveRate * 100).toFixed(1)}%。
                </div>
              </div>
            ) : (
              <div className="text-sm text-white/60">请选择品牌查看概览。</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
