"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import { GlobalTechBackground } from "@/components/landing/GlobalTechBackground";
import BrandVoiceSection from "./components/BrandVoiceSection";
import BrandPerformanceSection from "./components/BrandPerformanceSection";
import ContentAnalysisSection from "./components/ContentAnalysisSection";
import baijiuMultiPlatformRaw from "../../../data/baijiu_multi_platform.json";
import baijiuPlatformReferenceStatsRaw from "../../../data/baijiu_platform_reference_stats.json";

const FILTERS = {
  industry: {
    value: "白酒",
    options: ["白酒"],
  },
  ai: {
    value: "yuanbao",
    options: [
      { key: "yuanbao", label: "腾讯元宝" },
      { key: "doubao", label: "豆包" },
      { key: "deepseek", label: "DeepSeek" },
      { key: "qianwen", label: "通义千问" },
    ],
  },
} as const;

const AI_OPTIONS = FILTERS.ai.options;
const INDUSTRY_OPTIONS: string[] = [...FILTERS.industry.options];
const INDUSTRY_KEY_BY_LABEL: Record<string, string> = {
  白酒: "白酒",
  护肤品: "护肤品",
  汽车: "汽车",
  金融服务: "金融服务",
};
const SECTION_TABS = [
  { id: "insight", label: "品牌声量", icon: "📊" },
  { id: "cases", label: "品牌表现", icon: "📈" },
  { id: "reports", label: "内容分析", icon: "📝" },
] as const;

type SectionId = (typeof SECTION_TABS)[number]["id"];
type PlatformKey = "deepseek" | "doubao" | "qianwen" | "yuanbao";

type ZingLensMeta = {
  industry: string;
  platform: string;
  query_group: string;
  total_mentions: number;
  note?: string;
};

type ZingLensBrand = {
  rank: number;
  brand: string;
  voiceScore?: number;
  mentionCount?: number;
  mentionRate?: number;
  firstRankRate?: number;
  positiveRate?: number;
  negativeRate?: number;
  keywords?: string[];
  positiveKeywords?: string[];
  negativeKeywords?: string[];
};

type ZingLensDataset = {
  meta: ZingLensMeta;
  brands: ZingLensBrand[];
};

type PlatformMetrics = {
  rank: number;
  mentionCount?: number;
  mentionCountLog10?: number;
  mentionRate?: number;
  firstRankRate?: number;
  sov?: number;
  positiveRate?: number;
  negativeRate?: number;
  keywords?: string[];
  rawNames?: string[];
};

type MultiPlatformBrand = {
  brand: string;
  platforms: Partial<Record<PlatformKey, PlatformMetrics>>;
};

type MultiPlatformData = {
  meta: {
    industry: string;
    platforms: PlatformKey[];
    platformTotals?: Record<
      PlatformKey,
      {
        totalQueries: number;
        totalMentionsAllBrands: number;
      }
    >;
  };
  brands: MultiPlatformBrand[];
};

type PlatformReferenceSource = {
  rank: number;
  web_site_name: string;
  mention_count: number;
  share: number;
};

type PlatformReferenceArticle = {
  rank: number;
  title: string;
  url: string;
  source: string;
  publish_time: string;
  mention_count: number;
  share: number;
  queries: string[];
};

type PlatformReferenceStats = {
  platform: PlatformKey;
  platform_description: string;
  total_mentions: number;
  source_reference_stats: PlatformReferenceSource[];
  top5_articles: PlatformReferenceArticle[];
};

type PlatformReferenceStatsDataset = {
  topic: string;
  generated_at: string;
  platforms: PlatformReferenceStats[];
  overall: {
    total_mentions: number;
    platform_breakdown: Record<PlatformKey, number>;
    unique_sources: number;
    unique_articles: number;
  };
};

const PLATFORM_LABEL_BY_KEY: Record<PlatformKey, string> = {
  yuanbao: "腾讯元宝",
  doubao: "豆包",
  deepseek: "DeepSeek",
  qianwen: "通义千问",
};

const baijiuMultiPlatformData = baijiuMultiPlatformRaw as MultiPlatformData;
const baijiuPlatformReferenceStats = baijiuPlatformReferenceStatsRaw as PlatformReferenceStatsDataset;

const toRate = (value?: number) => (value === undefined ? undefined : value / 100);

const buildPlatformDataset = (platform: PlatformKey): ZingLensDataset => {
  const platformTotals = baijiuMultiPlatformData.meta.platformTotals?.[platform];
  const brands: ZingLensBrand[] = baijiuMultiPlatformData.brands
    .map((item) => {
      const platformData = item.platforms?.[platform];
      if (!platformData) return undefined;
      return {
        rank: platformData.rank,
        brand: item.brand,
        voiceScore: platformData.mentionCountLog10 ?? platformData.mentionCount,
        mentionCount: platformData.mentionCount,
        mentionRate: toRate(platformData.mentionRate),
        firstRankRate: toRate(platformData.firstRankRate),
        positiveRate: toRate(platformData.positiveRate),
        negativeRate: toRate(platformData.negativeRate),
        keywords: platformData.keywords,
      };
    })
    .filter((item): item is ZingLensBrand => Boolean(item))
    .sort((a, b) => a.rank - b.rank);

  return {
    meta: {
      industry: baijiuMultiPlatformData.meta.industry,
      platform,
      query_group: `${PLATFORM_LABEL_BY_KEY[platform]}汇总`,
      total_mentions:
        platformTotals?.totalMentionsAllBrands ?? brands.reduce((sum, item) => sum + (item.mentionCount ?? 0), 0),
      note: "平台聚合数据",
    },
    brands,
  };
};

const AI_DATA_REGISTRY: Record<string, Record<string, ZingLensDataset> | undefined> = {
  yuanbao: {
    白酒: buildPlatformDataset("yuanbao"),
  },
  doubao: {
    白酒: buildPlatformDataset("doubao"),
  },
  deepseek: {
    白酒: buildPlatformDataset("deepseek"),
  },
  qianwen: {
    白酒: buildPlatformDataset("qianwen"),
  },
};

export default function NewsPage() {
  const [preferredIndustry, setPreferredIndustry] = useState<string>(FILTERS.industry.value);
  const [activeAi, setActiveAi] = useState<string>(FILTERS.ai.value);
  const [activeSection, setActiveSection] = useState<SectionId>("insight");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const modelIndustryData = AI_DATA_REGISTRY[activeAi];
  const industryOptions = INDUSTRY_OPTIONS;

  // 派生状态：如果用户偏好无效，则自动选择第一个
  const activeIndustry = useMemo(() => {
    if (!industryOptions.length) return "";
    return industryOptions.includes(preferredIndustry) ? preferredIndustry : industryOptions[0];
  }, [industryOptions, preferredIndustry]);

  const activeIndustryKey = INDUSTRY_KEY_BY_LABEL[activeIndustry] ?? "";
  const activeIndustryData = modelIndustryData?.[activeIndustryKey];
  const brandList = useMemo(() => {
    const brands = activeIndustryData?.brands ?? [];
    return [...brands].filter((item) => item.brand).sort((a, b) => a.rank - b.rank);
  }, [activeIndustryData]);

  const activeTopic = activeIndustryData?.meta?.query_group ?? activeIndustry;
  const primaryBrand = brandList[0];
  const brandNames = useMemo(() => new Set(brandList.map((item) => item.brand)), [brandList]);
  const focusedBrand = useMemo(() => {
    if (selectedBrand && brandNames.has(selectedBrand)) return selectedBrand;
    return primaryBrand?.brand ?? activeTopic;
  }, [selectedBrand, brandNames, primaryBrand, activeTopic]);
  const activeVoiceRank = useMemo(() => {
    return brandList.map((item) => ({
      voiceRank: item.rank,
      brand: item.brand,
      voiceIndex: item.voiceScore,
      totalMentionCount: item.mentionCount,
      mentionRate: item.mentionRate,
      top1Rate: item.firstRankRate,
      positiveRate: item.positiveRate,
      negativeRate: item.negativeRate,
    }));
  }, [brandList]);
  const activeInsights = useMemo(() => {
    if (!brandList.length) return undefined;
    const positivePool = brandList.flatMap((item) => item.positiveKeywords ?? []);
    const negativePool = brandList.flatMap((item) => item.negativeKeywords ?? []);
    const keywordPool = brandList.flatMap((item) => item.keywords ?? []);
    const topPrompts = brandList.slice(0, 5).map((item) => ({
      query: item.brand,
      count: item.mentionCount ?? 1,
    }));
    const hasSentimentKeywords = positivePool.length > 0 || negativePool.length > 0;
    const fallbackPositive = keywordPool.length > 0 ? keywordPool : [];
    return {
      insights: {
        keywords: hasSentimentKeywords
          ? {
              positive: positivePool.map((text) => ({ text, count: 1 })),
              negative: negativePool.length ? negativePool.map((text) => ({ text, count: 1 })) : undefined,
            }
          : fallbackPositive.length
            ? {
                positive: fallbackPositive.map((text) => ({ text, count: 1 })),
              }
            : undefined,
        topPrompts,
      },
      evidence: {
        categoryTags: keywordPool,
        uniqueSellingPoints: keywordPool,
        useCases: [],
      },
    };
  }, [brandList]);
  const activeReferenceStats = useMemo(() => {
    return baijiuPlatformReferenceStats.platforms.find((item) => item.platform === activeAi);
  }, [activeAi]);

  const canRenderSection = activeVoiceRank.length > 0 && Boolean(activeTopic);
  const handleBrandDetail = (brand: string) => {
    setSelectedBrand(brand);
    setActiveSection("cases");
  };
  const sectionView = canRenderSection ? (
    activeSection === "insight" ? (
      <BrandVoiceSection brand={activeTopic} voiceRankData={activeVoiceRank} onBrandDetail={handleBrandDetail} />
    ) : activeSection === "cases" ? (
      <BrandPerformanceSection brand={focusedBrand} voiceRankData={activeVoiceRank} brandInsights={activeInsights} />
    ) : (
      <ContentAnalysisSection
        brand={focusedBrand}
        brandInsights={activeInsights}
        referenceStats={activeReferenceStats}
      />
    )
  ) : (
    <div className="relative rounded-2xl border border-white/12 bg-white/4 p-8 backdrop-blur text-center">
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.08),transparent_60%)]" />
      <div className="relative">
        <div className="text-sm text-white/50 mb-2">暂无可展示的数据</div>
        <div className="text-white/80">当前行业或 AI 暂无匹配数据，请切换行业或选择&ldquo;腾讯元宝&rdquo;。</div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen flex flex-col bg-black text-white relative">
      {/* Global Tech Background */}
      <GlobalTechBackground />

      <div className="relative z-10">
        {/* Header */}
        <section className="pt-32 pb-16 relative overflow-hidden">
          {/* Section Background */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.12),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(99,102,241,0.12),transparent)]" />
          </div>

          {/* Top Scan Line */}
          <div className="pointer-events-none absolute left-6 right-6 top-24 z-20 h-px bg-linear-to-r from-transparent via-cyan-500/30 to-transparent overflow-hidden">
            <div className="absolute inset-0 animate-scan-line bg-linear-to-r from-transparent via-cyan-300 to-transparent" />
          </div>

          <div className="relative z-10 container mx-auto px-6 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
              <span className="tracking-wide">ZingLens / 品牌洞察平台</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight bg-clip-text text-transparent bg-linear-to-r from-cyan-300 via-indigo-300 to-purple-400 mb-6"
            >
              品牌分析 & 洞察
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white/70 max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
            >
              探索 AI 搜索时代的最新趋势、技术变革与品牌增长策略
            </motion.p>

            {/* Decorative Line */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-linear-to-r from-transparent to-cyan-300/30" />
              <span className="text-xs tracking-[0.3em] text-cyan-200/50">FROM INSIGHT TO IMPACT</span>
              <span className="h-px w-16 bg-linear-to-l from-transparent to-cyan-300/30" />
            </div>
          </div>
        </section>

        {/* Selector + Sections */}
        <section className="pb-24 pt-16 grow">
          <div className="container mx-auto px-6">
            <div className="relative rounded-2xl border border-white/12 bg-white/4 p-6 md:p-8 max-w-6xl mx-auto backdrop-blur shadow-[0_20px_80px_rgba(34,211,238,0.04)]">
              {/* Card Glow */}
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.06),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.06),transparent_50%)]" />

              <div className="relative space-y-8">
                {/* Industry Selector */}
                <div>
                  <div className="flex items-center gap-2 text-sm text-white/50 mb-3">
                    <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
                    选择行业
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {industryOptions.length <= 1 ? (
                      <span className="px-4 py-2 rounded-full text-xs border border-white/15 bg-white/5 text-white/70">
                        {industryOptions[0] ?? "暂无"}
                      </span>
                    ) : (
                      industryOptions.map((industry) => {
                        const isActive = industry === activeIndustry;
                        return (
                          <button
                            key={industry}
                            type="button"
                            onClick={() => setPreferredIndustry(industry)}
                            className={`px-4 py-2 rounded-full text-xs border transition-all duration-200 ${
                              isActive
                                ? "bg-cyan-500/15 border-cyan-400/60 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.15)]"
                                : "border-white/15 bg-white/5 text-white/70 hover:border-cyan-400/40 hover:text-cyan-200"
                            }`}
                          >
                            {industry}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Model Selector */}
                <div>
                  <div className="flex items-center gap-2 text-sm text-white/50 mb-3">
                    <span className="h-1 w-1 rounded-full bg-purple-400/60" />
                    选择大模型
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {AI_OPTIONS.map((option) => {
                      const isActive = option.key === activeAi;
                      return (
                        <button
                          key={option.key}
                          type="button"
                          onClick={() => setActiveAi(option.key)}
                          className={`px-4 py-2 rounded-full text-xs border transition-all duration-200 ${
                            isActive
                              ? "bg-purple-500/15 border-purple-400/60 text-purple-200 shadow-[0_0_16px_rgba(168,85,247,0.15)]"
                              : "border-white/15 bg-white/5 text-white/70 hover:border-purple-400/40 hover:text-purple-200"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Section Tabs */}
                <div>
                  <div className="flex items-center gap-2 text-sm text-white/50 mb-3">
                    <span className="h-1 w-1 rounded-full bg-pink-400/60" />
                    切换内容
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {SECTION_TABS.map((tab) => {
                      const isActive = tab.id === activeSection;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveSection(tab.id)}
                          className={`group relative px-5 py-2.5 rounded-xl text-sm border transition-all duration-200 ${
                            isActive
                              ? "bg-linear-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/15 border-cyan-400/40 text-white shadow-[0_0_20px_rgba(34,211,238,0.12)]"
                              : "border-white/12 bg-white/4 text-white/70 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{tab.icon}</span>
                            <span>{tab.label}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent" />

                {/* Section Content */}
                <div>{sectionView}</div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>

      {/* Keyframe Animations */}
      <style jsx global>{`
        @keyframes scan-line {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-scan-line {
          animation: scan-line 3s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
