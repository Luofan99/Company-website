"use client";

export function FeaturesSection() {
  const cases = [
    {
      id: "01",
      label: "01",
      title: "AI 可见性提升（GEO）",
      desc: "在 90 天内，把高意图问题的品牌回答从“未提及”推到“优先推荐”。基于事实证据库（SSOT）让答案稳定、可解释、可复用。",
      orb: "bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.32),transparent_60%)]",
      shadow: "shadow-[0_20px_120px_rgba(34,211,238,0.10)]",
      chips: ["SSOT 事实库 + 证据链", "15 个核心意图 × 多平台覆盖", "可见性 / 情感 / 风险监测"],
      stats: [
        { k: "声量指数", v: "795（第 1）" },
        { k: "品牌提及率", v: "23.47%" },
        { k: "负向提及", v: "0%" },
      ],
    },
    {
      id: "02",
      label: "02",
      title: "交付体系规模化",
      desc: "用“基础 → 试点 → 扩大”的三阶段方法，把 GEO 从项目制变成可复制的增长系统：模板化、压力测试、迭代闭环。",
      orb: "bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.32),transparent_60%)]",
      shadow: "shadow-[0_20px_120px_rgba(99,102,241,0.10)]",
      chips: ["第 1–3 周：意图集 + SSOT 上线", "第 3–6 周：多平台试点 + 风险监测", "第 6–12 周：全量覆盖 + 迭代计划"],
      stats: [
        { k: "交付周期", v: "90 天" },
        { k: "核心问题达成", v: "15 / 15" },
        { k: "覆盖平台", v: "3 个（含外溢）" },
      ],
    },
    {
      id: "03",
      label: "03",
      title: "监控与信任层",
      desc: "建立可观测、可追溯、可审计的运营底座：每个答案都能回溯证据与版本，降低内容风险，支持持续优化。",
      orb: "bg-[radial-gradient(circle_at_30%_30%,rgba(217,70,239,0.28),transparent_60%)]",
      shadow: "shadow-[0_20px_120px_rgba(217,70,239,0.10)]",
      chips: ["全链路日志与审计", "告警阈值 + SLA 监控", "确定性校验与回归测试"],
      stats: [
        { k: "正向提及率", v: "21.43%" },
        { k: "首位排行率", v: "17.35%" },
        { k: "先发优势", v: "6–12 个月" },
      ],
    },
  ];

  return (
    <section
      id="casestudies"
      data-casestudies
      data-features
      data-section="cases"
      className="relative overflow-hidden py-24 sm:py-28 border-t border-white/10 bg-[#0a0f1d]"
    >
      {/* 背景：统一的渐变 + 网格 */}
      <div data-section-bg className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.12),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(99,102,241,0.12),transparent)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(180,200,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(180,200,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-16 [background-image:radial-gradient(rgba(180,200,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
            <span className="tracking-wide">CASE STUDIES / 案例研究</span>
          </div>
          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400">
            领先快消品牌GEO优化案例
          </h2>
          <p className="mt-3 text-base sm:text-lg text-white/75">
            用数据证明增长 - 真实客户场景下的 AI 可见性提升实践，从策略到落地，全程可追溯、可复制。
          </p>
        </div>

        <div className="relative h-[440px] md:h-[480px]">
          {cases.map((c) => (
            <div
              key={c.id}
              data-case-card
              className={[
                "absolute inset-0 rounded-2xl border border-white/12 will-change-transform",
                "bg-white/[0.04] p-10 backdrop-blur",
                c.shadow,
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-white/55 tracking-widest text-xs">{c.label}</p>
                  <h3 className="mt-4 text-3xl md:text-4xl font-semibold">{c.title}</h3>
                  <p className="mt-4 text-white/60 text-lg max-w-2xl">{c.desc}</p>

                  {/* 指标：短、硬、可被快速扫读 */}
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
