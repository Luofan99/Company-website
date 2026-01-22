"use client";

import React, { useContext } from "react";
import { IndustryContext } from "@/app/products/layout";

export default function InsightsPage() {
  const { industry } = useContext(IndustryContext);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">洞察板 — 行业: {industry}</h3>
        <div className="text-xs text-white/60">关键词云 / 热门 Prompt / 证据点</div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <div className="text-sm text-white/60">洞察区（占位）</div>
        <div className="mt-4 text-white/70">可展示关键词云、证据采样、热门问法聚类等。</div>
      </div>
    </div>
  );
}
