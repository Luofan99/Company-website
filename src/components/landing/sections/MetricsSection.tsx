export function MetricsSection() {
  // 动画注释:
  // - 入口: 每个指标卡片交错出现, 数值可做计数动画 (后续实现)
  // - hover: 卡片高亮, glow 渐显
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline();
    tl.from('[data-metric]', { y: 12, opacity: 0, stagger: 0.08 });
  */

  const items = [
    { k: "99.98%", v: "Uptime", d: "Redundant signals & resilient pipelines." },
    { k: "< 1.2s", v: "Latency", d: "Streaming responses, optimized triggers." },
    { k: "24/7", v: "Monitoring", d: "Continuous scanning & validation loops." },
  ];

  return (
    <section data-metrics className="relative overflow-hidden py-24 sm:py-28 border-t border-white/10">
      {/* 背景：统一的渐变 + 网格 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.12),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(99,102,241,0.12),transparent)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(180,200,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(180,200,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-16 [background-image:radial-gradient(rgba(180,200,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-10">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
          <span className="tracking-wide">METRICS</span>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {items.map((m) => (
            <div
              key={m.v}
              data-metric
              className="group relative rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur transition hover:border-cyan-300/25"
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_25%_25%,rgba(56,189,248,0.12),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.12),transparent_60%)]" />
              <div className="relative">
                <div className="text-4xl font-semibold text-cyan-200 drop-shadow">{m.k}</div>
                <div className="mt-2 text-lg font-medium text-white/90">{m.v}</div>
                <p className="mt-3 text-white/70">{m.d}</p>
                <div className="mt-6 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
