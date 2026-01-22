"use client";

import React, { useContext } from "react";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { IndustryContext } from "@/app/products/layout";

const MOCK_RADAR = [
  { subject: "Presence", A: 78, fullMark: 100 },
  { subject: "Relevance", A: 71, fullMark: 100 },
  { subject: "Reputation", A: 66, fullMark: 100 },
  { subject: "Differentiation", A: 59, fullMark: 100 },
  { subject: "Consistency", A: 64, fullMark: 100 },
  { subject: "Authenticity", A: 70, fullMark: 100 },
];

export default function BassPage() {
  const { industry } = useContext(IndustryContext);

  const main = { name: "ZingNEX", total: 78 };
  const competitors = [
    { name: "BrandCo", total: 66 },
    { name: "Acme", total: 52 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">BASS 总览 — 行业: {industry}</h3>
        <div className="text-xs text-white/60">主品牌 + 竞品对比视图</div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-white/60">BASS 总分卡</div>
              <div className="text-3xl font-semibold">
                {main.name} — {main.total}/100
              </div>
              <div className="mt-2 text-sm text-white/70">6 维雷达评估</div>
            </div>
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={MOCK_RADAR}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#fff" }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name={main.name} dataKey="A" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4">
            {MOCK_RADAR.map((d) => (
              <div key={d.subject} className="rounded-xl border border-white/8 bg-black/30 p-4">
                <div className="text-xs text-white/60">{d.subject}</div>
                <div className="mt-2 text-xl font-semibold text-white/90">{d.A}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="text-xs text-white/60">竞品对比</div>
          <div className="mt-4 space-y-4">
            {[main, ...competitors].map((c) => (
              <div key={c.name} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <div>{c.name}</div>
                  <div className="font-medium">{c.total}</div>
                </div>
                <div className="h-2 w-full bg-white/6 rounded overflow-hidden">
                  <div style={{ width: `${c.total}%` }} className="h-full bg-cyan-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
