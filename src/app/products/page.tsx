"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import BrandVoiceSection from "./components/BrandVoiceSection";
import BrandPerformanceSection from "./components/BrandPerformanceSection";
import ContentAnalysisSection from "./components/ContentAnalysisSection";
import voiceRankDataRaw from "../../../data/awareness_voice_rank_水饮行业_100_yuanbao.json";
import baijiuVoiceRankDataRaw from "../../../data/awareness_voice_rank_白酒_腾讯元宝_yuanbao.json";
import baijiuBassDemoRaw from "../../../data/bass_demo_白酒_腾讯元宝_yuanbao_茅台_汾酒_剑南春.json";

const INDUSTRIES = ["水饮行业", "白酒行业", "零食", "美妆", "家电"];
const FALLBACK_BRANDS = ["品牌A", "品牌B", "品牌C", "品牌D", "品牌E"];
const SECTION_TABS = [
  { id: "insight", label: "品牌声量" },
  { id: "cases", label: "品牌表现" },
  { id: "reports", label: "内容分析" },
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

const waterVoiceRankData = voiceRankDataRaw as {
  voiceRank: VoiceRankEntry[];
};
const baijiuVoiceRankData = baijiuVoiceRankDataRaw as {
  voiceRank: VoiceRankEntry[];
};
const baijiuBassDemoData = baijiuBassDemoRaw as {
  scores: BassDemoEntry[];
};

const INDUSTRY_DATA_REGISTRY: Record<string, { voiceRank: VoiceRankEntry[] } | undefined> = {
  水饮行业: waterVoiceRankData,
  白酒行业: baijiuVoiceRankData,
  // 其他行业数据在 data 中补充后，注册到这里即可：
  // 乳制品: dairyVoiceRankData,
  // 零食: snackVoiceRankData,
};

export default function NewsPage() {
  const [activeIndustry, setActiveIndustry] = useState(INDUSTRIES[0]);
  const [activeBrand, setActiveBrand] = useState(FALLBACK_BRANDS[0]);
  const [activeSection, setActiveSection] = useState<SectionId>("insight");

  const getBrandOptions = (industry: string) => {
    const industryData = INDUSTRY_DATA_REGISTRY[industry];
    if (industryData) {
      return industryData.voiceRank.map((item) => item.brand);
    }
    return FALLBACK_BRANDS;
  };

  const activeIndustryData = INDUSTRY_DATA_REGISTRY[activeIndustry];
  const activeVoiceRank = activeIndustryData?.voiceRank ?? [];
  const activeBassDemo =
    activeIndustry === "白酒行业" ? baijiuBassDemoData.scores.find((item) => item.brand === activeBrand) : undefined;

  const brandOptions = useMemo(() => {
    return getBrandOptions(activeIndustry);
  }, [activeIndustry]);

  const sectionView =
    activeSection === "insight" ? (
      <BrandVoiceSection brand={activeBrand} voiceRankData={activeVoiceRank} />
    ) : activeSection === "cases" ? (
      <BrandPerformanceSection brand={activeBrand} voiceRankData={activeVoiceRank} brandInsights={activeBassDemo} />
    ) : (
      <ContentAnalysisSection brand={activeBrand} brandInsights={activeBassDemo} />
    );

  return (
    <main className="min-h-screen flex flex-col bg-slate-950">
      {/* Header */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            品牌分析 & 洞察
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            探索 AI 搜索时代的最新趋势、技术变革与品牌增长策略
          </motion.p>
        </div>
      </section>

      {/* Selector + Sections */}
      <section className="pb-24 flex-grow">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-8 max-w-6xl mx-auto space-y-8">
            <div>
              <div className="text-sm text-slate-400 mb-3">选择行业</div>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((industry) => {
                  const isActive = industry === activeIndustry;
                  return (
                    <button
                      key={industry}
                      type="button"
                      onClick={() => {
                        setActiveIndustry(industry);
                        const nextBrands = getBrandOptions(industry);
                        setActiveBrand(nextBrands[0] ?? FALLBACK_BRANDS[0]);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs border transition ${
                        isActive
                          ? "bg-cyan-500/15 border-cyan-400 text-cyan-200"
                          : "border-slate-700 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200"
                      }`}
                    >
                      {industry}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-sm text-slate-400 mb-3">选择品牌</div>
              <div className="flex flex-wrap gap-2">
                {brandOptions.map((brand) => {
                  const isActive = brand === activeBrand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setActiveBrand(brand)}
                      className={`px-3 py-1.5 rounded-full text-xs border transition ${
                        isActive
                          ? "bg-cyan-500/15 border-cyan-400 text-cyan-200"
                          : "border-slate-700 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200"
                      }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-sm text-slate-400 mb-3">切换内容</div>
              <div className="flex flex-wrap gap-2">
                {SECTION_TABS.map((tab) => {
                  const isActive = tab.id === activeSection;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveSection(tab.id)}
                      className={`px-3 py-1.5 rounded-full text-xs border transition ${
                        isActive
                          ? "bg-cyan-500/15 border-cyan-400 text-cyan-200"
                          : "border-slate-700 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>{sectionView}</div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
