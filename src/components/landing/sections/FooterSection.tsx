import Footer from "@/components/Footer";

export function FooterSection() {
  // 动画注释:
  // - 入口: Footer 可做轻微淡入 (可选)
  // 初版 timeline (GSAP 伪代码):
  /*
    gsap.from('footer', { y: 6, opacity: 0, duration: 0.5 });
  */
  return (
    <section data-section="footer">
      <Footer />
    </section>
  );
}
