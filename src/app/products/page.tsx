"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import { GlobalTechBackground } from "@/components/landing/GlobalTechBackground";
import BrandVoiceSection from "./components/BrandVoiceSection";
import BrandPerformanceSection from "./components/BrandPerformanceSection";
import ContentAnalysisSection from "./components/ContentAnalysisSection";
import baijiuVoiceRankDataRaw from "../../../data/awareness_voice_rank_白酒_腾讯元宝_yuanbao.json";
import baijiuBassDemoRaw from "../../../data/bass_demo_白酒_腾讯元宝_yuanbao_茅台_汾酒_剑南春.json";

const MODEL_OPTIONS = ["腾讯元宝", "豆包", "DeepSeek", "文心一言", "通义千问", "Kimi"];
const SECTION_TABS = [
  { id: "insight", label: "品牌声量", icon: "📊" },
  { id: "cases", label: "品牌表现", icon: "📈" },
  { id: "reports", label: "内容分析", icon: "📝" },
] as const;

type SectionId = (typeof SECTION_TABS)[number]["id"];
type VoiceRankEntry = {
  voiceRank: number;
  brand: string;
  voiceIndex: number;
  mentionRate: number;
  top1Rate: number;
  positiveRate: number;
  negativeRate: number;
  totalMentionCount: number;
};

type BassDemoEntry = {
  brand: string;
  insights?: {
    keywords?: {
      positive?: Array<{ text: string; count: number }>;
      negative?: Array<{ text: string; count: number }>;
    };
    topPrompts?: Array<{ query: string; count: number }>;
  };
  evidence?: {
    categoryTags?: string[];
    uniqueSellingPoints?: string[];
    useCases?: string[];
  };
};

const baijiuVoiceRankData = baijiuVoiceRankDataRaw as {
  voiceRank: VoiceRankEntry[];
};
const baijiuBassDemoData = baijiuBassDemoRaw as {
  scores: BassDemoEntry[];
};

const MODEL_DATA_REGISTRY: Record<string, Record<string, { voiceRank: VoiceRankEntry[] }> | undefined> = {
  腾讯元宝: {
    白酒行业: baijiuVoiceRankData,
  },
};

export default function NewsPage() {
  const [preferredIndustry, setPreferredIndustry] = useState("");
  const [preferredBrand, setPreferredBrand] = useState("");
  const [activeModel, setActiveModel] = useState(MODEL_OPTIONS[0]);
  const [activeSection, setActiveSection] = useState<SectionId>("insight");

  const modelIndustryData = MODEL_DATA_REGISTRY[activeModel];
  const industryOptions = useMemo(() => Object.keys(modelIndustryData ?? {}), [modelIndustryData]);

  // 派生状态：如果用户偏好无效，则自动选择第一个
  const activeIndustry = useMemo(() => {
    if (!industryOptions.length) return "";
    return industryOptions.includes(preferredIndustry) ? preferredIndustry : industryOptions[0];
  }, [industryOptions, preferredIndustry]);

  const activeIndustryData = modelIndustryData?.[activeIndustry];
  const activeVoiceRank = activeIndustryData?.voiceRank ?? [];

  const brandOptions = useMemo(() => {
    return activeIndustryData?.voiceRank.map((item) => item.brand) ?? [];
  }, [activeIndustryData]);

  const topicOptions = useMemo(() => {
    return brandOptions.length ? [brandOptions[0]] : [];
  }, [brandOptions]);

  // 派生状态：如果用户偏好无效，则自动选择第一个
  const activeBrand = useMemo(() => {
    if (!topicOptions.length) return "";
    return topicOptions.includes(preferredBrand) ? preferredBrand : topicOptions[0];
  }, [topicOptions, preferredBrand]);

  const activeBassDemo =
    activeModel === "腾讯元宝" && activeIndustry === "白酒行业"
      ? baijiuBassDemoData.scores.find((item) => item.brand === activeBrand)
      : undefined;

  const canRenderSection = activeVoiceRank.length > 0 && Boolean(activeBrand);
  const sectionView = canRenderSection ? (
    activeSection === "insight" ? (
      <BrandVoiceSection brand={activeBrand} voiceRankData={activeVoiceRank} />
    ) : activeSection === "cases" ? (
      <BrandPerformanceSection brand={activeBrand} voiceRankData={activeVoiceRank} brandInsights={activeBassDemo} />
    ) : (
      <ContentAnalysisSection brand={activeBrand} brandInsights={activeBassDemo} />
    )
  ) : (
    <div className="relative rounded-2xl border border-white/12 bg-white/4 p-8 backdrop-blur text-center">
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.08),transparent_60%)]" />
      <div className="relative">
        <div className="text-sm text-white/50 mb-2">暂无可展示的数据</div>
        <div className="text-white/80">该大模型目前没有匹配的数据，请切换到&ldquo;腾讯元宝&rdquo;。</div>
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

                {/* Topic Selector */}
                <div>
                  <div className="flex items-center gap-2 text-sm text-white/50 mb-3">
                    <span className="h-1 w-1 rounded-full bg-indigo-400/60" />
                    选择话题
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {topicOptions.length <= 1 ? (
                      <span className="px-4 py-2 rounded-full text-xs border border-white/15 bg-white/5 text-white/70">
                        {topicOptions[0] ?? "暂无"}
                      </span>
                    ) : (
                      topicOptions.map((brand) => {
                        const isActive = brand === activeBrand;
                        return (
                          <button
                            key={brand}
                            type="button"
                            onClick={() => setPreferredBrand(brand)}
                            className={`px-4 py-2 rounded-full text-xs border transition-all duration-200 ${
                              isActive
                                ? "bg-indigo-500/15 border-indigo-400/60 text-indigo-200 shadow-[0_0_16px_rgba(99,102,241,0.15)]"
                                : "border-white/15 bg-white/5 text-white/70 hover:border-indigo-400/40 hover:text-indigo-200"
                            }`}
                          >
                            {brand}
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
                    {MODEL_OPTIONS.map((model) => {
                      const isActive = model === activeModel;
                      return (
                        <button
                          key={model}
                          type="button"
                          onClick={() => setActiveModel(model)}
                          className={`px-4 py-2 rounded-full text-xs border transition-all duration-200 ${
                            isActive
                              ? "bg-purple-500/15 border-purple-400/60 text-purple-200 shadow-[0_0_16px_rgba(168,85,247,0.15)]"
                              : "border-white/15 bg-white/5 text-white/70 hover:border-purple-400/40 hover:text-purple-200"
                          }`}
                        >
                          {model}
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
