"use client";

import React from "react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type ProductKey = "pulse" | "lens" | "works" | "hub";

const PRODUCT_LINES: Array<{
  key: ProductKey;
  name: string;
  nameEn: string;
  stageCn: string;
  stageEn: string;
  tagline: string;
  taglineEn: string;
  bullets: Array<{ k: string; v: string }>;
  uniqueness: string;
}> = [
  {
    key: "pulse",
    name: "ZingPulse",
    nameEn: "ZingPulse",
    stageCn: "感知",
    stageEn: "Sense with",
    tagline: "数字消费者与热词嗅探引擎",
    taglineEn: "Consumer & trend sensing engine",
    bullets: [
      { k: "核心能力", v: "实时捕捉AI平台上的消费者查询趋势、新兴关键词与需求信号" },
      { k: "技术底层", v: "多平台数据采集 + 语义分析，追踪主流AI助手的提问模式" },
      { k: "战略价值", v: "更早发现机会窗口，从“响应需求”升级为“预见需求”" },
    ],
    uniqueness: "不同于传统SEO仅监测搜索引擎，ZingPulse关注“AI被问了什么”。",
  },
  {
    key: "lens",
    name: "ZingLens",
    nameEn: "ZingLens",
    stageCn: "洞察",
    stageEn: "See with",
    tagline: "品牌GEO表现洞察分析平台",
    taglineEn: "GEO performance intelligence",
    bullets: [
      { k: "核心能力", v: "基于BASS模型六维度量化品牌在AI生成内容中的竞争力" },
      { k: "技术底层", v: "跨平台AI答案抓取、NLP、权威性评估、语义相关性分析" },
      { k: "战略价值", v: "提供“AI认知资产负债表”，把品牌感知变成可追踪指标" },
    ],
    uniqueness: "系统性评估“品牌在AI叙事中的地位”，填补GEO测量空白。",
  },
  {
    key: "works",
    name: "ZingWorks",
    nameEn: "ZingWorks",
    stageCn: "生产",
    stageEn: "Produce with",
    tagline: "内容动态生成引擎",
    taglineEn: "GEO-optimized content engine",
    bullets: [
      { k: "核心能力", v: "基于GEO原则生成更易被AI理解与引用的品牌内容" },
      { k: "技术底层", v: "LLM + 结构化标注 + 语义优化算法" },
      { k: "战略价值", v: "从“为人类写内容”到“为AI可读性写内容”，提升留存率" },
    ],
    uniqueness: "不是通用写作工具，而是理解AI内容偏好、提高被引用概率的生产系统。",
  },
  {
    key: "hub",
    name: "ZingHub",
    nameEn: "ZingHub",
    stageCn: "分发",
    stageEn: "Distribute with",
    tagline: "内容分发与管理中枢",
    taglineEn: "Distribution & governance hub",
    bullets: [
      { k: "核心能力", v: "多渠道发布、效果追踪、智能调度与版本管理" },
      { k: "技术底层", v: "API集成生态、归因分析、A/B测试框架" },
      { k: "战略价值", v: "让优化内容精准触达权威信源，提高GEO投入产出比" },
    ],
    uniqueness: "专为GEO设计：不追求短期流量峰值，而优化“被权威引用的概率”。",
  },
];

export function ProductSection() {
  // 动画注释:
  // - 入口: Header 区域文字与右侧提示卡淡入, pipeline 节点交错出现
  // - 交互: Product Card hover 展示 glow, pipeline 节点可高亮
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline();
    tl.from('[data-badge]', { y: 12, opacity: 0 })
      .from('[data-title]', { y: 24, opacity: 0 }, '-=0.3')
      .from('[data-node]', { y: 10, opacity: 0, stagger: 0.08 }, '-=0.2');
  */

  return (
    <section
      data-product
      data-section="product"
      data-anim="product"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      {/* 背景：统一的渐变 + 网格 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(34,211,238,0.14),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(168,85,247,0.14),transparent)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      {/* 装饰：角框 + 光晕 */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 left-1/2 h-64 w-[760px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[90px]" />
        <div className="absolute -bottom-24 left-[-120px] h-72 w-72 rounded-full bg-blue-500/10 blur-[90px]" />
        <div className="absolute bottom-[-140px] right-[-160px] h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[110px]" />
        <div className="absolute left-6 top-12 h-28 w-28 border-l border-t border-white/15" />
        <div className="absolute right-6 bottom-12 h-28 w-28 border-b border-r border-white/15" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              data-badge
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
              <span className="tracking-wide">Product Matrix / 产品矩阵</span>
            </div>

            <h2
              data-title
              className={cn(
                "mt-5 text-3xl font-semibold leading-tight sm:text-4xl",
                "bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300"
              )}
            >
              From Insight to Impact 的全链路能力
            </h2>

            <p data-subtitle className="mt-3 text-base sm:text-lg text-white/75">
              ZingNEX 不是单一工具提供商，而是构建业界首个 GEO 全生命周期解决方案矩阵
              <span className="ml-2 block sm:inline text-white/45">— A full lifecycle GEO solution matrix.</span>
            </p>

            <p data-lead className="mt-6 text-sm sm:text-base leading-relaxed text-white/70">
              通过四大产品线形成从 <span className="text-white/90">“感知”</span> 到{" "}
              <span className="text-white/90">“影响”</span> 的完整闭环：发现机会 → 诊断短板 → 生产内容 → 战略分发 →
              监测效果 → 持续优化， 将 AI 时代的品牌竞争力变成可运营、可衡量、可迭代的系统工程。
            </p>
          </div>

          {/* 右侧：闭环提示卡 */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur">
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_25%_20%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(168,85,247,0.14),transparent_55%)]" />
              <div className="relative">
                <p className="text-xs tracking-wide text-white/50">Lifecycle Loop / 闭环链路</p>
                <div className="mt-4 space-y-2 text-sm text-white/70">
                  <p>
                    <span className="text-white/90 font-medium">Sense</span> 捕捉 AI 平台需求信号
                  </p>
                  <p>
                    <span className="text-white/90 font-medium">See</span> 量化品牌在 AI 叙事中的位置
                  </p>
                  <p>
                    <span className="text-white/90 font-medium">Produce</span> 生成更易被 AI 引用的内容资产
                  </p>
                  <p>
                    <span className="text-white/90 font-medium">Distribute</span> 触达权威信源并持续归因优化
                  </p>
                </div>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <p className="mt-5 text-xs text-white/55 leading-relaxed">
                  结果不是短期“流量”，而是长期的 <span className="text-white/80">AI 认知资产</span>。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pipeline（闭环管线） */}
        <div data-pipeline className="mt-12 rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="text-xs text-white/55">
              Pipeline / 闭环路径：<span className="text-white/85">Sense → See → Produce → Distribute</span>
            </div>

            {/* <div className="flex items-center gap-2 text-[11px] text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/90" />
              <span>AI Signals</span>
              <span className="mx-1 text-white/25">•</span>
              <span className="h-1.5 w-1.5 rounded-full bg-blue-300/90" />
              <span>Brand Metrics</span>
              <span className="mx-1 text-white/25">•</span>
              <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300/90" />
              <span>Authority Distribution</span>
            </div> */}
          </div>

          {/* 线条 + 节点 */}
          <div className="mt-5">
            <div className="relative">
              <div className="h-px w-full bg-gradient-to-r from-cyan-400/0 via-cyan-300/35 to-fuchsia-300/0" />
              <div className="absolute inset-0 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                {[
                  { label: "Sense / 感知", desc: "AI趋势信号" },
                  { label: "See / 洞察", desc: "BASS量化指标" },
                  { label: "Produce / 生产", desc: "结构化内容资产" },
                  { label: "Distribute / 分发", desc: "权威引用概率" },
                ].map((n, idx) => (
                  <div key={idx} data-node className="rounded-xl border border-white/12 bg-black/30 px-4 py-3">
                    <div className="text-xs font-medium text-white/85">{n.label}</div>
                    <div className="mt-1 text-[11px] text-white/45">{n.desc}</div>
                  </div>
                ))}
              </div>

              {/* 扫光效果（纯CSS hover + 你也可以后续做GSAP无限循环） */}
              <div className="pointer-events-none absolute left-0 top-0 h-px w-full overflow-hidden">
                <div className="h-px w-1/3 animate-[shine_2.8s_linear_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Product Cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_LINES.map((p, idx) => (
            <ProductCard key={p.key} product={p} index={idx} />
          ))}
        </div>

        {/* 轻提示：承接下一段 */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="text-xs text-white/45">Next: 解决方案 / 案例（用“闭环产品矩阵”解释如何落地到业务增长）</div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-white/55">
            <span className="h-px w-10 bg-white/15" />
            <span>Scroll to continue</span>
          </div>
        </div>
      </div>

      {/* keyframes（放在组件末尾，避免全局污染） */}
      <style jsx>{`
        @keyframes shine {
          0% {
            transform: translateX(-80%);
            opacity: 0.2;
          }
          40% {
            opacity: 0.35;
          }
          100% {
            transform: translateX(240%);
            opacity: 0.2;
          }
        }
      `}</style>
    </section>
  );
}

function ProductCard({ product, index }: { product: (typeof PRODUCT_LINES)[number]; index: number }) {
  // 用 index 做一点“阶段色差”（不直接指定颜色名，尽量用透明度+渐变）
  const cornerGlow =
    index === 0
      ? "bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.18),transparent_58%)]"
      : index === 1
        ? "bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.16),transparent_58%)]"
        : index === 2
          ? "bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.16),transparent_58%)]"
          : "bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.16),transparent_58%)]";

  return (
    <div
      data-product-card
      className="group relative rounded-2xl border border-white/12 bg-white/[0.035] p-5 backdrop-blur transition hover:border-white/20"
    >
      <div className={cn("absolute inset-0 rounded-2xl opacity-100", cornerGlow)} />
      <div
        data-glow
        className="absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.10),transparent_60%)]"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs text-white/45">
              {product.stageEn} <span className="mx-1 text-white/25">/</span> {product.stageCn}
            </div>
            <div className="mt-2 text-lg font-semibold text-white/90">{product.name}</div>
            <div className="mt-1 text-xs text-white/55">{product.tagline}</div>
            <div className="mt-1 text-[11px] text-white/40">{product.taglineEn}</div>
          </div>

          {/* 小icon：点 + 角框 */}
          <div className="h-10 w-10 rounded-xl border border-white/12 bg-black/30 grid place-items-center">
            <div className="h-2 w-2 rounded-full bg-white/70 shadow-[0_0_16px_rgba(255,255,255,0.35)]" />
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {product.bullets.map((b) => (
            <div key={b.k} className="text-[12.5px] leading-relaxed text-white/65">
              <span className="text-white/85 font-medium">{b.k}</span>
              <span className="mx-2 text-white/25">/</span>
              <span>{b.v}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />

        <div className="mt-4 text-[11.5px] leading-relaxed text-white/55">
          <span className="text-white/75 font-medium">独特性：</span>
          {product.uniqueness}
        </div>
      </div>
    </div>
  );
}
