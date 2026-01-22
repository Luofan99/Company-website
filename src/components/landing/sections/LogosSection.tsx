export function LogosSection() {
  // 动画注释:
  // - 入口: logo 列表由低到高透明度变换并淡入
  // - hover: 单个 logo 卡片放大并显示边框高亮
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline();
    tl.from('[data-logo-item]', { y: 8, opacity: 0, stagger: 0.04 });
  */

  return (
    <section data-logos className="relative overflow-hidden py-24 sm:py-28 border-t border-white/10">
      {/* 背景：统一的渐变 + 网格 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(34,211,238,0.14),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(168,85,247,0.14),transparent)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mx-auto mb-10">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
          <span className="tracking-wide">TRUSTED BY TEAMS BUILDING AT NIGHT</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {["NOVA", "ARCTIC", "PULSE", "KRYPT", "ORBIT", "SPECTRA"].map((x) => (
            <div
              key={x}
              data-logo-item
              className="group rounded-xl border border-white/12 bg-white/[0.04] px-4 py-5 text-center text-white/70 backdrop-blur transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              <span className="font-semibold tracking-wider">{x}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
