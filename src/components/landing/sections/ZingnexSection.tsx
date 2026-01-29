import { bebasNeue } from "@/app/fonts";

export function ZingnexSection() {
  return (
    <section
      data-zingnex
      data-section="zingnex"
      className="landing-snap-section relative flex min-h-screen items-center justify-center overflow-hidden border-t border-white/10"
    >
      {/* ✅ 背景中文：相对整个 section 定位 */}
      <div className="zingnex-bg" aria-hidden="true">
        <span className="zingnex-bg-word zing">响指</span>
        <span className="zingnex-bg-word nex">智能</span>
      </div>

      {/* ✅ 前景英文：在上层，使用高窄字体 */}
      <div className={`relative zingnex-logo ${bebasNeue.className}`} aria-label="ZingNEX">
        <span className="zingnex-outline" aria-hidden="true">
          ZINGNEX
        </span>
        <span className="zingnex-fill">ZINGNEX</span>
      </div>

      <style jsx>{`
        /* 让 section 真整屏 */
        .landing-snap-section {
          min-height: 100svh;
        }

        /* ===== 背景英文（铺满整屏） ===== */
        .zingnex-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .zingnex-bg-word {
          position: absolute;
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1;
          text-transform: none;

          /* 大、透明、虚化 */
          font-size: clamp(140px, 26vw, 560px);
          opacity: 0.22;
          color: rgba(230, 240, 255, 0.9);

          /* 渐隐边缘（更像水墨散开） */
          -webkit-mask-image: radial-gradient(
            circle at 50% 50%,
            rgba(0, 0, 0, 0.95) 0%,
            rgba(0, 0, 0, 0.55) 58%,
            rgba(0, 0, 0, 0) 78%
          );
          mask-image: radial-gradient(
            circle at 50% 50%,
            rgba(0, 0, 0, 0.95) 0%,
            rgba(0, 0, 0, 0.55) 58%,
            rgba(0, 0, 0, 0) 78%
          );
        }

        /* ✅ 左上角 Zing */
        .zingnex-bg-word.zing {
          top: -6%;
          left: -4%;
          transform-origin: left top;
        }

        /* ✅ 右下角 NEX */
        .zingnex-bg-word.nex {
          right: -2%;
          bottom: -8%;
          transform-origin: right bottom;
        }

        /* ===== 前景中文 ===== */
        .zingnex-logo {
          position: relative;
          display: inline-block;
          font-weight: 800;
          letter-spacing: 0.04em;
          line-height: 0.85;
          font-size: clamp(72px, 22vw, 340px);
          filter: drop-shadow(0 40px 120px rgba(0, 0, 0, 0.6));
          z-index: 2; /* ✅ 压在背景英文上面 */
          isolation: isolate;
        }

        .zingnex-fill,
        .zingnex-outline {
          position: absolute;
          inset: 0;
        }

        .zingnex-fill {
          position: relative;
          background: linear-gradient(
            120deg,
            rgba(56, 189, 248, 1) 0%,
            rgba(129, 140, 248, 1) 40%,
            rgba(217, 70, 239, 1) 70%,
            rgba(56, 189, 248, 1) 100%
          );
          background-size: 260% 260%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow:
            0 0 32px rgba(56, 189, 248, 0.4),
            0 0 80px rgba(129, 140, 248, 0.4);
          animation:
            zingnexGradient 8s ease-in-out infinite,
            zingnexFloat 6s ease-in-out infinite;
        }

        .zingnex-outline {
          color: transparent;
          -webkit-text-stroke: 2px rgba(200, 220, 255, 0.45);
          text-stroke: 2px rgba(200, 220, 255, 0.45);
          opacity: 0.6;
          transform: translate(6px, -6px);
          filter: blur(0.2px);
          animation:
            zingnexPulse 3.6s ease-in-out infinite,
            zingnexGlitch 4.2s steps(2, end) infinite;
        }

        @keyframes zingnexGradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes zingnexFloat {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes zingnexPulse {
          0%,
          100% {
            opacity: 0.35;
          }
          50% {
            opacity: 0.85;
          }
        }

        @keyframes zingnexGlitch {
          0%,
          100% {
            transform: translate(6px, -6px);
          }
          50% {
            transform: translate(-4px, 6px);
          }
        }

        @media (max-width: 640px) {
          .zingnex-bg-word {
            font-size: clamp(140px, 34vw, 380px);
            opacity: 0.18;
          }
          .zingnex-bg-word.zing {
            top: -4%;
            left: -6%;
          }
          .zingnex-bg-word.nex {
            right: -10%;
            bottom: -12%;
          }
        }
      `}</style>
    </section>
  );
}
