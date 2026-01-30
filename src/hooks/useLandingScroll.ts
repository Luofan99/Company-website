"use client";

import { useLayoutEffect } from "react";
import { ensureGsap } from "@/lib/gsap";

export function useLandingScroll(root: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    if (!root.current) return;

    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      const hero = root.current!.querySelector<HTMLElement>("[data-hero]");
      const features = root.current!.querySelector<HTMLElement>("[data-features]");
      const featureCards = features ? Array.from(features.querySelectorAll<HTMLElement>("[data-case-card]")) : [];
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

      // Features / Case Studies 区域：滚动时在固定舞台中依次切换卡片
      if (features && featureCards.length > 0) {
        // 每次过渡对应一次滚动段，避免尾部空段导致卡片停在异常位置
        const featureScrollEnd = () => pauseDistance() * Math.max(1, featureCards.length - 1);

        // 初始状态：第一张高亮，其余轻微缩放 & 透明
        featureCards.forEach((card, index) => {
          gsap.set(card, {
            opacity: index === 0 ? 1 : 0,
            scale: index === 0 ? 1 : 0.96,
            zIndex: featureCards.length - index,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: features,
            start: "top top",
            // 每张卡片占用一段滚动距离，保持叙事感
            end: () => `+=${featureScrollEnd()}`,
            pin: true,
            scrub: 0.4,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            ...(featureCards.length > 1
              ? {
                  // 停止滚动时自动吸附到整卡，避免停在两张卡之间
                  snap: {
                    snapTo: 1 / (featureCards.length - 1),
                    duration: { min: 0.2, max: 0.35 },
                    delay: 0.15,
                    inertia: false,
                    ease: "power2.out",
                  },
                }
              : {}),
          },
        });

        featureCards.forEach((card, index) => {
          if (index === 0) return;

          const prev = featureCards[index - 1];

          tl.to(
            prev,
            {
              opacity: 0,
              scale: 0.96,
              duration: 1,
              ease: "power1.out",
            },
            "+=0"
          ).to(
            card,
            {
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: "power1.out",
            },
            "<"
          );
        });
      }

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
