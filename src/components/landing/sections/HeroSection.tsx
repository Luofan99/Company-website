import { MorphDotMapInteractive } from "@/components/InsightToImpactDots";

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
    <section data-hero className="relative h-screen overflow-hidden flex items-center justify-center">
      {/* 渐变背景层 */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          background: `
        radial-gradient(ellipse 800px 600px at 50% 0%, rgba(34,211,238,0.22), transparent 55%),
        radial-gradient(ellipse 800px 600px at 50% 100%, rgba(168,85,247,0.22), transparent 55%),
        radial-gradient(circle 1000px at 50% 50%, rgba(236,72,153,0.10), transparent 55%)
      `,
        }}
      >
        <MorphDotMapInteractive
          width="110vw"
          height="110vh"
          count={420}
          spread={0.98}
          gridSteps={32}
          dotRadiusRange={[0.75, 2.0]}
          glow={{ enabled: true, blur: 1.4 }}
          fps={24}
        />
      </div>
      {/* 网格覆盖层 */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
        linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
      `,
          backgroundSize: "48px 48px",
          backgroundPosition: "center center",
        }}
      />
      {/* 动态光晕球 - 完全居中 */}
      <div data-hero-orb className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[500px] h-[500px] rounded-full will-change-transform"
          style={{
            background: `conic-gradient(
          from 180deg at 50% 50%,
          rgba(34,211,238,0.7) 0deg,
          rgba(168,85,247,0.7) 120deg,
          rgba(236,72,153,0.7) 240deg,
          rgba(34,211,238,0.7) 360deg
        )`,
            filter: "blur(120px)",
            opacity: 0.5,
            animation: "orbPulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
          }}
        />
      </div>
      {/* Content */}
      <div className="relative text-center px-6 max-w-6xl mx-auto flex flex-col items-center">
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
            className="fx-glitch-hover bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"
            data-text="AI时代"
          >
            AI时代
          </span>
          的竞争力
        </h1>

        {/* H2 / Slogan */}
        <div data-hero-slogan className="mt-12 flex flex-col items-center gap-3">
          <h2 className="text-3xl md:text-5xl font-medium tracking-[0.2em]">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient">
              FROM INSIGHT TO IMPACT
            </span>
          </h2>
          <div className="flex items-center gap-4 opacity-70">
            <span className="h-px w-12 bg-cyan-400/40" />
            <span className="text-xs tracking-[0.45em] text-cyan-400/70">SYSTEM MISSION</span>
            <span className="h-px w-12 bg-cyan-400/40" />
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
            { k: "Memory", v: "记忆" },
            { k: "Recommendation", v: "推荐" },
            { k: "Impact", v: "增长" },
          ].map((item) => (
            <div
              key={item.k}
              data-capability
              className="group rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm text-white/75 backdrop-blur hover:bg-white/8 hover:border-white/20 transition"
            >
              <span className="text-white/85 font-medium">{item.k}</span>
              <span className="mx-2 text-white/35">•</span>
              <span className="text-white/65">{item.v}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="px-7 py-3 rounded-full bg-white text-black font-medium hover:opacity-90 transition">
            了解 ZingLens
          </button>

          <button className="px-7 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition">
            联系我们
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
