import Footer from "@/components/Footer";

const FOUNDERS = [
  {
    name: "创始人 A",
    title: "联合创始人 / CEO",
    focus: "战略与商业增长方向",
  },
  {
    name: "创始人 B",
    title: "联合创始人 / CTO",
    focus: "大模型工程与系统架构方向",
  },
  {
    name: "创始人 C",
    title: "联合创始人 / CSO",
    focus: "品牌策略与行业生态方向",
  },
  {
    name: "创始人 D",
    title: "联合创始人 / COO",
    focus: "交付体系与运营管理方向",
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
  },
  {
    title: "专业性",
    description: "技术 × 战略双驱动，理解 AI 也理解品牌。",
  },
  {
    title: "前瞻性",
    description: "基于对大模型演进的深刻洞察，提前布局未来竞争维度。",
  },
  {
    title: "实战性",
    description: "从测量到优化的闭环体系，确保投入产出可追踪。",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-950">
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-170 h-170 bg-amber-500/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-96 h-px bg-linear-to-r from-transparent via-amber-300/60 to-transparent" />
        <div className="absolute top-28 left-1/2 -translate-x-1/2 w-64 h-px bg-linear-to-r from-transparent via-amber-200/50 to-transparent" />
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <p className="text-xs uppercase tracking-[0.45em] text-amber-300/80 mb-4">About ZingNEX</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">技术与战略的双螺旋驱动</h1>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            ZingNEX响指智能：重新定义品牌在 AI 时代的竞争力，让品牌被 AI 理解、记忆并推荐。
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto px-4 max-w-6xl grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 bg-slate-950/60 border border-amber-500/20 rounded-3xl p-8 shadow-[0_0_30px_rgba(251,191,36,0.08)]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
              <h2 className="text-2xl font-bold text-white">公司概述</h2>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              ZingNEX响指智能（上海响指智能信息科技有限公司）是领先的生成式引擎优化 （GEO）解决方案提供商。公司成立于 AI
              重塑信息传播的历史拐点，由来自互联网大模型公司的技术专家与顶级品牌咨询公司的战略顾问共同创立，形成了罕见的“技术工程
              × 商业策略双维驱动”基因。
            </p>
            <p className="text-slate-400 leading-relaxed">
              我们深信：在生成式 AI 成为流量入口的新时代，品牌竞争力的本质已从“被搜索到”转变为“被 AI
              理解、记忆和推荐”。ZingNEX 的使命是帮助品牌在这场范式转移中建立系统性的竞争优势。
            </p>
          </div>
          <div className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-8 shadow-[0_0_30px_rgba(251,191,36,0.08)]">
            <div className="text-xs uppercase tracking-[0.3em] text-amber-200/80 mb-3">口号</div>
            <div className="text-2xl font-semibold text-white mb-4">From Insight to Impact.</div>
            <p className="text-slate-400 leading-relaxed">
              ——从洞察到影响，我们不仅帮助品牌看见 AI 时代的变化，更赋能品牌创造在 AI 世界的影响力。
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
            <h2 className="text-2xl font-bold text-white">创始团队</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FOUNDERS.map((founder) => (
              <div
                key={founder.name}
                className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-6 flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-full bg-slate-900 border border-amber-500/30 flex items-center justify-center text-xs text-amber-200/70 mb-4">
                  头像占位
                </div>
                <h3 className="text-white font-semibold">{founder.name}</h3>
                <p className="text-amber-300 text-xs mt-1">{founder.title}</p>
                <p className="text-slate-400 text-sm mt-3">{founder.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
            <h2 className="text-2xl font-bold text-white">团队基因</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-8 space-y-4">
              <h3 className="text-lg font-semibold text-white">技术维度</h3>
              <ul className="space-y-3 text-slate-300">
                <li>来自头部互联网公司和 AI 大模型团队的工程专家</li>
                <li>深度理解 Transformer、RAG、RLHF 等 LLM 核心机制</li>
                <li>从“AI 如何工作”的第一性原理推导 GEO 优化策略</li>
              </ul>
            </div>
            <div className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-8 space-y-4">
              <h3 className="text-lg font-semibold text-white">战略维度</h3>
              <ul className="space-y-3 text-slate-300">
                <li>来自国际顶级品牌咨询公司的战略顾问</li>
                <li>深谙品牌资产管理、市场定位、叙事构建等商业本质</li>
                <li>将技术能力转化为可衡量的商业价值</li>
              </ul>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3 mt-6">
            {ADVANTAGES.map((item) => (
              <div key={item.title} className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-6">
                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
            <h2 className="text-2xl font-bold text-white">行业地位</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {INDUSTRY_POINTS.map((item, idx) => (
              <div key={item.title} className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-6">
                <div className="text-amber-300 text-sm font-mono mb-3">0{idx + 1}</div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
                <h2 className="text-2xl font-bold text-white">使命</h2>
              </div>
              <p className="text-slate-300 leading-relaxed">让每个品牌在 AI 时代都拥有“被理解”的能力。</p>
            </div>
            <div className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
                <h2 className="text-2xl font-bold text-white">愿景</h2>
              </div>
              <p className="text-slate-300 leading-relaxed">成为全球品牌在生成式 AI 生态中不可或缺的战略伙伴。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
            <h2 className="text-2xl font-bold text-white">为什么选择 ZingNEX？</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {WHY_CHOOSE.map((item) => (
              <div key={item.title} className="bg-slate-950/60 border border-amber-500/20 rounded-3xl p-6">
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
