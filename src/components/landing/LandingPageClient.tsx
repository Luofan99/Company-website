"use client";

import { useRef } from "react";
import { useLandingScroll } from "@/hooks/useLandingScroll";
import { GlobalTechBackground } from "./GlobalTechBackground";
import { HeroSection } from "./sections/HeroSection";
import { AboutCompanySection } from "./sections/AboutCompanySection";
import { ProductSection } from "./sections/ProductSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { LogosSection } from "./sections/LogosSection";
import { CtaSection } from "./sections/CtaSection";
import { ZingnexSection } from "./sections/ZingnexSection";
import { FooterSection } from "./sections/FooterSection";

export function LandingPageClient() {
  const root = useRef<HTMLDivElement>(null);
  useLandingScroll(root);

  return (
    <div ref={root} className="relative bg-black text-white">
      <GlobalTechBackground />

      <div className="relative z-10">
        <HeroSection />
        <AboutCompanySection />
        <ProductSection />
        <FeaturesSection />
        <LogosSection />
        {/* <MetricsSection /> */}
        {/* <TimelineSection /> */}
        <CtaSection />
        {/* <ZingnexSection /> */}
        <FooterSection />
      </div>
    </div>
  );
}
