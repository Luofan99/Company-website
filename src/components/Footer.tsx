export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 inline-block">
            响指智能
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
            AI 时代的流量增长引擎
          </p>
        </div>
        
        <div className="text-slate-600 text-sm">
          <p>&copy; {new Date().getFullYear()} 响指智能科技有限公司. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
