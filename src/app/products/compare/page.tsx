"use client";

import React, { useContext } from "react";
import { IndustryContext } from "@/app/products/layout";

export default function ComparePage() {
  const { industry } = useContext(IndustryContext);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">竞品对比 — 行业: {industry}</h3>
        <div className="text-xs text-white/60">选择主品牌与竞品进行维度对比</div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <div className="text-sm text-white/60">对比视图（占位）</div>
        <div className="mt-4 text-white/70">这里可以实现多品牌对比表、并行雷达或差异条形图。</div>
      </div>
    </div>
  );
}
