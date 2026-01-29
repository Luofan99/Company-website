"use client";

import { MorphDotMapInteractive } from "@/components/InsightToImpactDots";
import Link from "next/link";

export function HeroSection() {
  // 动画注释:
  // - 入口: orb 放大并淡入; 标题/副标题/CTA 依次上移淡入
  // - 滚动: orb 有轻微视差移动, 能力标签缓慢浮动
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline();
    tl.to('[data-hero-orb]', { scale: 1, opacity: 0.7, duration: 1.2 })
      .from('[data-hero-title]', { y: 50, opacity: 0, duration: 0.8 }, '-=0.8')
      .from('[data-hero-slogan]', { y: 30, opacity: 0, duration: 0.6 }, '-=0.4');
  */
  return (
    <section
      data-hero
      data-section="hero"
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >
      {/* 渐变背景层（暂时注释） */}
      {/* <div
        data-section-bg
        className="absolute inset-0 z-0 flex items-center justify-center"
        style={{
          background: `
        radial-gradient(ellipse 800px 600px at 50% 0%, rgba(34,211,238,0.22), transparent 55%),
        radial-gradient(ellipse 800px 600px at 50% 100%, rgba(168,85,247,0.22), transparent 55%),
        radial-gradient(circle 1000px at 50% 50%, rgba(236,72,153,0.10), transparent 55%)
      `,
        }}
      /> */}
      {/* MorphDotMapInteractive（保留） */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <MorphDotMapInteractive
          width="110vw"
          height="110vh"
          count={420}
          spread={0.98}
          gridSteps={32}
          dotRadiusRange={[0.75, 2.0]}
          glow={{ enabled: true, blur: 1.4 }}
          fps={24}
          background={false}
        />
      </div>
      {/* 网格覆盖层（暂时注释） */}
      {/* <div
        data-section-bg
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
        linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
      `,
          backgroundSize: "48px 48px",
          backgroundPosition: "center center",
        }}
      /> */}
      {/* 动态光晕球 - 完全居中 */}
      <div data-hero-orb className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        {/* Layer 1：柔光底（大范围） */}
        <div
          className="absolute w-[680px] h-[680px] rounded-full will-change-transform"
          style={{
            background: `radial-gradient(circle at 35% 35%,
        rgba(56,189,248,0.20) 0%,
        rgba(99,102,241,0.16) 38%,
        rgba(217,70,239,0.10) 62%,
        transparent 74%
      )`,
            filter: "blur(90px)",
            opacity: 0.9,
            transform: "translateZ(0)",
            animation: "orbFloat 8s ease-in-out infinite",
          }}
        />

        {/* Layer 2：主光（更清晰一点的 conic + 中 blur） */}
        <div
          className="absolute w-[520px] h-[520px] rounded-full will-change-transform"
          style={{
            background: `conic-gradient(
        from 180deg at 50% 50%,
        rgba(56,189,248,0.72) 0deg,
        rgba(99,102,241,0.72) 120deg,
        rgba(217,70,239,0.62) 240deg,
        rgba(56,189,248,0.72) 360deg
      )`,
            filter: "blur(70px)", // 120 -> 70：减少“糊低清感”
            opacity: 0.55,
            transform: "translateZ(0)",
            mixBlendMode: "screen",
            animation: "orbPulse 4.8s cubic-bezier(0.4,0,0.6,1) infinite",
          }}
        />

        {/* Layer 3：高亮核（小范围，增加“高清感”） */}
        <div
          className="absolute w-[240px] h-[240px] rounded-full will-change-transform"
          style={{
            background:
              "radial-gradient(circle at 45% 40%, rgba(210,230,255,0.18), rgba(56,189,248,0.20) 35%, transparent 70%)",
            filter: "blur(28px)",
            opacity: 0.9,
            transform: "translateZ(0)",
            mixBlendMode: "screen",
            animation: "orbGlow 3.6s ease-in-out infinite",
          }}
        />

        {/* Grain：极轻微颗粒，专治 banding */}
        <div
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.25'/%3E%3C/svg%3E\")",
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        />
      </div>
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto flex flex-col items-center">
        {/* Badge */}
        {/* <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
          GEO • AI Brand Intelligence • ZingLens
        </div> */}

        {/* H1 */}
        <h1
          data-hero-title
          className="mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
        >
          重新定义品牌在
          <span
            className="fx-glitch-hover bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
            data-text="AI时代"
          >
            AI时代
          </span>
          的竞争力
        </h1>

        {/* H2 / Slogan */}
        <div data-hero-slogan className="mt-12 flex flex-col items-center gap-3">
          <h2 className="text-3xl md:text-5xl font-medium tracking-[0.2em]">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 animate-gradient">
              FROM INSIGHT TO IMPACT
            </span>
          </h2>
          <div className="flex items-center gap-4 opacity-70">
            <span className="h-px w-12 bg-cyan-300/30" />
            <span className="text-xs tracking-[0.45em] text-cyan-200/70">SYSTEM MISSION</span>
            <span className="h-px w-12 bg-cyan-300/30" />
          </div>
        </div>

        {/* Sub copy */}
        <p data-hero-sub className="mt-6 max-w-3xl mx-auto text-white/70 text-base md:text-lg leading-relaxed">
          在生成式 AI 成为新流量入口的时代，品牌竞争力正从「被搜索到」转向「被 AI 理解与信任」。 ZingNEX 以“技术工程 ×
          商业策略”双维驱动，帮助品牌建立系统性的 GEO 竞争优势。
        </p>

        {/* Capability loop */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
          {[
            { k: "Insight", v: "洞察" },
            { k: "Understanding", v: "理解" },
            { k: "Create", v: "创作" },
            { k: "Impact", v: "增长" },
          ].map((item) => (
            <div
              key={item.k}
              data-capability
              className="group rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-white/75 backdrop-blur hover:bg-white/7 hover:border-cyan-300/25 transition"
            >
              <span className="text-white/85 font-medium">{item.k}</span>
              <span className="mx-2 text-white/35">•</span>
              <span className="text-white/65">{item.v}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-5">
          {/* 主按钮 - 带发光效果 */}
          <Link
            href="/products"
            className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400 text-slate-950 font-semibold shadow-[0_12px_40px_rgba(34,211,238,0.25)] "
          >
            {/* 发光光晕层 */}
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400 blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300 -z-10" />
            <span className="flex items-center gap-2">
              了解我们的产品
              <svg
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </Link>

          {/* 次按钮 - 玻璃态边框 */}
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative px-8 py-3.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-cyan-300/40 hover:shadow-[0_0_24px_rgba(34,211,238,0.12)] active:scale-[0.98] transition-all duration-300 ease-out cursor-pointer"
          >
            <span className="flex items-center gap-2 text-white/90 group-hover:text-white transition-colors duration-300">
              获得专属洞察
            </span>
          </button>
        </div>

        {/* Footnote */}
        {/* <div className="mt-8 text-xs text-white/45 tracking-widest">
          INSIGHT • UNDERSTAND • REMEMBER • RECOMMEND • IMPACT
        </div> */}
      </div>
      <style jsx global>{`
        @keyframes scan {
          0% {
            transform: translateY(-10%);
          }
          100% {
            transform: translateY(10%);
          }
        }
      `}</style>
    </section>
  );
}
