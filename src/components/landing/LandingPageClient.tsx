"use client";

import { useRef } from "react";
import { useLandingScroll } from "@/hooks/useLandingScroll";
import { HeroSection } from "./sections/HeroSection";
import { AboutCompanySection } from "./sections/AboutCompanySection";
import { ProductSection } from "./sections/ProductSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { LogosSection } from "./sections/LogosSection";
import { CtaSection } from "./sections/CtaSection";
import { FooterSection } from "./sections/FooterSection";
import { MetricsSection } from "./sections/MetricsSection";
import { TimelineSection } from "./sections/TimelineSection";

export function LandingPageClient() {
  const root = useRef<HTMLDivElement>(null);
  useLandingScroll(root);

  return (
    <div ref={root} className="bg-black text-white">
      <HeroSection />
      <AboutCompanySection />
      <ProductSection />
      <FeaturesSection />
      <LogosSection />
      {/* <MetricsSection /> */}
      {/* <TimelineSection /> */}
      <CtaSection />
      <FooterSection />
    </div>
  );
}
