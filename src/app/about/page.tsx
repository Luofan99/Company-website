import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Calculator from "@/components/Calculator";
import Features from "@/components/Features";
import Founders from "@/components/Founders";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      {/* 背景：统一的渐变 + 网格 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(34,211,238,0.14),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(168,85,247,0.14),transparent)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      {/* 几何线条装饰 - 增强效果 */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* 发光球 - 减小 blur 并提高不透明度 */}
        <div className="absolute -top-24 left-1/2 h-80 w-[800px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[60px]" />
        <div className="absolute -bottom-28 right-[-120px] h-80 w-80 rounded-full bg-fuchsia-500/20 blur-[70px]" />

        {/* 左上角 L 形边框 - 增强可见度 */}
        <div className="absolute left-6 top-10 h-32 w-32 border-l-2 border-t-2 border-cyan-400/40" />
        <div className="absolute left-6 top-10 h-32 w-32 bg-[radial-gradient(circle_at_0%_0%,rgba(34,211,238,0.4),transparent_50%)]" />

        {/* 右下角 L 形边框 - 增强可见度 */}
        <div className="absolute bottom-10 right-6 h-32 w-32 border-b-2 border-r-2 border-fuchsia-400/40" />
        <div className="absolute bottom-10 right-6 h-32 w-32 bg-[radial-gradient(circle_at_100%_100%,rgba(168,85,247,0.4),transparent_50%)]" />

        {/* 连接线 - 增强亮度 */}
        <div
          data-line
          className="absolute left-0 top-20 h-0.5 w-[46%] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
        />
        <div
          data-line
          className="absolute right-0 bottom-24 h-0.5 w-[52%] bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent"
        />

        {/* 额外的装饰小点 */}
        <div className="absolute left-6 top-10 h-2 w-2 rounded-full bg-cyan-400/80 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
        <div className="absolute right-6 bottom-10 h-2 w-2 rounded-full bg-fuchsia-400/80 shadow-[0_0_12px_rgba(168,85,247,0.6)]" />
      </div>
      <Hero />
      <Features />
      <Calculator />
      <Founders />
      <Footer />
    </main>
  );
}
