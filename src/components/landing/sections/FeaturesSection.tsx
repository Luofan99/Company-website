export function FeaturesSection() {
  // 动画注释:
  // - 入口: 案例卡按顺序入场, 层叠卡片可用 z-index 动态切换
  // - 交互: 悬停显示光晕, 切换案例时平滑过渡
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline();
    tl.from('[data-feature-card]', { y: 16, opacity: 0, stagger: 0.08 });
  */

  const cases = [
    {
      id: "01",
      label: "CASE STUDY 01",
      title: "AI Search Visibility Lift",
      desc: "How we shifted brand answers from 'not mentioned' to 'recommended' across major AI assistants.",
      orb: "bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.35),transparent_60%)]",
      shadow: "shadow-[0_20px_120px_rgba(34,211,238,0.12)]",
      chips: ["GEO baseline audit", "Prompt & entity tuning", "Recall / SOV tracking"],
      stats: [
        { k: "Visibility", v: "↑ --%" },
        { k: "Mentions", v: "↑ --x" },
        { k: "Time", v: "-- weeks" },
      ],
    },
    {
      id: "02",
      label: "CASE STUDY 02",
      title: "Multi-Agent Report Automation",
      desc: "From manual research to a repeatable pipeline: report agent + chat agent + validation agent.",
      orb: "bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.35),transparent_60%)]",
      shadow: "shadow-[0_20px_120px_rgba(168,85,247,0.12)]",
      chips: ["Evidence-backed drafts", "Tool routing", "Quality gates"],
      stats: [
        { k: "Cycle Time", v: "↓ --%" },
        { k: "Coverage", v: "↑ -- domains" },
        { k: "Accuracy", v: "-- / 10" },
      ],
    },
    {
      id: "03",
      label: "CASE STUDY 03",
      title: "Monitoring & Trust Layer",
      desc: "Operational confidence: observability, audit trails, and deterministic checks for every answer.",
      orb: "bg-[radial-gradient(circle_at_30%_30%,rgba(236,72,153,0.35),transparent_60%)]",
      shadow: "shadow-[0_20px_120px_rgba(236,72,153,0.12)]",
      chips: ["Alerts & SLA", "Validation loops", "Security controls"],
      stats: [
        { k: "Incidents", v: "↓ --%" },
        { k: "Latency", v: "-- ms" },
        { k: "Audit", v: "100% logged" },
      ],
    },
  ];

  return (
    <section id="case" data-features className="relative overflow-hidden py-24 sm:py-28 border-t border-white/10">
      {/* 背景：统一的渐变 + 网格 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(34,211,238,0.14),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(168,85,247,0.14),transparent)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
            <span className="tracking-wide">CASE STUDIES</span>
          </div>
          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300">
            Real outcomes, cyber presentation
          </h2>
          <p className="mt-3 text-base sm:text-lg text-white/75 max-w-2xl">
            Pin one screen, switch stories. Replace placeholders later — the layout stays cinematic.
          </p>
        </div>

        <div className="relative h-[440px] md:h-[480px]">
          {cases.map((c) => (
            <div
              key={c.id}
              data-feature-card
              className={[
                "absolute inset-0 rounded-2xl border border-white/12",
                "bg-white/[0.04] p-10 backdrop-blur",
                c.shadow,
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-white/55 tracking-widest text-xs">{c.label}</p>
                  <h3 className="mt-4 text-3xl md:text-4xl font-semibold">{c.title}</h3>
                  <p className="mt-4 text-white/60 text-lg max-w-2xl">{c.desc}</p>

                  {/* 轻量“指标”占位：看起来像真实案例，但你后面再填数值 */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {c.stats.map((s) => (
                      <div key={s.k} className="rounded-xl border border-white/10 bg-black/30 px-4 py-2">
                        <span className="text-white/50 text-xs tracking-widest">{s.k}</span>
                        <div className="text-white/85 font-medium mt-1">{s.v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={["hidden md:block w-56 h-56 rounded-2xl border border-white/12", c.orb].join(" ")} />
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {c.chips.map((x) => (
                  <div key={x} className="rounded-xl border border-white/10 bg-black/30 p-5 text-white/70">
                    {x}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
