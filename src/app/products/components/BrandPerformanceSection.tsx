import { useMemo } from "react";
import { motion } from "framer-motion";
import ReactECharts from "echarts-for-react";
import "echarts-wordcloud";

type BrandPerformanceSectionProps = {
  brand: string;
  voiceRankData: Array<{
    voiceRank: number;
    brand: string;
    voiceIndex: number;
    mentionRate: number;
    top1Rate: number;
    positiveRate: number;
    negativeRate: number;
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
  const currentBrand = useMemo(() => voiceRankData.find((item) => item.brand === brand), [brand, voiceRankData]);
  const formatPercent = (value?: number) => (value === undefined ? "--" : `${(value * 100).toFixed(1)}%`);
  const formatNumber = (value?: number, digits = 2) => (value === undefined ? "--" : value.toFixed(digits));

  const radarOption = useMemo(
    () => ({
      backgroundColor: "transparent",
      radar: {
        indicator: [
          { name: "品牌认知", max: 100 },
          { name: "用户偏好", max: 100 },
          { name: "转化效率", max: 100 },
          { name: "口碑质量", max: 100 },
          { name: "内容表现", max: 100 },
          { name: "渠道覆盖", max: 100 },
        ],
        splitNumber: 4,
        axisName: {
          color: "#94a3b8",
          fontSize: 12,
        },
        splitLine: {
          lineStyle: {
            color: ["#1f2937", "#1f2937", "#1f2937", "#1f2937"],
          },
        },
        splitArea: {
          areaStyle: {
            color: ["rgba(15, 23, 42, 0.4)", "rgba(15, 23, 42, 0.2)"],
          },
        },
        axisLine: {
          lineStyle: {
            color: "#1f2937",
          },
        },
      },
      series: [
        {
          type: "radar",
          data: [
            {
              value: [86, 72, 78, 81, 69, 74],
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
    [brand]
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
    () => makeWordCloudOption(positiveWords, ["#22d3ee", "#38bdf8", "#67e8f9", "#bae6fd"]),
    [positiveWords]
  );
  const negativeWordOption = useMemo(
    () => makeWordCloudOption(negativeWords, ["#f43f5e", "#fb7185", "#fecdd3", "#f97316"]),
    [negativeWords]
  );

  return (
    <motion.div
      key={`${brand}-cases`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-semibold mb-2">{brand}品牌表现</h2>
        <p className="text-slate-400">聚焦关键指标与核心渠道，观察品牌表现与转化效率。</p>
      </div>

      <div className="grid md:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          {
            label: "品牌排名",
            value: currentBrand ? String(currentBrand.voiceRank) : "--",
          },
          {
            label: "声量",
            value: formatNumber(currentBrand?.voiceIndex),
          },
          {
            label: "提及率",
            value: formatPercent(currentBrand?.mentionRate),
          },
          {
            label: "首位排行率",
            value: formatPercent(currentBrand?.top1Rate),
          },
          {
            label: "正向提及率",
            value: formatPercent(currentBrand?.positiveRate),
          },
          {
            label: "负向提及率",
            value: formatPercent(currentBrand?.negativeRate),
          },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            <div className="text-sm text-slate-400">{item.label}</div>
            <div className="mt-2 text-2xl font-semibold text-slate-100">{item.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1 rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
          <div className="text-sm text-slate-400">品牌强度分数</div>
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-2">
            <ReactECharts option={radarOption} style={{ height: 260 }} />
          </div>
        </div>
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
          <div className="text-sm text-slate-400 mb-4">关键词云</div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2">
              <div className="text-xs text-emerald-300 px-2 pt-2">正向</div>
              <ReactECharts option={positiveWordOption} style={{ height: 220 }} />
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2">
              <div className="text-xs text-rose-300 px-2 pt-2">负向</div>
              <ReactECharts option={negativeWordOption} style={{ height: 220 }} />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
        <div className="text-sm text-slate-400 mb-4">热门资讯词条</div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {(brandInsights?.insights?.topPrompts ?? []).slice(0, 3).map((item) => (
            <div key={item.query} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="text-slate-100 font-medium">{item.query}</div>
              <div className="mt-3 text-xs text-slate-400">提及次数：{item.count}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
