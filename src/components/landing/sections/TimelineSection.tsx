export function TimelineSection() {
  // 动画注释:
  // - 入口: 左侧状态卡和右侧步骤卡各自淡入, 右侧的步骤按顺序高亮
  // - 滚动: 当步骤进入视口时高亮并推动时间轴指示器
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-timeline]', start: 'top center' } });
    tl.from('[data-timeline] [data-step]:first-child', { y: 12, opacity: 0 })
      .to('[data-step]', { opacity: 1, stagger: 0.15 });
  */

  const steps = [
    ["Collect", "Ingest feeds + normalize sources"],
    ["Index", "Vectorize + store with metadata"],
    ["Synthesize", "Agents produce structured insights"],
    ["Validate", "Cross-check + confidence scoring"],
    ["Deliver", "Dashboard, reports, alerts"],
  ] as const;

  return (
    <section data-timeline className="relative overflow-hidden py-24 sm:py-28 border-t border-white/10">
      {/* 背景：统一的渐变 + 网格 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.12),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(99,102,241,0.12),transparent)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(180,200,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(180,200,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-16 [background-image:radial-gradient(rgba(180,200,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
            <span className="tracking-wide">PIPELINE</span>
          </div>
          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400">
            From signal to strategy
          </h2>
          <p className="mt-3 text-base sm:text-lg text-white/75 max-w-2xl">
            Pin the timeline, scroll to highlight each stage.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 items-start">
          <div className="group relative rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur transition hover:border-cyan-300/25">
            <div className="absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_25%_25%,rgba(56,189,248,0.12),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.12),transparent_60%)]" />
            <div className="relative">
              <div className="text-xs tracking-wide text-white/50">STATUS</div>
              <div className="mt-3 text-2xl font-semibold text-white/90">LIVE • CONTINUOUS SCAN</div>
              <p className="mt-3 text-white/70">Each step lights up as you scroll — ideal for storytelling.</p>
              <div className="mt-6 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-300/55 via-indigo-400/35 to-fuchsia-400/55" />
            <div className="space-y-6 pl-10">
              {steps.map(([t, d], idx) => (
                <div
                  key={t}
                  data-step
                  className="group relative rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur transition hover:border-cyan-300/25"
                >
                  <div className="absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_25%_25%,rgba(56,189,248,0.12),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.12),transparent_60%)]" />
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
                      <div className="text-lg font-semibold text-white/90">{t}</div>
                      <div className="ml-auto text-xs text-white/40 tracking-widest">0{idx + 1}</div>
                    </div>
                    <p className="mt-3 text-white/70">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
