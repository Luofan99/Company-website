import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphDotMapInteractive } from "@/components/InsightToImpactDots";

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      const orb = sectionRef.current.querySelector("[data-hero-orb]");
      const title = sectionRef.current.querySelector("[data-hero-title]");
      const sub = sectionRef.current.querySelector("[data-hero-sub]");
      const cta = sectionRef.current.querySelectorAll("button");
      const slogan = sectionRef.current.querySelector("[data-hero-slogan]");
      const capabilities = sectionRef.current.querySelectorAll("[data-capability]");

      if (!orb || !title || !slogan || !sub || !capabilities.length || !cta.length) return;

      // Initial states
      gsap.set(orb, { scale: 0.8, opacity: 0 });
      gsap.set(title, { y: 50, opacity: 0 });
      gsap.set(slogan, { y: 30, opacity: 0 });
      gsap.set(sub, { y: 30, opacity: 0 });
      gsap.set(capabilities, { y: 20, opacity: 0 });
      gsap.set(cta, { y: 20, opacity: 0 });

      // Timeline for entrance animation
      const tl = gsap.timeline();

      tl.to(orb, { scale: 1, opacity: 0.7, duration: 1.2, ease: "power3.out" })
        .to(title, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.8")
        .to(slogan, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.4")
        .to(sub, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.2")
        .to(capabilities, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" }, "-=0.1")
        .to(cta, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" }, "-=0.1");

      // Parallax effect for orb
      gsap.to(orb, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Continuous rotation for orb
      gsap.to(orb, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      // Subtle floating animation for capabilities
      gsap.to(capabilities, {
        y: -5,
        duration: 2,
        stagger: 0.2,
        yoyo: true,
        repeat: -1,
        ease: "power1.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} data-hero className="relative h-screen overflow-hidden flex items-center justify-center">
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
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
            {" "}
            AI时代{" "}
          </span>
          的竞争力
        </h1>

        {/* H2 / Slogan */}
        <div data-hero-slogan className="mt-6 flex flex-col items-center gap-2">
          <div className="group relative inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-600/10 px-8 py-3 backdrop-blur-xl shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/30 hover:border-cyan-400/40">
            {/* 背景动画光晕 */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/20 via-blue-500/20 to-purple-600/20 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

            <h2 className="relative text-3xl md:text-5xl font-bold tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient">
                FROM INSIGHT TO IMPACT
              </span>
            </h2>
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
