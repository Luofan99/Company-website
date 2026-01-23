"use client";

import { useLayoutEffect } from "react";
import { ensureGsap } from "@/lib/gsap";

export function useLandingScroll(root: React.RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    if (!root.current) return;

    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      // ===== Hero (Apple-style pin + parallax) =====
      // const hero = root.current!.querySelector<HTMLElement>("[data-hero]");
      // if (hero) {
      //   const heroTitle = gsap.utils.toArray<HTMLElement>("[data-hero-title]");
      //   const heroSub = gsap.utils.toArray<HTMLElement>("[data-hero-sub]");
      //   const heroSlogan = gsap.utils.toArray<HTMLElement>("[data-hero-slogan]");
      //   const heroOrb = gsap.utils.toArray<HTMLElement>("[data-hero-orb]");
      //   const heroCaps = gsap.utils.toArray<HTMLElement>("[data-capability]");

      //   gsap
      //     .timeline({
      //       scrollTrigger: {
      //         trigger: hero,
      //         start: "top top",
      //         end: "+=120%",
      //         pin: true,
      //         scrub: 1,
      //         anticipatePin: 1,
      //       },
      //     })
      //     .to(heroOrb, { scale: 1.08, rotate: 18, opacity: 0.55, ease: "none" }, 0)
      //     .to(heroTitle, { y: -40, opacity: 0.9, ease: "none" }, 0)
      //     .to(heroSlogan, { y: -24, opacity: 0.85, ease: "none" }, 0)
      //     .to(heroSub, { y: -18, opacity: 0.75, ease: "none" }, 0)
      //     .to(heroCaps, { y: -10, opacity: 0.65, ease: "none" }, 0);
      // }

      // // ===== About Company =====
      // const about = root.current!.querySelector<HTMLElement>("[data-about]");
      // if (about) {
      //   const aboutTitle = gsap.utils.toArray<HTMLElement>("[data-about-title]");
      //   const aboutLead = gsap.utils.toArray<HTMLElement>("[data-about-lead] > *");
      //   const aboutCard = gsap.utils.toArray<HTMLElement>("[data-about-card]");
      //   const aboutLines = gsap.utils.toArray<HTMLElement>("[data-about-line]");
      //   const aboutDots = gsap.utils.toArray<HTMLElement>("[data-about-dot]");

      //   gsap
      //     .timeline({
      //       scrollTrigger: {
      //         trigger: about,
      //         start: "top 75%",
      //         end: "bottom 40%",
      //         scrub: 1,
      //       },
      //     })
      //     .from(aboutTitle, { y: 26, opacity: 0, ease: "none" }, 0)
      //     .from(aboutLead, { y: 18, opacity: 0, stagger: 0.08, ease: "none" }, 0.1)
      //     .from(aboutCard, { y: 26, opacity: 0, ease: "none" }, 0.15)
      //     .from(aboutLines, { scaleX: 0, transformOrigin: "left center", ease: "none" }, 0.15)
      //     .from(aboutDots, { scale: 0.7, opacity: 0, ease: "none" }, 0.18);
      // }

      // // ===== Product =====
      // const product = root.current!.querySelector<HTMLElement>("[data-product]");
      // if (product) {
      //   const productBadge = gsap.utils.toArray<HTMLElement>("[data-badge]");
      //   const productTitle = gsap.utils.toArray<HTMLElement>("[data-product] [data-title]");
      //   const productSubtitle = gsap.utils.toArray<HTMLElement>("[data-product] [data-subtitle]");
      //   const productLead = gsap.utils.toArray<HTMLElement>("[data-product] [data-lead]");
      //   const pipelineNodes = gsap.utils.toArray<HTMLElement>("[data-node]");
      //   const productCards = gsap.utils.toArray<HTMLElement>("[data-product-card]");

      //   gsap
      //     .timeline({
      //       scrollTrigger: {
      //         trigger: product,
      //         start: "top 75%",
      //         end: "bottom 35%",
      //         scrub: 1,
      //       },
      //     })
      //     .from(productBadge, { y: 16, opacity: 0, ease: "none" }, 0)
      //     .from(productTitle, { y: 24, opacity: 0, ease: "none" }, 0.05)
      //     .from(productSubtitle, { y: 20, opacity: 0, ease: "none" }, 0.1)
      //     .from(productLead, { y: 18, opacity: 0, ease: "none" }, 0.15)
      //     .from(pipelineNodes, { y: 12, opacity: 0, stagger: 0.08, ease: "none" }, 0.2);

      //   if (productCards.length) {
      //     gsap.from(productCards, {
      //       scrollTrigger: {
      //         trigger: product,
      //         start: "top 60%",
      //         end: "bottom 20%",
      //         scrub: 1,
      //       },
      //       y: 20,
      //       opacity: 0,
      //       scale: 0.98,
      //       stagger: 0.1,
      //       ease: "none",
      //     });
      //   }
      // }

      // // ===== Features (Pinned cards like Apple) =====
      // const features = root.current!.querySelector<HTMLElement>("[data-features]");
      // const featureCards = gsap.utils.toArray<HTMLElement>("[data-feature-card]");
      // if (features && featureCards.length) {
      //   gsap.set(featureCards, { opacity: 0, y: 20, scale: 0.98 });
      //   gsap.set(featureCards[0], { opacity: 1, y: 0, scale: 1 });

      //   const ft = gsap.timeline({
      //     scrollTrigger: {
      //       trigger: features,
      //       start: "top top",
      //       end: `+=${featureCards.length * 120}%`,
      //       pin: true,
      //       scrub: 1,
      //       anticipatePin: 1,
      //     },
      //   });

      //   featureCards.forEach((card, i) => {
      //     ft.to(card, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "none" }, i);
      //     if (i > 0) {
      //       ft.to(featureCards[i - 1], { opacity: 0, y: -20, scale: 0.98, duration: 0.3, ease: "none" }, i);
      //     }
      //   });
      // }

      // // ===== Timeline (Pinned highlight steps) =====
      // const timeline = root.current!.querySelector<HTMLElement>("[data-timeline]");
      // const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
      // if (timeline && steps.length) {
      //   gsap.set(steps, { opacity: 0.35, y: 10 });
      //   gsap.set(steps[0], { opacity: 1, y: 0 });

      //   const tt = gsap.timeline({
      //     scrollTrigger: {
      //       trigger: timeline,
      //       start: "top top",
      //       end: `+=${steps.length * 80}%`,
      //       pin: true,
      //       scrub: 1,
      //       anticipatePin: 1,
      //     },
      //   });

      //   steps.forEach((step, i) => {
      //     tt.to(step, { opacity: 1, y: 0, duration: 0.25, ease: "none" }, i);
      //     if (i > 0) {
      //       tt.to(steps[i - 1], { opacity: 0.35, y: -6, duration: 0.25, ease: "none" }, i);
      //     }
      //   });
      // }

      // // ===== Metrics =====
      // gsap.from("[data-metric]", {
      //   scrollTrigger: {
      //     trigger: "[data-metrics]",
      //     start: "top 80%",
      //     end: "bottom 50%",
      //     scrub: 1,
      //   },
      //   y: 18,
      //   opacity: 0,
      //   stagger: 0.08,
      //   ease: "none",
      // });

      // // ===== Logos =====
      // gsap.from("[data-logo-item]", {
      //   scrollTrigger: {
      //     trigger: "[data-logos]",
      //     start: "top 80%",
      //     end: "bottom 50%",
      //     scrub: 1,
      //   },
      //   y: 12,
      //   opacity: 0,
      //   stagger: 0.06,
      //   ease: "none",
      // });

      // // ===== CTA =====
      // gsap.from("[data-cta-card]", {
      //   scrollTrigger: {
      //     trigger: "[data-cta]",
      //     start: "top 80%",
      //     end: "bottom 50%",
      //     scrub: 1,
      //   },
      //   y: 22,
      //   opacity: 0,
      //   scale: 0.98,
      //   ease: "none",
      // });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, [root]);
}
