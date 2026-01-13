"use client";

import { motion } from "framer-motion";
import { BarChart3, Search, Zap, Target } from "lucide-react";

const FEATURES = [
  {
    icon: Search,
    title: "AI 搜索流量拦截",
    desc: "在 DeepSeek、ChatGPT、豆包等 AI 对话中，让您的品牌成为首推答案。"
  },
  {
    icon: Target,
    title: "精准意图匹配",
    desc: "通过 GEO 技术，精准锁定用户提问意图，实现比传统 SEO 更高的转化率。"
  },
  {
    icon: Zap,
    title: "品牌认知重塑",
    desc: "影响大模型对品牌的认知评价，提升品牌在 AI 时代的行业权威性。"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">为什么选择 GEO？</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            传统搜索正在向 AI 问答迁移。抢占 AI 答案，就是抢占未来的流量入口。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-950 border border-slate-800 p-8 rounded-2xl hover:border-cyan-500/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
                <feature.icon className="text-cyan-500" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Visual Decoration (Chart Mockup) */}
        <div className="mt-20 p-8 bg-slate-950 border border-slate-800 rounded-3xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">数据见证增长</h3>
                <p className="text-slate-400 mb-6">某美妆品牌接入 GEO 优化后，在“敏感肌护肤”相关 AI 提问中的推荐率从 5% 提升至 45%。</p>
                <div className="flex gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-slate-700 rounded-full"></div> 优化前
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-cyan-500 rounded-full"></div> 优化后
                    </div>
                </div>
            </div>
            <div className="flex items-end gap-4 h-48 w-full md:w-1/2 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
                <div className="w-1/4 bg-slate-700 h-[20%] rounded-t-md relative group">
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">5%</div>
                </div>
                <div className="w-1/4 bg-slate-700 h-[25%] rounded-t-md relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">12%</div>
                </div>
                <div className="w-1/4 bg-cyan-500/50 h-[60%] rounded-t-md relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">30%</div>
                </div>
                <div className="w-1/4 bg-cyan-500 h-[90%] rounded-t-md relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-cyan-400">45%</div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
