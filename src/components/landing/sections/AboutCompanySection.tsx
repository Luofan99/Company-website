import Image from "next/image";
import React from "react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function AboutCompanySection() {
  return (
    <section
      data-about
      data-section="company"
      data-anim="company"
      className={cn(
        "relative overflow-hidden",
        // ✅ 整屏高度
        "min-h-svh lg:min-h-screen",
        "py-16 sm:py-20 lg:py-0",
        "bg-[#0a0f1d]"
      )}
    >
      {/* ===== Background ===== */}
      <div data-section-bg className="pointer-events-none absolute inset-0 z-0">
        {/* 主渐变 */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.12),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(99,102,241,0.12),transparent)]" />
        {/* 细网格 */}
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(180,200,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(180,200,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        {/* 点阵 */}
        <div className="absolute inset-0 opacity-16 [background-image:radial-gradient(rgba(180,200,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      {/* ===== Top & Bottom Scan Lines (内部) ===== */}
      {/* 顶部线条 + 扫光 */}
      <div className="pointer-events-none absolute left-6 right-6 top-12 sm:top-16 lg:top-20 z-20 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent overflow-hidden">
        <div className="absolute inset-0 animate-scan-line bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
      </div>
      {/* 底部线条 + 扫光 */}
      <div className="pointer-events-none absolute left-6 right-6 bottom-12 sm:bottom-16 lg:bottom-20 z-20 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent overflow-hidden">
        <div className="absolute inset-0 animate-scan-line-delayed bg-gradient-to-r from-transparent via-indigo-300 to-transparent" />
      </div>

      {/* ===== Layout Container ===== */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-start px-6 lg:min-h-screen lg:items-center">
        <div className="grid w-full items-start gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* ===== Left: Illustration ===== */}
          <div className="hidden lg:flex lg:col-span-5 items-center justify-center">
            <div className="relative w-full max-w-[320px] aspect-[9/16]">
              {/* 图片容器：竖向长图 */}
              <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur overflow-hidden">
                <Image
                  src="/images/illustrations/about-company-hero.svg"
                  alt="ZingNEX Company Illustration"
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
              {/* 装饰光晕 */}
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-b from-cyan-500/10 via-transparent to-indigo-500/10 blur-xl" />
            </div>
          </div>

          {/* ===== Right: Text (top) + Card (bottom) ===== */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-7 lg:gap-8">
              {/* --- Top: Text --- */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
                  <span className="tracking-wide">Company Overview / 公司概述</span>
                </div>

                <h2
                  data-about-title
                  className={cn(
                    "mt-5 text-3xl font-semibold leading-tight sm:text-4xl",
                    "bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400"
                  )}
                >
                  技术与战略的双螺旋驱动
                </h2>

                <p data-subtitle className="mt-3 text-base sm:text-lg text-white/75">
                  <span className="text-white/90 font-medium">ZingNEX 响指智能：重新定义品牌在 AI 时代的竞争力</span>
                  <br />
                  <span className="ml-2 block sm:inline text-white/45">
                    Reframing brand competitiveness in the era of generative AI.
                  </span>
                </p>

                <div data-about-lead className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-white/70">
                  <p>
                    ZingNEX
                    响指智能（上海响指智能信息科技有限公司）是领先的生成式引擎优化（GEO）解决方案提供商。公司成立于 AI
                    重塑信息传播的历史拐点，由来自互联网大模型公司的技术专家与
                    顶级品牌咨询公司的战略顾问共同创立，形成了极具竞争力的{" "}
                    <span className="text-white/90">“技术工程 × 商业策略双维驱动”</span> 基因。
                  </p>
                  <p>
                    我们深信：在生成式 AI 成为流量入口的新时代，品牌竞争力的本质已从{" "}
                    <span className="text-white/90">“被搜索到”</span> 转变为{" "}
                    <span className="text-white/90">“被 AI 理解、记忆和推荐”</span>。ZingNEX
                    的使命是帮助品牌在这场范式转移中建立系统性的竞争优势。
                  </p>
                </div>
              </div>

              {/* --- Bottom: Card --- */}
              <div
                data-about-card
                className="relative rounded-xl border border-white/12 bg-white/4 px-5 py-4 backdrop-blur"
              >
                <div className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.16),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.14),transparent_55%)]" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] tracking-wide text-white/50">Core Capability / 核心能力</p>
                      <p className="mt-1 text-base font-semibold text-white">From Insight to Impact</p>
                      <p className="mt-1 text-sm text-white/65">
                        全链路闭环能力：从洞察到影响，连接数据、内容与生成式 AI 生态。
                      </p>
                    </div>
                    <div className="h-9 w-9 shrink-0 rounded-lg border border-white/12 bg-white/5 grid place-items-center">
                      <div className="h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_14px_rgba(217,70,239,0.6)]" />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      { k: "GEO", v: "Standard", cn: "标准化" },
                      { k: "BASS", v: "Scoring", cn: "量化" },
                      { k: "Ecosystem", v: "Network", cn: "生态" },
                    ].map((it) => (
                      <div key={it.k} className="rounded-lg border border-white/10 bg-black/25 px-2.5 py-2">
                        <div className="text-[10px] text-white/50">{it.k}</div>
                        <div className="mt-0.5 text-sm font-medium text-white/85">{it.v}</div>
                        <div className="text-[10px] text-white/45">{it.cn}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 h-px w-full bg-linear-to-r from-transparent via-white/15 to-transparent" />

                  <p className="mt-3 text-[11px] text-white/55 leading-relaxed">
                    Mission: Enable every brand to be <span className="text-white/80">understood</span> by AI.
                    <span className="mx-1.5 text-white/30">|</span>
                    Vision: Become an indispensable strategic partner in the global generative AI ecosystem.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* ===== End Right ===== */}
        </div>
      </div>
    </section>
  );
}
