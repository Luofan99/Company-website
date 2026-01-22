export function FooterSection() {
  // 动画注释:
  // - 入口: Footer 可做轻微淡入 (可选)
  // 初版 timeline (GSAP 伪代码):
  /*
    gsap.from('footer', { y: 6, opacity: 0, duration: 0.5 });
  */
  return (
    <footer className="py-10 text-center text-white/35 text-sm">
      © {new Date().getFullYear()} ZingNEX • Cyber UI Demo
    </footer>
  );
}
