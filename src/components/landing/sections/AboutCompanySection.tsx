import React from "react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function AboutCompanySection() {
  // 动画注释:
  // - 入口: 标题淡入上移, 核心卡片与点位 stagger 显示
  // - 装饰: 左右光晕与连接线有轻微位移/淡入, hover 放大高亮
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('[data-title]', { y: 30, opacity: 0, duration: 0.6 })
      .from('[data-lead] > *', { y: 18, opacity: 0, stagger: 0.08 }, '-=0.3')
      .from('[data-line]', { scaleX: 0, transformOrigin: 'left center', duration: 0.6 }, '-=0.4');
  */

  return (
    <section
      data-about
      data-section="company"
      data-anim="company"
      className="relative overflow-hidden py-24 sm:py-28 bg-slate-950"
    >
      {/* 背景：统一的渐变 + 网格 */}
      <div className="absolute inset-0 z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(34,211,238,0.14),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(168,85,247,0.14),transparent)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      {/* 几何线条装饰 - 增强效果 */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* 发光球 - 减小 blur 并提高不透明度 */}
        <div className="absolute -top-24 left-1/2 h-80 w-[800px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[60px]" />
        <div className="absolute -bottom-28 right-[-120px] h-80 w-80 rounded-full bg-fuchsia-500/20 blur-[70px]" />

        {/* 左上角 L 形边框 - 增强可见度 */}
        <div className="absolute left-6 top-10 h-32 w-32 border-l-2 border-t-2 border-cyan-400/40" />
        <div className="absolute left-6 top-10 h-32 w-32 bg-[radial-gradient(circle_at_0%_0%,rgba(34,211,238,0.4),transparent_50%)]" />

        {/* 右下角 L 形边框 - 增强可见度 */}
        <div className="absolute bottom-10 right-6 h-32 w-32 border-b-2 border-r-2 border-fuchsia-400/40" />
        <div className="absolute bottom-10 right-6 h-32 w-32 bg-[radial-gradient(circle_at_100%_100%,rgba(168,85,247,0.4),transparent_50%)]" />

        {/* 连接线 - 增强亮度 */}
        <div
          data-line
          data-about-line
          className="absolute left-0 top-20 h-0.5 w-[46%] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
        />
        <div
          data-line
          data-about-line
          className="absolute right-0 bottom-24 h-0.5 w-[52%] bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent"
        />

        {/* 额外的装饰小点 */}
        <div
          data-about-dot
          className="absolute left-6 top-10 h-2 w-2 rounded-full bg-cyan-400/80 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
        />
        <div
          data-about-dot
          className="absolute right-6 bottom-10 h-2 w-2 rounded-full bg-fuchsia-400/80 shadow-[0_0_12px_rgba(168,85,247,0.6)]"
        />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
              <span className="tracking-wide">Company Overview / 公司概述</span>
            </div>

            <h2
              data-about-title
              className={cn(
                "mt-5 text-3xl font-semibold leading-tight sm:text-4xl",
                "bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300"
              )}
            >
              技术与战略的双螺旋驱动
            </h2>

            <p data-subtitle className="mt-3 text-base sm:text-lg text-white/75">
              <span className="text-white/90 font-medium">ZingNEX 响指智能</span>：重新定义品牌在 AI 时代的竞争力
              <span className="ml-2 block sm:inline text-white/45">
                Reframing brand competitiveness in the era of generative AI.
              </span>
            </p>

            <div data-about-lead className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-white/70">
              <p>
                ZingNEX 响指智能（上海响指智能信息科技有限公司）是领先的生成式引擎优化（GEO）解决方案提供商，也是
                ZingLens 品牌 AI 表现分析平台的母公司。公司成立于 AI
                重塑信息传播的历史拐点，由来自互联网大模型公司的技术专家与顶级品牌咨询公司的战略顾问共同创立，
                形成罕见的 <span className="text-white/90">“技术工程 × 商业策略双维驱动”</span> 基因。
              </p>
              <p>
                我们深信：在生成式 AI 成为流量入口的新时代，品牌竞争力的本质已从
                <span className="text-white/90">“被搜索到”</span> 转变为
                <span className="text-white/90">“被 AI 理解、记忆和推荐”</span>。 ZingNEX
                的使命是帮助品牌在这场范式转移中建立系统性的竞争优势。
              </p>
            </div>
          </div>

          {/* 右侧：关键句 + 轻量指标卡（科技风） */}
          <div className="lg:col-span-5">
            <div
              data-about-card
              className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur"
            >
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.18),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.16),transparent_55%)]" />

              <div className="relative">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-xs tracking-wide text-white/50">Core Capability / 核心能力</p>
                    <p className="mt-2 text-lg font-semibold text-white">From Insight to Impact</p>
                    <p className="mt-2 text-sm text-white/65">
                      全链路闭环能力：从洞察到影响，连接数据、内容与生成式 AI 生态。
                    </p>
                  </div>
                  <div className="h-10 w-10 rounded-xl border border-white/15 bg-white/5 grid place-items-center">
                    <div className="h-2 w-2 rounded-full bg-fuchsia-300 shadow-[0_0_18px_rgba(168,85,247,0.9)]" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { k: "GEO", v: "Standard", cn: "标准化" },
                    { k: "BASS", v: "Scoring", cn: "量化" },
                    { k: "Ecosystem", v: "Network", cn: "生态" },
                  ].map((it) => (
                    <div key={it.k} className="rounded-xl border border-white/10 bg-black/30 px-3 py-3">
                      <div className="text-[11px] text-white/50">{it.k}</div>
                      <div className="mt-1 text-sm font-medium text-white/85">{it.v}</div>
                      <div className="mt-0.5 text-[11px] text-white/45">{it.cn}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                <p className="mt-5 text-xs text-white/55 leading-relaxed">
                  Mission: Enable every brand to be <span className="text-white/80">understood</span> by AI. <br />
                  Vision: Become an indispensable strategic partner in the global generative AI ecosystem.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        {/* <div className="mt-14 grid gap-4 md:grid-cols-3">
          <FeatureCard
            title="行业地位：GEO领域的标准制定者"
            titleEn="Position: Standard-setter in GEO"
            points={[
              ["概念创新", "率先提出 BASS（Brand AI Strength Score）评估框架，为 GEO 建立量化标准"],
              ["方法论输出", "通过白皮书与峰会分享最佳实践，引领行业认知升级"],
              ["生态构建", "连接品牌、AI平台、内容创作者与数据供应商，打造 GEO 价值网络"],
            ]}
          />

          <FeatureCard
            title="使命：让每个品牌在AI时代都拥有“被理解”的能力"
            titleEn="Mission: Make every brand understood"
            points={[
              ["范式迁移", "从“被搜索到”走向“被理解、记忆与推荐”"],
              ["系统优势", "把一次次曝光，升级为持续的 AI 认知资产"],
              ["可衡量", "用结构化指标评估与迭代品牌 AI 表现"],
            ]}
          />

          <FeatureCard
            title="愿景：成为全球品牌的战略伙伴"
            titleEn="Vision: A strategic partner globally"
            points={[
              ["全生命周期", "覆盖“感知 → 评估 → 优化 → 影响”的闭环路径"],
              ["产品矩阵", "以多产品线组合承接不同规模与阶段的品牌需求"],
              ["长期主义", "面向生成式 AI 生态构建可持续竞争力"],
            ]}
          />
        </div> */}

        {/* 底部提示 */}
        {/* <div className="mt-10 flex items-center justify-between gap-4">
          <div className="text-xs text-white/45">Next: 产品矩阵 / GEO 全生命周期解决方案（四大产品线闭环）</div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-white/55">
            <span className="h-px w-10 bg-white/15" />
            <span>Scroll to continue</span>
          </div>
        </div> */}
      </div>
    </section>
  );
}

function FeatureCard({ title, titleEn, points }: { title: string; titleEn: string; points: Array<[string, string]> }) {
  return (
    <div
      data-card
      className="group relative rounded-2xl border border-white/12 bg-white/[0.035] p-6 backdrop-blur transition hover:border-white/20"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_25%_25%,rgba(34,211,238,0.14),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.12),transparent_60%)]" />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-white/90 leading-snug">{title}</h3>
            <p className="mt-1 text-xs text-white/45">{titleEn}</p>
          </div>
          <div className="h-9 w-9 rounded-xl border border-white/12 bg-black/30 grid place-items-center">
            <div className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.85)]" />
          </div>
        </div>

        <ul className="mt-4 space-y-3">
          {points.map(([k, v]) => (
            <li key={k} className="text-sm text-white/65 leading-relaxed">
              <span className="text-white/85 font-medium">{k}</span>
              <span className="mx-2 text-white/25">/</span>
              <span>{v}</span>
            </li>
          ))}
        </ul>

        {/* <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />
        <div className="mt-4 flex items-center justify-between text-[11px] text-white/40">
          <span>GEO • AI Brand • Strategy</span>
          <span className="opacity-70 group-hover:opacity-100 transition">↗</span>
        </div> */}
      </div>
    </div>
  );
}
