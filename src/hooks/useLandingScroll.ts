"use client";

import { useLayoutEffect } from "react";
import { ensureGsap } from "@/lib/gsap";

export function useLandingScroll(root: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    if (!root.current) return;

    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      const hero = root.current!.querySelector<HTMLElement>("[data-hero]");
      const product = root.current!.querySelector<HTMLElement>("[data-product]");
      const logos = root.current!.querySelector<HTMLElement>("[data-logos]");
      const sectionBackgrounds = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-section-bg]"));
      const globalBackground = root.current!.querySelector<HTMLElement>("[data-global-bg]");

      void product;
      void logos;
      void sectionBackgrounds;

      const pauseDistance = () => Math.round(window.innerHeight * 0.6);

      [hero].forEach((section) => {
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${pauseDistance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        });
      });

      if (globalBackground) {
        gsap.set(globalBackground, { willChange: "transform" });

        gsap.to(globalBackground, {
          xPercent: 2,
          yPercent: -2,
          duration: 26,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, [root]);
}
