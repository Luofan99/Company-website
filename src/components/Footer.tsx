export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 border-t border-slate-900 py-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-56 w-180 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-cyan-400/40 to-transparent" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          {/* 品牌 */}
          <div className="md:col-span-5 text-center md:text-left">
            <h2 className="text-2xl font-semibold tracking-wide bg-clip-text text-transparent bg-linear-to-r from-cyan-300 via-sky-400 to-blue-600 inline-block mb-3">
              ZingNEX 响指智能
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              We build AI-native growth systems for modern brands, turning signals into measurable impact.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-sm text-slate-400">
              <a href="#" className="hover:text-cyan-300 transition-colors">
                LinkedIn
              </a>
              <span className="text-slate-700">/</span>
              <a href="#" className="hover:text-cyan-300 transition-colors">
                X (Twitter)
              </a>
              <span className="text-slate-700">/</span>
              <a href="#" className="hover:text-cyan-300 transition-colors">
                GitHub
              </a>
              <span className="text-slate-700">/</span>
              <a href="#" className="hover:text-cyan-300 transition-colors">
                WeChat
              </a>
            </div>
          </div>

          {/* 产品 */}
          <div className="md:col-span-2 text-center md:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-cyan-300 transition-colors">
                  Intelligence Hub
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-300 transition-colors">
                  Market Radar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-300 transition-colors">
                  Brand Voice
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-300 transition-colors">
                  Content Lab
                </a>
              </li>
            </ul>
          </div>

          {/* 公司 */}
          <div className="md:col-span-2 text-center md:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-cyan-300 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-300 transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-300 transition-colors">
                  Newsroom
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-300 transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* 联系 */}
          <div className="md:col-span-3 text-center md:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-slate-500">
              <p>Beijing, Chaoyang District</p>
              <p>contact@zingnex.com</p>
              <p>+86 10 1234 5678</p>
            </div>
            <div className="mt-5">
              <button className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 hover:bg-cyan-500/20 transition-colors">
                Book a demo
              </button>
            </div>
          </div>
        </div>

        {/* 底部信息 */}
        <div className="border-t border-slate-800 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-slate-600 text-sm">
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
          <div className="mt-3 text-center md:text-left text-slate-700 text-xs">京ICP备12345678号</div>
        </div>
      </div>
    </footer>
  );
}
