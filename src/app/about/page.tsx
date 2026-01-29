"use client";

import Image from "next/image";
import Footer from "@/components/Footer";
import { GlobalTechBackground } from "@/components/landing/GlobalTechBackground";

const FOUNDERS = [
  {
    name: "陈柏文",
    title: "创始人 / CEO",
    focus: "战略、技术与商业增长方向",
    image: "/images/about/Bon.png",
  },
  {
    name: "赵允志",
    title: "联合创始人 / CTO",
    focus: "大模型工程与系统架构方向",
    image: "/images/about/Zhi.png",
  },
  {
    name: "闫艺铭",
    title: "联合创始人 / CSO",
    focus: "品牌策略、解决方案与行业生态方向",
    image: "/images/about/Yol.png",
  },
];

const ADVANTAGES = [
  {
    title: "技术可行性 × 商业必要性",
    description: "以第一性原理拆解 AI 机制，用可量化路径落地品牌价值。",
  },
  {
    title: "避免工程师思维的产品",
    description: "不堆功能，强调结构化洞察与可运营的增长策略。",
  },
  {
    title: "避免咨询师思维的产品",
    description: "不止停留在策略，具备工程落地与闭环优化能力。",
  },
];

const INDUSTRY_POINTS = [
  {
    title: "概念创新",
    description: "率先提出 BASS（Brand AI Strength Score）评估框架，为 GEO 领域建立首个量化标准。",
  },
  {
    title: "方法论输出",
    description: "通过白皮书与行业峰会输出 GEO 最佳实践，引领行业认知升级。",
  },
  {
    title: "生态构建",
    description: "连接品牌、AI 平台、内容创作者、数据供应商，打造 GEO 价值网络。",
  },
];

const WHY_CHOOSE = [
  {
    title: "唯一性",
    description: "行业首个 GEO 全链路解决方案，无同质化竞品。",
    icon: "◆",
  },
  {
    title: "专业性",
    description: "技术 × 战略双驱动，理解 AI 也理解品牌。",
    icon: "◈",
  },
  {
    title: "前瞻性",
    description: "基于对大模型演进的深刻洞察，提前布局未来竞争维度。",
    icon: "◇",
  },
  {
    title: "实战性",
    description: "从测量到优化的闭环体系，确保投入产出可追踪。",
    icon: "⬡",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-black text-white relative">
      {/* Global Tech Background */}
      <GlobalTechBackground />

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Section Background */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.12),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(99,102,241,0.12),transparent)]" />
          </div>

          {/* Top Scan Line */}
          <div className="pointer-events-none absolute left-6 right-6 top-24 z-20 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent overflow-hidden">
            <div className="absolute inset-0 animate-scan-line bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
          </div>

          <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
              <span className="tracking-wide">About ZingNEX / 关于我们</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400">
              技术与战略的双螺旋驱动
            </h1>

            <p className="mt-6 text-white/70 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
              <span className="text-white/90 font-medium">ZingNEX 响指智能</span>
              ：重新定义品牌在 AI 时代的竞争力，让品牌被 AI 理解、记忆并推荐。
            </p>

            {/* Decorative Line */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-300/30" />
              <span className="text-xs tracking-[0.3em] text-cyan-200/50">FROM INSIGHT TO IMPACT</span>
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-cyan-300/30" />
            </div>
          </div>
        </section>

        {/* Company Overview Section */}
        <section className="relative py-16">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Card */}
              <div className="lg:col-span-2 relative rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur shadow-[0_20px_80px_rgba(34,211,238,0.06)]">
                <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.08),transparent_55%)]" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-8 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500" />
                    <h2 className="text-2xl font-semibold text-white">公司概述</h2>
                  </div>
                  <p className="text-white/75 leading-relaxed mb-4">
                    ZingNEX
                    响指智能（上海响指智能信息科技有限公司）是领先的生成式引擎优化（GEO）解决方案提供商。公司成立于 AI
                    重塑信息传播的历史拐点，由来自互联网大模型公司的技术专家与顶级品牌咨询公司的战略顾问共同创立，形成了极具竞争力的
                    <span className="text-cyan-300/90">&ldquo;技术工程 × 商业策略双维驱动&rdquo;</span>基因。
                  </p>
                  <p className="text-white/60 leading-relaxed">
                    我们深信：在生成式 AI 成为流量入口的新时代，品牌竞争力的本质已从&ldquo;被搜索到&rdquo;转变为
                    <span className="text-white/80">&ldquo;被 AI 理解、记忆和推荐&rdquo;</span>
                    。ZingNEX 的使命是帮助品牌在这场范式转移中建立系统性的竞争优势。
                  </p>
                </div>
              </div>

              {/* Slogan Card */}
              <div className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur shadow-[0_20px_80px_rgba(99,102,241,0.06)]">
                <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_70%_30%,rgba(99,102,241,0.12),transparent_55%)]" />
                <div className="relative h-full flex flex-col justify-center">
                  <div className="text-[10px] uppercase tracking-[0.4em] text-indigo-300/70 mb-4">Brand Slogan</div>
                  <div className="text-2xl md:text-3xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400 mb-4">
                    From Insight to Impact.
                  </div>
                  <p className="text-white/60 leading-relaxed text-sm">
                    从洞察到影响，我们不仅帮助品牌看见 AI 时代的变化，更赋能品牌创造在 AI 世界的影响力。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founders Section */}
        <section className="relative py-16 overflow-hidden">
          {/* Section Background */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(180,200,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(180,200,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
          </div>

          <div className="relative z-10 container mx-auto px-6 max-w-6xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500" />
              <h2 className="text-2xl font-semibold text-white">创始团队</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FOUNDERS.map((founder) => (
                <div
                  key={founder.name}
                  className="group relative rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur hover:border-cyan-500/30 hover:shadow-[0_20px_60px_rgba(34,211,238,0.08)] transition-all duration-300"
                >
                  <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.06),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex flex-col items-center text-center">
                    {/* Avatar */}
                    <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/15 overflow-hidden mb-4 group-hover:border-cyan-500/30 transition-colors">
                      <Image src={founder.image} alt={founder.name} fill className="object-cover" />
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <h3 className="text-white font-semibold text-lg">{founder.name}</h3>
                    <p className="text-cyan-300/80 text-xs mt-1 tracking-wide">{founder.title}</p>
                    <div className="mt-4 h-px w-12 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <p className="text-white/55 text-sm mt-4">{founder.focus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team DNA Section */}
        <section className="relative py-16">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500" />
              <h2 className="text-2xl font-semibold text-white">团队基因</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Tech Dimension */}
              <div className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(56,189,248,0.12),transparent_50%)]" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    {/* <div className="h-10 w-10 rounded-xl border border-cyan-500/30 bg-cyan-500/10 grid place-items-center">
                      <span className="text-cyan-300 text-lg">⚡</span>
                    </div> */}
                    <h3 className="text-lg font-semibold text-white">技术维度</h3>
                  </div>
                  <ul className="space-y-3 text-white/70">
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400/60 shrink-0" />
                      <span>来自头部互联网公司和 AI 大模型团队的工程专家</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400/60 shrink-0" />
                      <span>深度理解 Transformer、RAG、RLHF 等 LLM 核心机制</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400/60 shrink-0" />
                      <span>从&ldquo;AI 如何工作&rdquo;的第一性原理推导 GEO 优化策略</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Strategy Dimension */}
              <div className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(99,102,241,0.12),transparent_50%)]" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    {/* <div className="h-10 w-10 rounded-xl border border-indigo-500/30 bg-indigo-500/10 grid place-items-center">
                      <span className="text-indigo-300 text-lg">🎯</span>
                    </div> */}
                    <h3 className="text-lg font-semibold text-white">战略维度</h3>
                  </div>
                  <ul className="space-y-3 text-white/70">
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-400/60 shrink-0" />
                      <span>来自国际顶级品牌咨询公司的战略顾问</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-400/60 shrink-0" />
                      <span>深谙品牌资产管理、市场定位、叙事构建等商业本质</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-400/60 shrink-0" />
                      <span>将技术能力转化为可衡量的商业价值</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Advantages */}
            <div className="grid gap-4 lg:grid-cols-3 mt-6">
              {ADVANTAGES.map((item, idx) => (
                <div
                  key={item.title}
                  className="relative rounded-xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur hover:border-white/20 transition-colors"
                >
                  <div className="text-[10px] text-cyan-300/60 tracking-widest mb-2">0{idx + 1}</div>
                  <h4 className="text-white font-medium mb-2">{item.title}</h4>
                  <p className="text-white/55 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industry Position Section */}
        <section className="relative py-16 overflow-hidden">
          {/* Section Background */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(217,70,239,0.08),transparent)]" />
          </div>

          <div className="relative z-10 container mx-auto px-6 max-w-6xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-1 rounded-full bg-gradient-to-b from-purple-400 to-pink-500" />
              <h2 className="text-2xl font-semibold text-white">行业地位</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {INDUSTRY_POINTS.map((item, idx) => (
                <div
                  key={item.title}
                  className="group relative rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_100%,rgba(217,70,239,0.08),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-300 font-mono text-lg mb-4">
                      0{idx + 1}
                    </div>
                    <h3 className="text-white font-semibold mb-3">{item.title}</h3>
                    <p className="text-white/55 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="relative py-16">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Mission */}
              <div className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(56,189,248,0.12),transparent_50%)]" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-8 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500" />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-cyan-300/60">Mission</div>
                      <h2 className="text-2xl font-semibold text-white">使命</h2>
                    </div>
                  </div>
                  <p className="text-lg text-white/80 leading-relaxed">
                    让每个品牌在 AI 时代都拥有<span className="text-cyan-300">&ldquo;被理解&rdquo;</span>的能力。
                  </p>
                </div>
              </div>

              {/* Vision */}
              <div className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,rgba(99,102,241,0.12),transparent_50%)]" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-8 w-1 rounded-full bg-gradient-to-b from-indigo-400 to-purple-500" />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-indigo-300/60">Vision</div>
                      <h2 className="text-2xl font-semibold text-white">愿景</h2>
                    </div>
                  </div>
                  <p className="text-lg text-white/80 leading-relaxed">
                    成为全球品牌在<span className="text-indigo-300">生成式 AI 生态</span>中不可或缺的战略伙伴。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="relative py-16 pb-24 overflow-hidden">
          {/* Bottom Scan Line */}
          <div className="pointer-events-none absolute left-6 right-6 bottom-16 z-20 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent overflow-hidden">
            <div className="absolute inset-0 animate-scan-line-delayed bg-gradient-to-r from-transparent via-indigo-300 to-transparent" />
          </div>

          <div className="relative z-10 container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_14px_rgba(217,70,239,0.6)]" />
                <span className="tracking-wide">Why ZingNEX / 选择我们</span>
              </div>
              <h2 className="text-3xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400">
                为什么选择 ZingNEX？
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {WHY_CHOOSE.map((item) => (
                <div
                  key={item.title}
                  className="group relative rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur hover:border-cyan-500/25 hover:shadow-[0_20px_60px_rgba(34,211,238,0.06)] transition-all duration-300"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/[0.04] to-indigo-500/[0.04] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex items-start gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 grid place-items-center text-white/60 group-hover:border-cyan-500/30 group-hover:text-cyan-300 transition-all">
                      <span className="text-xl">{item.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                      <p className="text-white/55 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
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
        .animate-scan-line-delayed {
          animation: scan-line 3s ease-in-out infinite;
          animation-delay: 1.5s;
        }
      `}</style>
    </main>
  );
}
