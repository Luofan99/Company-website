export function CtaSection() {
  // 动画注释:
  // - 入口: 卡片淡入 + CTA 按钮轻微上浮并出现
  // - 鼠标交互: hover 时光晕亮起, 按钮有微小 scale 动效
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline();
    tl.from('[data-cta-card]', { y: 18, opacity: 0, duration: 0.6 })
      .from('button', { y: 12, opacity: 0, stagger: 0.08 }, '-=0.3');
  */

  return (
    <section data-cta className="relative overflow-hidden py-24 sm:py-28 border-t border-white/10">
      {/* 背景：统一的渐变 + 网格 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(34,211,238,0.14),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(168,85,247,0.14),transparent)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div
          data-cta-card
          className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-12 md:p-14 backdrop-blur shadow-[0_30px_140px_rgba(0,0,0,0.55)] overflow-hidden"
        >
          {/* 装饰光晕 */}
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-fuchsia-400/15 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
              <span className="tracking-wide">READY</span>
            </div>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300">
              Deploy the cyber experience
            </h2>
            <p className="mt-3 text-base sm:text-lg text-white/75 max-w-2xl">
              Want the next level? We can add: side nav scroll spy, section progress bar, parallaxlines, and a
              HUDdashboard section.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button className="px-7 py-3 rounded-full bg-white text-black font-medium hover:opacity-90 transition">
                Start Building
              </button>
              <button className="px-7 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition">
                Talk to Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
