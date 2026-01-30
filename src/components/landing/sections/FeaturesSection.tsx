"use client";

export function FeaturesSection() {
  const cases = [
    {
      id: "01",
      label: "01 · 行业背景与业务挑战",
      title: "入口变迁",
      subtitle: "从搜索列表到生成式决策前置",
      desc: '某知名饮用水品牌面临AI搜索时代的新挑战：当消费者询问"哪个品牌的水好""天然水和纯净水的区别"等问题时，品牌如何建立权威心智？我们为其定制了系统化的GEO解决方案。',
      environmentTitle: "品类环境",
      environmentSubtitle: "高频争议与认知冲突",
      environmentQuestions: ["天然水好还是纯净水好？", "喝水能补钙吗？", "矿物质是否有益健康？"],
      environmentNote: "消费者在面对复杂概念时，极度依赖权威解释。",
      orb: "bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.32),transparent_60%)]",
      shadow: "shadow-[0_20px_120px_rgba(34,211,238,0.10)]",
      chips: ["目标词条100%达成", "泛化效果显著", "声量指数领跑"],
      painPoints: [
        {
          title: "核心痛点",
          desc: "AI 可见度不足：在“品牌推荐”与“选购指南”类高价值问题中，品牌信息未被 AI 有效索引，导致推荐位缺失，被竞品或泛泛信息占据。",
        },
        {
          title: "口径不一与负向风险",
          desc: "缺乏统一的“事实底座”，导致 AI 生成的答案可能引用过时信息或产生幻觉，甚至触发合规风险（如绝对化健康承诺）。",
        },
        {
          title: "需求与转化割裂",
          desc: "即便用户获得答案，AI 回复中缺乏明确的购买指引或渠道链接，导致“问完即走”，无法形成商业闭环。",
        },
      ],
    },
    {
      id: "02",
      label: "02 · 项目实施周期与里程碑",
      title: "90天交付路径",
      orb: "bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.32),transparent_60%)]",
      shadow: "shadow-[0_20px_120px_rgba(99,102,241,0.10)]",
      phases: [
        {
          tag: "PHASE 01 Week 1-3",
          title: "策略筑基",
          subtitle: "Strategy & Foundation",
          items: [
            { title: "策略与选词 W1-W2", desc: "高意图问题库构建 / 建立效果验证集" },
            { title: "证据链梳理 W1-W3", desc: "SSOT 单一事实源上线 / 结构化素材库搭建" },
          ],
        },
        {
          tag: "PHASE 02 Week 3-6",
          title: "敏捷验证",
          subtitle: "Pilot & Testing",
          items: [
            { title: "多平台试点 W3-W5", desc: "元宝/豆包/DeepSeek 投放 / 内容结构测试与优化" },
            { title: "合规优化 W4-W6", desc: "负向风险监测 / 合规边界压力测试" },
          ],
        },
        {
          tag: "PHASE 03 Week 6-12",
          title: "规模化增长",
          subtitle: "Scale-up & Long-term",
          items: [
            { title: "规模化发布 W6-W11", desc: "全量词条覆盖 / 稳定内容模板固化" },
            { title: "复盘与迭代 W12", desc: "效果复盘与结案 / 二期规划（需求电商等）" },
          ],
        },
      ],
    },
    {
      id: "03",
      label: "03 · 项目成果与数据验证",
      title: "效果量化",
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
            领先快消品牌GEO优化案例：3个月实现AI搜索场景全面领先
          </h2>
        </div>

        <div className="relative h-[560px] md:h-[640px]">
          {cases.map((c) => (
            <div
              key={c.id}
              data-case-card
              className={[
                "absolute inset-0 rounded-2xl border border-white/12 will-change-transform",
                "bg-gradient-to-b from-white/[0.05] via-white/[0.035] to-transparent p-8 sm:p-10 backdrop-blur",
                c.shadow,
              ].join(" ")}
            >
              <div
                className={[
                  "flex items-start justify-between gap-6",
                  c.id === "02" || c.id === "03" ? "flex-col items-center text-center" : "",
                ].join(" ")}
              >
                <div
                  className={["flex-1 min-w-0", c.id === "02" || c.id === "03" ? "w-full max-w-5xl mx-auto" : ""].join(
                    " "
                  )}
                >
                  <p className="inline-flex items-center gap-2.5 text-white/55 tracking-[0.14em] text-xs uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80 shadow-[0_0_6px_rgba(34,211,238,0.5)]" />
                    {c.label}
                  </p>
                  <h3 className="mt-3 text-3xl md:text-4xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-blue-200">
                    {c.title}
                  </h3>
                  {c.id === "01" ? (
                    <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_280px]">
                      <div className="space-y-5">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-cyan-300/60 font-medium">
                            {c.subtitle}
                          </p>
                          <p className="mt-2.5 text-white/75 text-base leading-relaxed">{c.desc}</p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-950/70 to-slate-900/60 p-4">
                          <p className="text-xs uppercase tracking-[0.22em] text-indigo-300/60 font-medium">
                            {c.environmentTitle}
                          </p>
                          <p className="mt-2 text-white/90 font-medium text-base">{c.environmentSubtitle}</p>
                          <div className="mt-3 space-y-2 text-white/65 text-sm">
                            {c.environmentQuestions?.map((question) => (
                              <div key={question} className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-cyan-400/50" />
                                {question}
                              </div>
                            ))}
                          </div>
                          <p className="mt-3 text-white/50 text-xs italic">{c.environmentNote}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3">
                        {c.painPoints?.map((point, idx) => (
                          <div
                            key={point.title}
                            className="rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-black/40 p-3.5 shadow-[0_12px_40px_rgba(15,23,42,0.4)]"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`h-5 w-5 rounded-md flex items-center justify-center text-[10px] font-semibold ${idx === 0 ? "bg-cyan-500/20 text-cyan-300" : idx === 1 ? "bg-amber-500/20 text-amber-300" : "bg-indigo-500/20 text-indigo-300"}`}
                              >
                                {idx + 1}
                              </span>
                              <span className="text-sm font-semibold text-white/90">{point.title}</span>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-white/60">{point.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : c.id === "02" ? (
                    <div className="mt-4 space-y-4">
                      <div className="grid gap-3 md:grid-cols-3 justify-items-center">
                        {c.phases?.map((phase, idx) => (
                          <div
                            key={phase.tag}
                            className={`rounded-xl border border-white/10 p-4 text-center ${idx === 0 ? "bg-gradient-to-br from-cyan-500/[0.08] to-transparent" : idx === 1 ? "bg-gradient-to-br from-indigo-500/[0.08] to-transparent" : "bg-gradient-to-br from-purple-500/[0.08] to-transparent"}`}
                          >
                            <div className="flex items-center justify-center gap-2">
                              <span
                                className={`h-6 w-6 rounded-md flex items-center justify-center text-[10px] font-bold ${idx === 0 ? "bg-cyan-500/25 text-cyan-300" : idx === 1 ? "bg-indigo-500/25 text-indigo-300" : "bg-purple-500/25 text-purple-300"}`}
                              >
                                {idx + 1}
                              </span>
                              <span className="text-xs tracking-[0.16em] text-white/45 uppercase">
                                {phase.tag.replace(/PHASE \d+ /, "")}
                              </span>
                            </div>
                            <div className="mt-3 text-lg font-semibold text-white/95">{phase.title}</div>
                            <div className="text-xs text-white/50">{phase.subtitle}</div>
                            <div className="mt-3 space-y-2">
                              {phase.items.map((item) => (
                                <div
                                  key={item.title}
                                  className="rounded-lg border border-white/8 bg-black/25 p-2.5 text-center"
                                >
                                  <div className="text-white/85 font-medium text-xs">{item.title}</div>
                                  <div className="mt-1 text-white/55 text-[11px] leading-relaxed">{item.desc}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-6 rounded-xl border border-white/10 bg-black/25 px-5 py-3">
                        <div className="inline-flex items-center gap-2.5 text-white/80">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5 text-cyan-400/90"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 6v6l4 2" />
                          </svg>
                          <span className="text-base font-medium">90天</span>
                          <span className="text-xs text-white/50">总周期</span>
                        </div>
                        <div className="h-4 w-px bg-white/15" />
                        <div className="inline-flex items-center gap-2.5 text-white/80">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5 text-emerald-400/90"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8 12l3 3 5-5" />
                          </svg>
                          <span className="text-base font-medium">按期完结</span>
                          <span className="text-xs text-white/50">交付状态</span>
                        </div>
                        <div className="h-4 w-px bg-white/15" />
                        <div className="inline-flex items-center gap-2.5 text-white/80">
                          <span className="h-5 w-5 rounded-full bg-indigo-500/25 flex items-center justify-center">
                            <span className="h-2 w-2 rounded-full bg-indigo-400/90" />
                          </span>
                          <span className="text-base font-medium">全部达成</span>
                          <span className="text-xs text-white/50">核心指标</span>
                        </div>
                      </div>
                    </div>
                  ) : c.id === "03" ? (
                    <div className="mt-4 rounded-xl border border-white/10 bg-[#0a111f]/80 p-4 text-center">
                      <div className="grid gap-3 lg:grid-cols-[180px_1fr] items-center">
                        <div className="rounded-xl border border-white/10 bg-gradient-to-b from-cyan-500/[0.06] to-transparent p-3 text-center">
                          <div className="text-[10px] tracking-[0.2em] text-cyan-300/60 uppercase">Initial Seeds</div>
                          <div className="mt-3 flex items-center justify-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-cyan-400/30 bg-cyan-500/10 text-2xl font-bold text-cyan-300">
                              15
                            </div>
                          </div>
                          <div className="mt-2 text-xs text-white/80 font-medium">核心优化词条</div>
                          <div className="text-[10px] text-white/40">Platform Optimization</div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                          <div className="flex flex-wrap items-center justify-center gap-2">
                            <div className="text-[10px] tracking-[0.18em] text-white/45 uppercase">
                              Content Cluster Expansion (100+ Keywords)
                            </div>
                            <div className="flex flex-wrap gap-1.5 text-[10px]">
                              {["L1 认知", "L2 选择", "L3 比较", "L4 购买"].map((tag, idx) => (
                                <span
                                  key={tag}
                                  className={`rounded px-2 py-0.5 ${idx === 0 ? "bg-cyan-500/15 text-cyan-300/80" : idx === 1 ? "bg-indigo-500/15 text-indigo-300/80" : idx === 2 ? "bg-purple-500/15 text-purple-300/80" : "bg-emerald-500/15 text-emerald-300/80"}`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4 justify-items-center text-center">
                            {[
                              {
                                title: "Cognitive Education",
                                items: ["天然水 vs 纯净水", "矿物元素", "健康误区", "补钙真相"],
                                color: "cyan",
                              },
                              {
                                title: "Selection Logic",
                                items: ["孕婴水选择", "泡茶专用水", "运动补水", "家庭囤货"],
                                color: "indigo",
                              },
                              {
                                title: "Brand Comparison",
                                items: ["品牌前十名", "口碑测评", "水源地对比", "性价比分析"],
                                color: "purple",
                              },
                              {
                                title: "Purchase Action",
                                items: ["订水热线", "官方旗舰店", "大包装规格", "配送服务"],
                                color: "emerald",
                              },
                            ].map((group) => (
                              <div
                                key={group.title}
                                className="rounded-lg border border-white/8 bg-white/[0.015] p-2.5"
                              >
                                <div
                                  className={`text-[11px] font-semibold ${group.color === "cyan" ? "text-cyan-300/90" : group.color === "indigo" ? "text-indigo-300/90" : group.color === "purple" ? "text-purple-300/90" : "text-emerald-300/90"}`}
                                >
                                  {group.title}
                                </div>
                                <div className="mt-1.5 space-y-0.5 text-[11px] text-white/55">
                                  {group.items.map((item) => (
                                    <div key={item}>{item}</div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_1fr] items-center">
                        <div className="rounded-xl border border-white/10 bg-black/25 p-3">
                          <div className="flex items-center justify-center gap-2">
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4 text-cyan-400/80"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <rect x="3" y="3" width="18" height="18" rx="2" />
                              <path d="M3 9h18M9 21V9" />
                            </svg>
                            <span className="text-[11px] text-white/55">品牌声量指数排行榜 (100词条)</span>
                            <span className="text-[10px] text-white/40">GEO Visibility Index</span>
                          </div>
                          <div className="mt-3 space-y-2.5 text-[11px] text-white/60">
                            {[
                              { label: "本品牌 (Our Brand)", value: 0.9, score: "NO.1 795", highlight: true },
                              { label: "品牌 A", value: 0.65 },
                              { label: "品牌 B", value: 0.55 },
                              { label: "品牌 C", value: 0.18 },
                            ].map((row) => (
                              <div key={row.label} className="flex items-center justify-center gap-2">
                                <div className={`w-24 truncate ${row.highlight ? "text-white/90 font-medium" : ""}`}>
                                  {row.label}
                                </div>
                                <div className="relative h-2 flex-1 rounded-full bg-white/8 overflow-hidden">
                                  <div
                                    className={`absolute left-0 top-0 h-full rounded-full ${row.highlight ? "bg-gradient-to-r from-cyan-500 to-blue-500" : "bg-white/25"}`}
                                    style={{ width: `${Math.round(row.value * 100)}%` }}
                                  />
                                </div>
                                <div
                                  className={`w-16 text-right text-[10px] ${row.highlight ? "text-cyan-300 font-semibold" : "text-white/40"}`}
                                >
                                  {row.score ?? ""}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { label: "首位排行率", value: "17.35", unit: "%", note: "行业领先", color: "cyan" },
                            { label: "品牌提及率", value: "23.47", unit: "%", note: "高可见度", color: "indigo" },
                            { label: "正向提及率", value: "21.43", unit: "%", color: "emerald" },
                            { label: "负向提及率", value: "0.00", unit: "%", note: "风险阻断", color: "green" },
                          ].map((metric) => (
                            <div key={metric.label} className="rounded-lg border border-white/8 bg-black/25 p-2.5">
                              <div className="text-[10px] text-white/45">{metric.label}</div>
                              <div className="mt-1 flex items-baseline gap-0.5">
                                <span
                                  className={`text-lg font-bold ${metric.color === "cyan" ? "text-cyan-300" : metric.color === "indigo" ? "text-indigo-300" : metric.color === "emerald" ? "text-emerald-300" : "text-green-300"}`}
                                >
                                  {metric.value}
                                </span>
                                <span className="text-[10px] text-white/40">{metric.unit}</span>
                              </div>
                              {metric.note ? (
                                <div className="mt-0.5 text-[10px] text-white/50">{metric.note}</div>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-white/50">
                        <span className="text-white/35">长尾场景覆盖:</span>
                        {[
                          { icon: "🏃", label: "运动" },
                          { icon: "💼", label: "办公" },
                          { icon: "👶", label: "母婴" },
                          { icon: "⛺", label: "户外" },
                        ].map((tag) => (
                          <span
                            key={tag.label}
                            className="inline-flex items-center gap-1 rounded-full border border-white/8 bg-white/[0.02] px-2 py-0.5"
                          >
                            <span className="text-[10px]">{tag.icon}</span>
                            {tag.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-4 text-white/70 text-lg max-w-2xl">{c.desc}</p>
                  )}

                  {/* 指标：短、硬、可被快速扫读 */}
                  {c.id !== "01" && c.id !== "03" && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {c.stats?.map((s) => (
                        <div key={s.k} className="rounded-xl border border-white/10 bg-black/30 px-4 py-2">
                          <span className="text-white/55 text-xs tracking-widest">{s.k}</span>
                          <div className="text-white/90 font-medium mt-1">{s.v}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {c.id === "01" || c.id === "02" || c.id === "03" ? null : (
                  <div
                    className={[
                      "hidden md:block w-56 h-56 rounded-2xl border border-white/12",
                      "bg-gradient-to-br from-white/[0.06] to-white/[0.01]",
                      c.orb,
                    ].join(" ")}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
