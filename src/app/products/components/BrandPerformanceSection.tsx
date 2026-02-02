"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import ReactECharts from "echarts-for-react";

type BrandPerformanceSectionProps = {
  brand: string;
  voiceRankData: Array<{
    voiceRank: number;
    brand: string;
    voiceIndex?: number;
    mentionRate?: number;
    top1Rate?: number;
    positiveRate?: number;
    negativeRate?: number;
  }>;
  brandInsights?: {
    insights?: {
      keywords?: {
        positive?: Array<{ text: string; count: number }>;
        negative?: Array<{ text: string; count: number }>;
      };
      topPrompts?: Array<{ query: string; count: number }>;
    };
  };
};

const POSITIVE_WORDS = [
  { name: "品质", value: 14 },
  { name: "口碑", value: 12 },
  { name: "创新", value: 11 },
  { name: "设计感", value: 10 },
  { name: "服务", value: 9 },
  { name: "高端", value: 8 },
  { name: "体验", value: 8 },
  { name: "满意", value: 7 },
  { name: "推荐", value: 7 },
  { name: "安全", value: 6 },
];

const NEGATIVE_WORDS = [
  { name: "价格", value: 12 },
  { name: "等待", value: 10 },
  { name: "售后", value: 9 },
  { name: "库存", value: 8 },
  { name: "延迟", value: 8 },
  { name: "卡顿", value: 7 },
  { name: "不稳定", value: 7 },
  { name: "流程繁琐", value: 6 },
  { name: "客服慢", value: 6 },
  { name: "投诉", value: 5 },
];

const clampNumber = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const hashString = (input: string) => {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = Math.imul(31, hash) + input.charCodeAt(i);
  }
  return hash >>> 0;
};

const createSeededRng = (seed: number) => {
  let t = seed + 0x6d2b79f5;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
};

const buildRadarValues = (voiceIndex: number | undefined, seedLabel: string) => {
  const safeVoiceIndex = Math.max(0, voiceIndex ?? 0);
  const normalized = voiceIndex === undefined ? 0.55 : Math.min(1, Math.log10(safeVoiceIndex + 1) / 4);
  const base = 45 + normalized * 45;
  const rng = createSeededRng(hashString(`${seedLabel}-${safeVoiceIndex}`));

  return Array.from({ length: 6 }, () => {
    const jitter = (rng() - 0.5) * 18;
    return Math.round(clampNumber(base + jitter, 35, 98));
  });
};

const makeWordCloudOption = (words: Array<{ name: string; value: number }>, palette: string[]) => ({
  backgroundColor: "transparent",
  tooltip: { show: false },
  series: [
    {
      type: "wordCloud",
      gridSize: 6,
      sizeRange: [12, 36],
      rotationRange: [-15, 15],
      rotationStep: 15,
      shape: "circle",
      textStyle: {
        fontFamily: "inherit",
        color: () => palette[Math.floor(Math.random() * palette.length)],
      },
      emphasis: {
        focus: "self",
        textStyle: {
          shadowBlur: 6,
          shadowColor: "rgba(56, 189, 248, 0.6)",
        },
      },
      data: words,
    },
  ],
});

export default function BrandPerformanceSection({ brand, voiceRankData, brandInsights }: BrandPerformanceSectionProps) {
  const [wordCloudReady, setWordCloudReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    void import("echarts-wordcloud").then(() => {
      setWordCloudReady(true);
    });
  }, []);

  const currentBrand = useMemo(() => voiceRankData.find((item) => item.brand === brand), [brand, voiceRankData]);
  const formatPercent = (value?: number) => (value === undefined ? "--" : `${(value * 100).toFixed(1)}%`);
  const formatNumber = (value?: number, digits = 2) => (value === undefined ? "--" : value.toFixed(digits));
  const radarValues = useMemo(
    () => buildRadarValues(currentBrand?.voiceIndex, brand),
    [brand, currentBrand?.voiceIndex]
  );

  const radarOption = useMemo(
    () => ({
      backgroundColor: "transparent",
      radar: {
        indicator: [
          { name: "首位率\nFirst Rank", max: 100 },
          { name: "提及率\nMention Rate", max: 100 },
          { name: "品牌存在度\nBrand Presence", max: 100 },
          { name: "品牌相关性\nBrand Relatedness", max: 100 },
          { name: "品牌差异性指数\nBrand Differentiation", max: 100 },
          { name: "品牌声誉指数\nBrand Reputation", max: 100 },
        ],
        splitNumber: 4,
        radius: "58%",
        center: ["50%", "52%"],
        axisNameGap: 12,
        axisName: {
          color: "rgba(255,255,255,0.55)",
          fontSize: 11,
          lineHeight: 14,
        },
        splitLine: {
          lineStyle: {
            color: [
              "rgba(255,255,255,0.08)",
              "rgba(255,255,255,0.06)",
              "rgba(255,255,255,0.04)",
              "rgba(255,255,255,0.02)",
            ],
          },
        },
        splitArea: {
          areaStyle: {
            color: ["rgba(56,189,248,0.04)", "rgba(99,102,241,0.02)"],
          },
        },
        axisLine: {
          lineStyle: {
            color: "rgba(255,255,255,0.08)",
          },
        },
      },
      series: [
        {
          type: "radar",
          data: [
            {
              value: radarValues,
              name: `${brand}强度`,
              areaStyle: {
                color: "rgba(34, 211, 238, 0.2)",
              },
              lineStyle: {
                color: "#22d3ee",
                width: 2,
              },
              itemStyle: {
                color: "#22d3ee",
              },
            },
          ],
        },
      ],
    }),
    [brand, radarValues]
  );

  const positiveWords =
    brandInsights?.insights?.keywords?.positive?.map((item) => ({
      name: item.text,
      value: item.count,
    })) ?? POSITIVE_WORDS;
  const negativeWords =
    brandInsights?.insights?.keywords?.negative?.map((item) => ({
      name: item.text,
      value: item.count,
    })) ?? NEGATIVE_WORDS;

  const positiveWordOption = useMemo(
    () => makeWordCloudOption(positiveWords, ["#22d3ee", "#38bdf8", "#67e8f9", "#a5f3fc"]),
    [positiveWords]
  );
  const negativeWordOption = useMemo(
    () => makeWordCloudOption(negativeWords, ["#f43f5e", "#fb7185", "#fda4af", "#f97316"]),
    [negativeWords]
  );

  const metrics = [
    { label: "品牌排名", value: currentBrand ? String(currentBrand.voiceRank) : "--", color: "cyan" },
    { label: "声量", value: formatNumber(currentBrand?.voiceIndex), color: "indigo" },
    { label: "提及率", value: formatPercent(currentBrand?.mentionRate), color: "purple" },
    { label: "首位排行率", value: formatPercent(currentBrand?.top1Rate), color: "pink" },
    { label: "正向提及率", value: formatPercent(currentBrand?.positiveRate), color: "emerald" },
    { label: "负向提及率", value: formatPercent(currentBrand?.negativeRate), color: "rose" },
  ];

  return (
    <motion.div
      key={`${brand}-cases`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="h-7 w-1 rounded-full bg-linear-to-b from-indigo-400 to-purple-500" />
          <h2 className="text-2xl font-semibold text-white">{brand}品牌表现</h2>
        </div>
        <p className="text-white/60 ml-4">聚焦关键指标与核心渠道，观察品牌表现与转化效率。</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid md:grid-cols-3 xl:grid-cols-6 gap-4">
        {metrics.map((item) => (
          <div
            key={item.label}
            className="group relative rounded-xl border border-white/12 bg-white/4 p-4 backdrop-blur hover:border-white/20 transition-all duration-200"
          >
            <div className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.06),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="flex items-center gap-1.5 text-sm text-white/50 mb-2">
                <span
                  className={`h-1 w-1 rounded-full ${
                    item.color === "cyan"
                      ? "bg-cyan-400/60"
                      : item.color === "indigo"
                        ? "bg-indigo-400/60"
                        : item.color === "purple"
                          ? "bg-purple-400/60"
                          : item.color === "pink"
                            ? "bg-pink-400/60"
                            : item.color === "emerald"
                              ? "bg-emerald-400/60"
                              : "bg-rose-400/60"
                  }`}
                />
                {item.label}
              </div>
              <div
                className={`text-2xl font-semibold ${
                  item.color === "emerald" ? "text-emerald-400" : item.color === "rose" ? "text-rose-400" : "text-white"
                }`}
              >
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Radar Chart */}
        <div className="lg:col-span-1 relative rounded-2xl border border-white/12 bg-white/4 p-5 backdrop-blur">
          <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.06),transparent_60%)]" />
          <div className="relative">
            <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/60" />
              BASS品牌强度分数
            </div>
            <div className="rounded-xl border border-white/8 bg-black/30 p-2">
              <ReactECharts option={radarOption} style={{ height: 260 }} />
            </div>
          </div>
        </div>

        {/* Word Clouds */}
        <div className="lg:col-span-2 relative rounded-2xl border border-white/12 bg-white/4 p-5 backdrop-blur">
          <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_100%_0%,rgba(56,189,248,0.04),transparent_50%)]" />
          <div className="relative">
            <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60" />
              关键词云
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/8 bg-black/30 p-3">
                <div className="flex items-center gap-2 text-xs text-emerald-400 px-1 pb-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  正向关键词
                </div>
                {wordCloudReady ? (
                  <ReactECharts option={positiveWordOption} style={{ height: 220 }} />
                ) : (
                  <div className="h-55" />
                )}
              </div>
              <div className="rounded-xl border border-white/8 bg-black/30 p-3">
                <div className="flex items-center gap-2 text-xs text-rose-400 px-1 pb-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                  负向关键词
                </div>
                {wordCloudReady ? (
                  <ReactECharts option={negativeWordOption} style={{ height: 220 }} />
                ) : (
                  <div className="h-55" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
