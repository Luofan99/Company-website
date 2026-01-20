import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Calculator from '@/components/Calculator';
import Features from '@/components/Features';
import Founders from '@/components/Founders';
import Footer from '@/components/Footer';
import { SectionReveal } from '@/components/SectionReveal';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <SectionReveal>
        <Hero />
      </SectionReveal>

      <SectionReveal>
        <Features />
      </SectionReveal>

      <SectionReveal>
        <Calculator />
      </SectionReveal>

      <SectionReveal>
        <Founders />
      </SectionReveal>

      <Footer />
    </main>
  );
}
