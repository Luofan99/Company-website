import NextImage from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0a0f1d] border-t border-white/10 py-12">
      {/* 背景：统一的渐变 + 网格 */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* 主渐变 */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.12),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(99,102,241,0.12),transparent)]" />
        {/* 细网格 */}
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(180,200,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(180,200,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        {/* 点阵 */}
        <div className="absolute inset-0 opacity-16 [background-image:radial-gradient(rgba(180,200,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          {/* 品牌 */}
          <div className="md:col-span-5 text-center md:text-left">
            <div className="inline-flex items-center mb-4">
              <NextImage
                src="/images/logos/ZingNEX-white.svg"
                alt="ZingNEX 响指智能"
                width={180}
                height={54}
                className="object-contain"
                style={{ width: 180, height: 54 }}
              />
            </div>
            <p className="text-white/70 leading-relaxed mb-6">
              重新定义品牌在 AI 时代的竞争力
              <br />
              Reframing brand competitiveness in the era of generative AI
            </p>

            {/* <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-sm text-white/50">
              <a href="#" className="hover:text-cyan-300 transition-colors">
                LinkedIn
              </a>
              <span className="text-white/20">/</span>
              <a href="#" className="hover:text-cyan-300 transition-colors">
                X (Twitter)
              </a>
              <span className="text-white/20">/</span>
              <a href="#" className="hover:text-cyan-300 transition-colors">
                GitHub
              </a>
              <span className="text-white/20">/</span>
              <a href="#" className="hover:text-cyan-300 transition-colors">
                WeChat
              </a>
            </div> */}
          </div>

          {/* 产品 */}
          <div className="md:col-span-2 text-center md:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">产品矩阵</h3>
            <ul className="space-y-2 text-sm text-white/45">
              <li>
                <Link href="/#product" className="hover:text-cyan-300 transition-colors">
                  ZingPulse
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-cyan-300 transition-colors">
                  ZingLens
                </Link>
              </li>
              <li>
                <Link href="/#product" className="hover:text-cyan-300 transition-colors">
                  ZingWorks
                </Link>
              </li>
              <li>
                <Link href="/#product" className="hover:text-cyan-300 transition-colors">
                  ZingHub
                </Link>
              </li>
            </ul>
          </div>

          {/* 公司 */}
          <div className="md:col-span-2 text-center md:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">响指智能</h3>
            <ul className="space-y-2 text-sm text-white/45">
              <li>
                <Link href="/about" className="hover:text-cyan-300 transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-cyan-300 transition-colors">
                  行业资讯
                </Link>
              </li>
              <li>
                <Link href="/#casestudies" className="hover:text-cyan-300 transition-colors">
                  用户案例
                </Link>
              </li>
              <li>
                {/* <a href="#" className="hover:text-cyan-300 transition-colors">
                  加入我们
                </a> */}
              </li>
            </ul>
          </div>

          {/* 联系 */}
          <div className="md:col-span-3 text-center md:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">联系我们</h3>
            <div className="space-y-2 text-sm text-white/45">
              <p>上海市徐汇区田林路487号27号楼1层</p>
              <p>contact@zingnex.com</p>
              {/* <p>+86 10 1234 5678</p> */}
            </div>
            <div className="mt-5">
              {/* <button className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 hover:bg-cyan-500/20 transition-colors">
                Book a demo
              </button> */}
            </div>
          </div>
        </div>

        {/* 底部信息 */}
        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-white/40 text-sm">
            <p>&copy; {new Date().getFullYear()} ZingNEX. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-cyan-300 transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-cyan-300 transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-cyan-300 transition-colors">
                Security
              </a>
            </div>
          </div>
          <div className="mt-3 text-center md:text-left text-white/25 text-xs">沪ICP备2026002290号-1</div>
        </div>
      </div>
    </footer>
  );
}
