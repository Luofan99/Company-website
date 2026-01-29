import Image from "next/image";

export function LogosSection() {
  const logos = [
    { name: "无限极", src: "/images/logos/infinitus.webp" },
    { name: "西子健康", src: "/images/logos/xizi-health.png" },
    { name: "AVEA", src: "/images/logos/Avea_Logo_Black_2_2.webp" },
    { name: "妈妈网", src: "/images/logos/mama.png" },
    { name: "三陶教育", src: "/images/logos/santao.png" },
    { name: "宝洁", src: "/images/logos/P_G_Logo_RGB.svg" },
    { name: "农夫山泉", src: "/images/logos/nongfu.png" },
    { name: "欣和", src: "/images/logos/logo-shinho.svg" },
  ];

  return (
    <section
      data-logos
      data-section="logos"
      className="relative overflow-hidden py-28 sm:py-32 border-t border-white/10"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mx-auto mb-10">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
          <span className="tracking-wide">CUSTOMERS / 客户</span>
        </div>
      </div>

      <div className="logo-container relative mt-2 w-screen left-1/2 -translate-x-1/2 overflow-hidden">
        <div className="logo-track">
          <div className="logo-group">
            {logos.map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                data-logo-item
                className="logo-item group flex h-20 w-44 flex-col items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/4 px-3 py-2 text-center backdrop-blur"
              >
                <div className="flex h-10 w-full items-center justify-center">
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={100}
                    height={32}
                    className="h-full w-auto max-w-full object-contain opacity-85"
                  />
                </div>
                <span className="text-xs text-white/60 font-medium">{logo.name}</span>
              </div>
            ))}
          </div>
          <div className="logo-group" aria-hidden="true">
            {logos.map((logo, idx) => (
              <div
                key={`${logo.name}-dup-${idx}`}
                data-logo-item
                className="logo-item group flex h-20 w-44 flex-col items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/4 px-3 py-2 text-center backdrop-blur"
              >
                <div className="flex h-10 w-full items-center justify-center">
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={100}
                    height={32}
                    className="h-full w-auto max-w-full object-contain opacity-85"
                  />
                </div>
                <span className="text-xs text-white/60 font-medium">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .logo-container {
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }

        .logo-track {
          display: flex;
          align-items: center;
          gap: 16px;
          width: max-content;
          animation: logo-marquee 22s linear infinite;
          will-change: transform;
        }

        .logo-group {
          display: flex;
          align-items: center;
          gap: 16px;
          flex: 0 0 auto;
        }

        .logo-item {
          flex: 0 0 auto;
        }

        @keyframes logo-marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
