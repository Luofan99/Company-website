"use client";

import { motion } from "framer-motion";
import { MorphDotMapInteractive } from "./InsightToImpactDots";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-10">
          {/* <MorphDotMapInteractive
            width="100vw"
            height="100vh"
            count={400}
            spread={0.92}
            gridSteps={30}
            dotRadiusRange={[0.9, 2.2]}
            glow={{ enabled: true, blur: 1.6 }}
            fps={30}
          /> */}
        </div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px] z-0" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] z-0" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            重新定义品牌在
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              AI时代
            </span>
            的竞争力 <br />
          </h1>
          <h2 className="text-3xl md:text-5xl text-slate-400 mb-8">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              From Insight to Impact
            </span>
            {/* 的全链路能力 */}
          </h2>

          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            响指智能 GEO (Generative Engine Optimization) 服务， 帮助企业抢占 DeepSeek、豆包、元宝等 AI
            搜索引擎的流量高地。
          </p>

          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Insight → Understanding → Memory → Recommendation → Impact
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-cyan-500/25"
            >
              立即测算 POC 成本
            </button>
            <button
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 bg-slate-800/50 backdrop-blur border border-slate-700 rounded-full text-slate-200 font-bold text-lg hover:bg-slate-800 transition-colors"
            >
              了解更多
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
